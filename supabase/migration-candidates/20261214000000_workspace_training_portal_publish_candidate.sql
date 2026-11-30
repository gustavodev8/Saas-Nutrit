-- Candidate: Publicar treino do workspace no portal do paciente.
--
-- O portal do paciente lê a estrutura versionada workout_plans → workout_plan_versions
-- (status='published') → workout_sessions → workout_plan_exercises, e já permite ao paciente
-- registrar sessões (create_workout_session_log). O módulo do workspace (workspace_training_*)
-- é uma estrutura plana (plano + exercícios agrupados por day_label) que NÃO aparecia no portal.
--
-- Esta migração materializa um workspace_training_plan na estrutura workout_* já existente em
-- produção (que é multi-tenant: todas as tabelas workout_* têm workspace_id + policies
-- *_patient_read via patient_portal_workspace_links). Semântica "substituir": republicar cria
-- uma nova versão publicada e ARQUIVA a anterior, então o paciente vê sempre UMA ficha atual.
-- O histórico de treinos já registrado pelo paciente é preservado (workout_session_logs não é
-- tocado).
--
-- Decisões:
--  * Uma raiz workout_plans por workspace_training_plan, reutilizada entre republicações
--    (link workspace_training_plans.published_workout_plan_id). Cada publicação é uma nova
--    versão (incrementa version); a anterior publicada é arquivada.
--  * Escrita multi-linha atômica via RPC SECURITY DEFINER, no molde dos demais RPCs do workspace.
--  * workspace_id das linhas workout_* é derivado pelos triggers derive_workout_workspace
--    (a partir de patients.workspace_id), então o RPC não o define manualmente.
--  * Autorização: public.can_manage_workspace_clinical(workspace_id) (owner/nutritionist ativo).
--
-- NÃO aplicada automaticamente. Revisar e testar antes de promover para supabase/migrations/.

DO $preflight$
BEGIN
  IF to_regprocedure('public.can_manage_workspace_clinical(uuid)') IS NULL
     OR to_regclass('public.workspace_training_plans') IS NULL
     OR to_regclass('public.workspace_training_exercises') IS NULL
     OR to_regclass('public.workout_plans') IS NULL
     OR to_regclass('public.workout_plan_versions') IS NULL
     OR to_regclass('public.workout_sessions') IS NULL
     OR to_regclass('public.workout_plan_exercises') IS NULL THEN
    RAISE EXCEPTION 'workspace training portal publish prerequisites are missing';
  END IF;
  -- Confirma que o workout_* multi-tenant (com workspace_id) está presente.
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'workout_plan_versions' AND column_name = 'workspace_id'
  ) THEN
    RAISE EXCEPTION 'workout_* tables are not workspace-aware (missing workspace_id)';
  END IF;
END;
$preflight$;

-- ─── Link entre o plano do workspace e sua ficha publicada no portal ────────────────────────
ALTER TABLE public.workspace_training_plans
  ADD COLUMN IF NOT EXISTS published_workout_plan_id bigint,
  ADD COLUMN IF NOT EXISTS published_at timestamptz;

DO $fk$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conname = 'workspace_training_plans_published_workout_plan_fkey'
  ) THEN
    ALTER TABLE public.workspace_training_plans
      ADD CONSTRAINT workspace_training_plans_published_workout_plan_fkey
      FOREIGN KEY (published_workout_plan_id)
      REFERENCES public.workout_plans(id) ON DELETE SET NULL;
  END IF;
END
$fk$;

-- ─── RPC: publicar (materializar) no portal ─────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION public.publish_workspace_training_to_portal(p_plan_id integer)
RETURNS bigint
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_plan           public.workspace_training_plans%ROWTYPE;
  v_root_id        bigint;
  v_version_id     bigint;
  v_next_version   integer;
  v_exercise_count integer;
  v_sort           integer;
  v_title          text;
  v_goal           text;
  v_freq           text;
  v_general        text;
  v_day            record;
BEGIN
  SELECT * INTO v_plan FROM public.workspace_training_plans WHERE id = p_plan_id;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Plano de treino não encontrado.';
  END IF;

  IF NOT public.can_manage_workspace_clinical(v_plan.workspace_id) THEN
    RAISE EXCEPTION 'Acesso negado.';
  END IF;

  SELECT count(*) INTO v_exercise_count
  FROM public.workspace_training_exercises WHERE plan_id = p_plan_id;
  IF v_exercise_count = 0 THEN
    RAISE EXCEPTION 'Adicione ao menos um exercício antes de publicar no portal.';
  END IF;

  -- Raiz workout_plans: uma por plano do workspace, reutilizada entre republicações.
  v_root_id := v_plan.published_workout_plan_id;
  IF v_root_id IS NULL THEN
    INSERT INTO public.workout_plans(patient_id) VALUES (v_plan.patient_id)
    RETURNING id INTO v_root_id;
    UPDATE public.workspace_training_plans
      SET published_workout_plan_id = v_root_id WHERE id = p_plan_id;
  END IF;

  SELECT coalesce(max(version), 0) + 1 INTO v_next_version
  FROM public.workout_plan_versions WHERE workout_plan_id = v_root_id;

  v_title := nullif(btrim(coalesce(v_plan.name, '')), '');
  IF v_title IS NULL THEN v_title := 'Ficha de treino'; END IF;
  v_title := left(v_title, 160);

  v_goal := CASE v_plan.goal
    WHEN 'hipertrofia'     THEN 'Hipertrofia'
    WHEN 'emagrecimento'   THEN 'Emagrecimento'
    WHEN 'condicionamento' THEN 'Condicionamento'
    WHEN 'saude'           THEN 'Saúde'
    WHEN 'forca'           THEN 'Força'
    WHEN 'reabilitacao'    THEN 'Reabilitação'
    WHEN 'outro'           THEN 'Outro'
    ELSE '' END;

  v_freq := CASE WHEN v_plan.frequency_per_week IS NOT NULL
    THEN v_plan.frequency_per_week || '×/semana' ELSE '' END;

  v_general := btrim(concat_ws(E'\n',
    nullif(btrim(coalesce(v_plan.notes, '')), ''),
    CASE WHEN v_plan.duration_weeks IS NOT NULL
      THEN 'Duração: ' || v_plan.duration_weeks || ' semanas' END));

  -- Nova versão em rascunho (as filhas só podem ser inseridas sob rascunho).
  INSERT INTO public.workout_plan_versions
    (workout_plan_id, title, goal, frequency, general_notes, status, version)
  VALUES
    (v_root_id, v_title, v_goal, v_freq, coalesce(v_general, ''), 'draft', v_next_version)
  RETURNING id INTO v_version_id;

  -- Uma sessão por day_label (ordenada pela primeira aparição), com seus exercícios.
  v_sort := 0;
  FOR v_day IN
    SELECT day_label, min(position) AS first_pos
    FROM public.workspace_training_exercises
    WHERE plan_id = p_plan_id
    GROUP BY day_label
    ORDER BY min(position), day_label
  LOOP
    DECLARE
      v_sess_id bigint;
      v_ex_sort integer := 0;
      v_ex      public.workspace_training_exercises%ROWTYPE;
    BEGIN
      INSERT INTO public.workout_sessions(version_id, title, notes, sort_order)
      VALUES (
        v_version_id,
        left('Treino ' || coalesce(nullif(btrim(v_day.day_label), ''), '?'), 120),
        '',
        v_sort
      )
      RETURNING id INTO v_sess_id;

      FOR v_ex IN
        SELECT * FROM public.workspace_training_exercises
        WHERE plan_id = p_plan_id AND day_label = v_day.day_label
        ORDER BY position, id
      LOOP
        INSERT INTO public.workout_plan_exercises
          (session_id, name, sets, repetitions, reference_load, rest, instructions, demo_url, sort_order)
        VALUES (
          v_sess_id,
          left(coalesce(nullif(btrim(v_ex.exercise_name), ''), 'Exercício'), 160),
          coalesce(v_ex.sets::text, ''),
          coalesce(v_ex.reps, ''),
          CASE WHEN v_ex.load_kg IS NOT NULL
            THEN btrim(to_char(v_ex.load_kg, 'FM999999990.##')) || ' kg' ELSE '' END,
          CASE WHEN v_ex.rest_seconds IS NOT NULL
            THEN v_ex.rest_seconds::text || 's' ELSE '' END,
          coalesce(v_ex.notes, ''),
          '',
          v_ex_sort
        );
        v_ex_sort := v_ex_sort + 1;
      END LOOP;

      v_sort := v_sort + 1;
    END;
  END LOOP;

  -- Semântica "substituir": arquiva a(s) versão(ões) publicada(s) anterior(es) desta raiz.
  UPDATE public.workout_plan_versions
    SET status = 'archived'
    WHERE workout_plan_id = v_root_id AND status = 'published' AND id <> v_version_id;

  -- Publica a nova versão.
  UPDATE public.workout_plan_versions
    SET status = 'published', published_at = now()
    WHERE id = v_version_id;

  UPDATE public.workspace_training_plans SET published_at = now() WHERE id = p_plan_id;

  RETURN v_version_id;
END;
$$;

REVOKE ALL ON FUNCTION public.publish_workspace_training_to_portal(integer) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.publish_workspace_training_to_portal(integer) TO authenticated;

-- ─── RPC: remover do portal (despublicar) ───────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION public.unpublish_workspace_training_from_portal(p_plan_id integer)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_plan public.workspace_training_plans%ROWTYPE;
BEGIN
  SELECT * INTO v_plan FROM public.workspace_training_plans WHERE id = p_plan_id;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Plano de treino não encontrado.';
  END IF;

  IF NOT public.can_manage_workspace_clinical(v_plan.workspace_id) THEN
    RAISE EXCEPTION 'Acesso negado.';
  END IF;

  IF v_plan.published_workout_plan_id IS NOT NULL THEN
    UPDATE public.workout_plan_versions
      SET status = 'archived'
      WHERE workout_plan_id = v_plan.published_workout_plan_id AND status = 'published';
  END IF;

  UPDATE public.workspace_training_plans SET published_at = NULL WHERE id = p_plan_id;
END;
$$;

REVOKE ALL ON FUNCTION public.unpublish_workspace_training_from_portal(integer) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.unpublish_workspace_training_from_portal(integer) TO authenticated;

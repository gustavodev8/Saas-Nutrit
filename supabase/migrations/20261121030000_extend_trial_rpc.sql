-- RPC: extend a workspace trial (admin only)
-- Adds p_days to the current trial_ends_at (or starts from now if null/expired).
--
-- NOTA DE SEGURANÇA (2026-12-01): o guard original comparava
-- `auth.uid()` com um literal, o que é UM BYPASS DE NULL —
-- com `auth.uid()` NULL (visitante anônimo), a subquery devolve
-- NULL e `NULL != '...'` resulta NULL (não TRUE), logo o
-- `RAISE EXCEPTION` nunca disparava. Como a função é SECURITY
-- DEFINER, o UPDATE rodaria com privilégios de postgres e
-- qualquer anônimo poderia estender o trial de qualquer
-- workspace.
--
-- O guard agora é NULL-safe e usa a mesma fonte de verdade das
-- Edge Functions (`public.is_admin_email()` → tabela
-- `admin_emails`), em vez do e-mail hardcoded. A migration
-- 20261211000000_add_extend_workspace_trial.sql aplicou esta
-- correção em produção; esta versão corrigida existe para que
-- uma reaplicação futura não reverta o guard.
CREATE OR REPLACE FUNCTION extend_workspace_trial(
  p_workspace_id uuid,
  p_days         int DEFAULT 7
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_days int;
  v_role text;
BEGIN
  v_role := coalesce(auth.jwt() ->> 'role', '');

  -- Chamada interna de Edge Function (service_role). Sob esse papel
  -- auth.uid() é NULL (verificado: auth.uid(), auth.role() e
  -- auth.jwt() são todos NULL no role service_role), então o
  -- teste de sessão abaixo rejeitaria chamadas internas legítimas.
  IF v_role = 'service_role' THEN
    -- segue direto para a validação dos dias
  ELSIF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'authentication required' USING ERRCODE = '28000';
  ELSIF NOT public.is_admin_email() THEN
    RAISE EXCEPTION 'Acesso negado' USING ERRCODE = '42501';
  END IF;

  v_days := coalesce(p_days, 7);
  IF v_days < 1 OR v_days > 365 THEN
    RAISE EXCEPTION 'Numero de dias invalido: %', v_days;
  END IF;

  UPDATE workspace_subscriptions
  SET
    trial_ends_at = GREATEST(COALESCE(trial_ends_at, now()), now()) + (v_days || ' days')::interval,
    status        = 'trialing'
  WHERE workspace_id = p_workspace_id;

  IF NOT FOUND THEN
    INSERT INTO workspace_subscriptions (workspace_id, plan, status, trial_ends_at)
    VALUES (p_workspace_id, 'starter', 'trialing', now() + (v_days || ' days')::interval);
  END IF;
END;
$$;

REVOKE ALL ON FUNCTION public.extend_workspace_trial(uuid, integer) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.extend_workspace_trial(uuid, integer)
  TO authenticated, service_role;

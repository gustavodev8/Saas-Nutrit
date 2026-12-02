-- A-07: remove service_role bypass from is_admin_email()
--
-- The previous version returned true unconditionally for any JWT carrying
-- role = 'service_role'. Because auth.role() reads the JWT claim (not a
-- server-side truth), a carefully crafted token could claim that role and
-- gain unrestricted access to every admin RLS policy without being listed
-- in public.admin_emails.
--
-- Fix: drop the shortcut. The function now always checks admin_emails.
-- Edge Functions that legitimately need to bypass RLS already do so via
-- the service-role secret on the server side (bypassing RLS entirely);
-- they do not call this function.
--
-- Aplicado em 2026-12-02 no banco de producao (ref qwwltjaoftnsuvpgrsmm) e
-- registrado em supabase_migrations.schema_migrations.
--
-- O arquivo original usava a versao 20261202000000, que ja estava ocupada por
-- 20261202000000_admin_meal_aggregate_atomic_saves_candidate.sql; foi
-- renomeado para 20261216000000 para ficar unico. A DDL e idempotente
-- (CREATE OR REPLACE), entao reaplicar nao muda o resultado.
--
-- Auditoria de impacto feita antes de aplicar:
--   - as 54 politicas RLS que usam is_admin_email() sao TO authenticated e
--     nao sao avaliadas para service_role (que tem BYPASSRLS);
--   - as 11 funcoes publicas que chamam is_admin_email() tem guard propria
--     de role/uid, ou ramo service_role explicito que retorna antes do guard;
--   - os 3 triggers dependentes (meal_plans, meals, meal_foods) so disparam
--     em escrita autenticada do admin pelo front-end — nenhuma Edge Function
--     escreve nessas tabelas;
--   - requireAuthenticatedAdmin (supabase/functions/_shared/adminAuth.ts) le
--     public.admin_emails via REST e nao depende desta funcao.

CREATE OR REPLACE FUNCTION public.is_admin_email()
RETURNS boolean
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  jwt_email text;
BEGIN
  jwt_email := public.current_user_email();

  IF jwt_email IS NULL OR jwt_email = '' THEN
    RETURN false;
  END IF;

  RETURN EXISTS (
    SELECT 1
    FROM public.admin_emails ae
    WHERE ae.email = jwt_email
  );
END;
$$;

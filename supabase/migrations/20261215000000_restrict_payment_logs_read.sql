-- ============================================================
-- SEC-2(a): Restringir a leitura de payment_logs
-- ============================================================
-- A tabela `payment_logs` guarda PII de compra: `customer_name`,
-- `customer_email`, `customer_cpf_hash`, `amount` e `pdf_url`.
--
-- Estado encontrado em produção (verificado em 2026-12-01 via
-- Supabase Management API):
--
--   relacl  = {postgres=arwdDxtm/postgres,authenticated=r/postgres}
--   policies:
--     "Service role can insert payment_logs" (INSERT, service_role)
--     "admin_all_payment_logs"               (ALL,     authenticated, is_admin_email())
--     "service_only_payment_logs"            (ALL,     service_role)
--
-- Ou seja: `authenticated` tinha SELECT de TABELA e a policy
-- `admin_all_payment_logs` era `cmd = ALL` — dependia inteiramente
-- da RLS para conter a leitura. Além disso, `AdminPagamentos.tsx`
-- já chamava a RPC `list_payment_logs_admin`, que NÃO EXISTIA em
-- produção (PostgREST respondia PGRST202 e a tela de pagamentos do
-- admin não carregava nada).
--
-- Correção aplicada aqui:
--   1. Remove as policies legadas (permissiva e `admin_all_*`).
--   2. Revoga o SELECT de TABELA de `authenticated` — a leitura
--      deixa de depender de RLS e passa a exigir o caminho
--      explícito (a RPC), que é auditável.
--   3. Recria uma policy de SELECT exclusiva de admin como
--      camada de defesa em profundidade, caso o GRANT de tabela
--      seja restaurado no futuro.
--   4. Cria a RPC SECURITY DEFINER `list_payment_logs_admin()`,
--      que é o único caminho de leitura a partir de agora.
--   5. REVOKE explícito de EXECUTE para PUBLIC/anon — uma função
--      nova recebe EXECUTE de PUBLIC por padrão (verificado), e
--      sem esse revoke o `anon` poderia invocar a RPC.
--
-- A tabela `payment_logs` é global do site público (sem
-- `workspace_id`), então a RPC serve ao admin do site pessoal
-- (`/admin/pagamentos`).
--
-- Quem continua funcionando:
--   - `payment-webhook` usa `service_role` → não afetado.
--   - `claim_payment_webhook` é SECURITY DEFINER (owner postgres)
--     → não afetado.
--   - `create-pix-payment` usa `service_role` → não afetado.
--   - `broadcastAudience` usa `service_role` → não afetado.
--
-- Idempotente: pode ser reaplicada sem efeito colateral.
-- ============================================================

-- ------------------------------------------------------------
-- 1) Remover as policies legadas
-- ------------------------------------------------------------
DROP POLICY IF EXISTS "Authenticated users can read payment_logs"
  ON public.payment_logs;
DROP POLICY IF EXISTS "admin_all_payment_logs"
  ON public.payment_logs;
DROP POLICY IF EXISTS "payment_logs_admin_select"
  ON public.payment_logs;

-- ------------------------------------------------------------
-- 2) Revogar o SELECT de tabela de `authenticated`
-- ------------------------------------------------------------
-- A leitura passa a ser exclusiva da RPC abaixo. Isso fecha o
-- caminho direto do PostgREST (`GET /rest/v1/payment_logs`), que
-- antes dependia só da RLS.
REVOKE SELECT ON TABLE public.payment_logs FROM authenticated;

-- ------------------------------------------------------------
-- 3) Policy de SELECT exclusiva de admin (defesa em profundidade)
-- ------------------------------------------------------------
-- `public.is_admin_email()` é a fonte de verdade de admin: ela
-- já devolve `true` para `service_role` e para e-mails presentes
-- em `public.admin_emails`.
CREATE POLICY "payment_logs_admin_select"
  ON public.payment_logs
  FOR SELECT
  TO authenticated
  USING (public.is_admin_email());

-- ------------------------------------------------------------
-- 4) RPC SECURITY DEFINER — único caminho de leitura
-- ------------------------------------------------------------
-- `SET search_path TO ''` + nomes totalmente qualificados é o
-- padrão dominante do repositório (81 de 109 funções de SECURITY
-- DEFINER) e evita que um objeto criado por outro papel seja
-- capturado pelo search_path da função.
CREATE OR REPLACE FUNCTION public.list_payment_logs_admin()
RETURNS SETOF public.payment_logs
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO ''
AS $function$
DECLARE
  v_role text;
BEGIN
  -- (i) Chamada interna de Edge Function (service_role).
  -- `auth.role()` devolve 'service_role' quando o JWT traz esse
  -- claim (é assim que a service key chega ao PostgREST).
  v_role := coalesce(auth.role(), '');

  IF v_role = 'service_role' THEN
    RETURN QUERY
    SELECT *
    FROM public.payment_logs
    ORDER BY created_at DESC;
    RETURN;
  END IF;

  -- (ii) Exige sessão autenticada. Sem isso `auth.uid()` é NULL e
  --      qualquer comparação com NULL é NULL (não TRUE) — o que
  --      deixaria o guard passar indevidamente (o mesmo bypass que
  --      foi corrigido em `list_all_workspaces_admin`).
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'authentication required'
      USING ERRCODE = '28000';
  END IF;

  -- (iii) Admin = e-mail presente em `public.admin_emails`
  --       (via `public.is_admin_email()`).
  IF NOT public.is_admin_email() THEN
    RAISE EXCEPTION 'admin access denied'
      USING ERRCODE = '42501';
  END IF;

  RETURN QUERY
  SELECT *
  FROM public.payment_logs
  ORDER BY created_at DESC;
END;
$function$;

-- ------------------------------------------------------------
-- 5) Privilégios de execução da RPC
-- ------------------------------------------------------------
-- Uma função recém-criada recebe EXECUTE de PUBLIC por padrão
-- (verificado em produção: `anon` e `authenticated` ficavam com
-- EXECUTE sem nenhum GRANT explícito). O revoke é obrigatório.
REVOKE ALL ON FUNCTION public.list_payment_logs_admin() FROM PUBLIC, anon;

GRANT EXECUTE ON FUNCTION public.list_payment_logs_admin()
  TO authenticated, service_role;

-- Documentar propósito
COMMENT ON FUNCTION public.list_payment_logs_admin()
  IS 'Lista os payment_logs do site público (PII de compra). Único caminho de leitura: exige sessão autenticada e e-mail em admin_emails; service_role é liberada para as Edge Functions.';

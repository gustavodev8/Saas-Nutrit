-- ============================================================
-- SEC-2(a): Restringir leitura de payment_logs
-- ============================================================
-- A policy legada "Authenticated users can read payment_logs" permitia
-- que QUALQUER usuário autenticado lesse TODOS os registros de
-- payment_logs, incluindo PII (customer_name, customer_email,
-- customer_cpf_hash, amount, pdf_url).
--
-- Correção:
-- 1. Remove a policy permissiva.
-- 2. Cria policy admin-only (usa is_admin_email()).
-- 3. Cria RPC SECURITY DEFINER list_payment_logs_admin como
--    camada adicional de defesa (defense in depth).
--
-- A tabela payment_logs é global do site público (sem workspace_id),
-- então a RPC serve ao admin do site pessoal (/admin/pagamentos).
--
-- O webhook (payment-webhook) usa service_role → não afetado.
-- O claim RPC (claim_payment_webhook) usa service_role → não afetado.
-- ============================================================

-- 1. Remover policy permissiva legada (idempotente)
DROP POLICY IF EXISTS "Authenticated users can read payment_logs"
  ON public.payment_logs;

-- 2. Remover policy admin genérica existente (se a admin_allowlist migration
--    já foi aplicada, ela criou "admin_all_payment_logs" — substituímos por
--    uma nomeada explicitamente)
DROP POLICY IF EXISTS "admin_all_payment_logs"
  ON public.payment_logs;
DROP POLICY IF EXISTS "payment_logs_admin_select"
  ON public.payment_logs;

-- 3. Policy de SELECT restrita a admins (is_admin_email retorna true para
--    service_role automaticamente, então o webhook não é afetado)
CREATE POLICY "payment_logs_admin_select"
  ON public.payment_logs
  FOR SELECT
  TO authenticated
  USING (public.is_admin_email());

-- 4. RPC SECURITY DEFINER como camada adicional
CREATE OR REPLACE FUNCTION public.list_payment_logs_admin()
RETURNS SETOF public.payment_logs
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_uid uuid;
  v_email text;
BEGIN
  -- (i) auth.uid() não pode ser nulo
  v_uid := auth.uid();
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'authentication required'
      USING ERRCODE = '28000';
  END IF;

  -- (ii) Verificar email em admin_emails (case-insensitive)
  v_email := lower(
    nullif(coalesce(auth.jwt() ->> 'email', ''), '')
  );

  IF v_email IS NULL OR v_email = '' THEN
    RAISE EXCEPTION 'admin access denied'
      USING ERRCODE = '42501';
  END IF;

  IF NOT EXISTS (
    SELECT 1
    FROM public.admin_emails ae
    WHERE lower(ae.email) = v_email
  ) THEN
    RAISE EXCEPTION 'admin access denied'
      USING ERRCODE = '42501';
  END IF;

  -- (iii) Retornar linhas (tabela global do site público)
  RETURN QUERY
  SELECT *
  FROM public.payment_logs
  ORDER BY created_at DESC;
END;
$$;

-- (iv) search_path já definido acima (SET search_path = public)

-- (v) GRANT: NÃO conceder a anon
GRANT EXECUTE ON FUNCTION public.list_payment_logs_admin()
  TO authenticated, service_role;

-- Documentar propósito
COMMENT ON FUNCTION public.list_payment_logs_admin()
  IS 'Lista todos os payment_logs do site público. Restrito a e-mails em admin_emails via is_admin_email(). Usado pela página /admin/pagamentos.';

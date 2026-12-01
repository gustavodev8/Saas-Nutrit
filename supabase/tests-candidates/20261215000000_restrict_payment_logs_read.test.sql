-- LOCAL pgTAP TEST ONLY. Run only after the paired migration is applied to an
-- isolated database. All fixtures use explicit IDs and are rolled back.
--
-- Pares com: supabase/migrations/20261215000000_restrict_payment_logs_read.sql
--
-- Cobre:
--   (a) as policies legadas de payment_logs foram removidas
--   (b) authenticated perdeu o SELECT de TABELA (leitura só via RPC)
--   (c) service_role manteve o caminho de leitura/escrita (webhook)
--   (d) a policy admin-only de SELECT existe e é restrita por is_admin_email()
--   (e) não há policy de SELECT para anon nem para service_role
--   (f) a RPC list_payment_logs_admin existe, é SECURITY DEFINER, tem
--       search_path fixo e NÃO é executável por anon
--   (g) a RPC rejeita authenticated não-admin e aceita admin e service_role
--   (h) a leitura direta da tabela é negada para authenticated

BEGIN;
SELECT plan(17);

-- ── Fixtures ───────────────────────────────────────────────────────────────────

INSERT INTO auth.users (id, email, aud, role, encrypted_password, email_confirmed_at)
VALUES
  ('00000000-0000-0000-7777-000000000001', 'payment-admin@example.test', 'authenticated', 'authenticated', 'x', now()),
  ('00000000-0000-0000-7777-000000000002', 'plain-user@example.test', 'authenticated', 'authenticated', 'x', now())
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.admin_emails (email, note)
VALUES ('payment-admin@example.test', 'pgTAP fixture')
ON CONFLICT (email) DO NOTHING;

INSERT INTO public.payment_logs (payment_id, customer_email, customer_name, product_name, amount, status)
VALUES
  ('pay-existing-1', 'existing@example.test', 'Existing User', 'E-book Demo', 97.00, 'approved')
ON CONFLICT (payment_id) DO NOTHING;

-- ── (a) Policies legadas removidas ────────────────────────────────────────────

SELECT ok(
  NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'payment_logs'
      AND policyname = 'Authenticated users can read payment_logs'
  ),
  'permissive "Authenticated users can read payment_logs" policy removed'
);

SELECT ok(
  NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'payment_logs'
      AND policyname = 'admin_all_payment_logs'
  ),
  'cmd=ALL "admin_all_payment_logs" policy removed'
);

-- ── (b) SELECT de tabela revogado de authenticated ─────────────────────────────

SELECT ok(
  NOT has_table_privilege('authenticated', 'public.payment_logs', 'SELECT'),
  'authenticated has no table-level SELECT on payment_logs'
);

SELECT ok(
  NOT has_table_privilege('anon', 'public.payment_logs', 'SELECT'),
  'anon has no table-level SELECT on payment_logs'
);

-- ── (c) service_role mantém o caminho do webhook ───────────────────────────────

SELECT ok(
  has_column_privilege('service_role', 'public.payment_logs', 'payment_id', 'SELECT'),
  'service_role retains column-level SELECT on payment_logs.payment_id'
);

SELECT ok(
  has_column_privilege('service_role', 'public.payment_logs', 'customer_cpf_hash', 'UPDATE'),
  'service_role retains column-level UPDATE on payment_logs.customer_cpf_hash'
);

-- ── (d) Policy admin-only de SELECT ───────────────────────────────────────────

SELECT ok(
  EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'payment_logs'
      AND policyname = 'payment_logs_admin_select'
      AND cmd = 'SELECT'
      AND 'authenticated' = ANY (roles)
      AND qual ILIKE '%is_admin_email%'
  ),
  'payment_logs_admin_select policy exists, is SELECT, uses is_admin_email'
);

-- ── (e) Nenhuma policy de SELECT para anon ou service_role ─────────────────────

SELECT ok(
  NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'payment_logs'
      AND cmd = 'SELECT'
      AND ('anon' = ANY (roles) OR 'service_role' = ANY (roles))
  ),
  'no SELECT policy on payment_logs for anon or service_role'
);

-- ── (f) A RPC list_payment_logs_admin ──────────────────────────────────────────

SELECT ok(
  EXISTS (
    SELECT 1 FROM pg_proc p
    JOIN pg_namespace n ON n.oid = p.pronamespace
    WHERE n.nspname = 'public'
      AND p.proname = 'list_payment_logs_admin'
      AND p.prosecdef = true
  ),
  'list_payment_logs_admin exists and is SECURITY DEFINER'
);

SELECT ok(
  EXISTS (
    SELECT 1 FROM pg_proc p
    JOIN pg_namespace n ON n.oid = p.pronamespace
    WHERE n.nspname = 'public'
      AND p.proname = 'list_payment_logs_admin'
      AND p.proconfig @> ARRAY['search_path=""']::text[]
  ),
  'list_payment_logs_admin pins search_path to empty'
);

SELECT ok(
  NOT has_function_privilege('anon', 'public.list_payment_logs_admin()', 'EXECUTE'),
  'list_payment_logs_admin has no EXECUTE grant for anon'
);

SELECT ok(
  has_function_privilege('authenticated', 'public.list_payment_logs_admin()', 'EXECUTE'),
  'list_payment_logs_admin has EXECUTE for authenticated'
);

SELECT ok(
  has_function_privilege('service_role', 'public.list_payment_logs_admin()', 'EXECUTE'),
  'list_payment_logs_admin has EXECUTE for service_role'
);

-- ── (g) Comportamento da RPC ───────────────────────────────────────────────────

SELECT set_config('request.jwt.claim.sub', '00000000-0000-0000-7777-000000000002', true);
SELECT set_config('request.jwt.claim.email', 'plain-user@example.test', true);
SELECT set_config('request.jwt.claim.role', 'authenticated', true);
SELECT set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-7777-000000000002","email":"plain-user@example.test","role":"authenticated"}', true);

SET LOCAL ROLE authenticated;

SELECT throws_ok(
  $sql$SELECT * FROM public.list_payment_logs_admin()$sql$,
  '42501',
  NULL,
  'non-admin authenticated user is rejected by list_payment_logs_admin'
);

SELECT throws_ok(
  $sql$SELECT count(*) FROM public.payment_logs$sql$,
  '42501',
  NULL,
  'direct table read is denied for authenticated (RPC is the only path)'
);

SELECT set_config('request.jwt.claim.sub', '00000000-0000-0000-7777-000000000001', true);
SELECT set_config('request.jwt.claim.email', 'payment-admin@example.test', true);
SELECT set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-7777-000000000001","email":"payment-admin@example.test","role":"authenticated"}', true);

SELECT is(
  (SELECT count(*) FROM public.list_payment_logs_admin() WHERE payment_id = 'pay-existing-1'),
  1::bigint,
  'admin authenticated user can read payment_logs through the RPC'
);

SET LOCAL ROLE service_role;
-- `auth.role()` prefere `request.jwt.claim.role` e só depois
-- `request.jwt.claims`; sem limpar a claim anterior o papel leria
-- 'authenticated' e a RPC cairia no ramo de usuário.
SELECT set_config('request.jwt.claim.role', '', true);
SELECT set_config('request.jwt.claims', '{"role":"service_role","sub":"00000000-0000-0000-0000-0000000000ff"}', true);

SELECT is(
  (SELECT count(*) FROM public.list_payment_logs_admin() WHERE payment_id = 'pay-existing-1'),
  1::bigint,
  'service_role can call list_payment_logs_admin'
);

RESET ROLE;

-- ── Cleanup ────────────────────────────────────────────────────────────────────

SELECT * FROM finish();
ROLLBACK;

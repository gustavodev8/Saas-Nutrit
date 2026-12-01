-- ============================================================
-- pgTAP tests for 20261208000000_restrict_payment_logs_read.sql
-- ============================================================
-- Policy (a): policy permissiva legada foi removida
-- Policy (b): nova policy admin-only existe
-- Policy (c): policy de SELECT de payment_logs existe apenas para service_role
-- RPC (d): list_payment_logs_admin existe, é SECURITY DEFINER, search_path fixo,
--           sem grant para anon, rejeita authenticated não-admin
-- Policy (e): bookings_anon_slots_read continua existendo
--
-- PREREQUISOS: migração 20261208000000_restrict_payment_logs_read aplicada.
-- Este teste assume que a tabela payment_logs existe e que admin_emails existe.
-- ============================================================

BEGIN;

SELECT plan(13);

-- ── Fixtures ───────────────────────────────────────────────────────────────────

INSERT INTO auth.users (id, email, aud, role, encrypted_password, email_confirmed_at)
VALUES
  ('00000000-0000-0000-7777-000000000001', 'payment-admin@example.test', 'authenticated', 'authenticated', 'x', now()),
  ('00000000-0000-0000-7777-000000000002', 'plain-user@example.test', 'authenticated', 'authenticated', 'x', now()),
  ('00000000-0000-0000-7777-000000000003', 'anon-luser@example.test', 'authenticated', 'authenticated', 'x', now())
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.admin_emails (email, note)
VALUES ('payment-admin@example.test', 'pgTAP fixture')
ON CONFLICT (email) DO NOTHING;

INSERT INTO public.payment_logs (payment_id, customer_email, customer_name, product_name, amount, status)
VALUES
  ('pay-existing-1', 'existing@example.test', 'Existing User', 'E-book Demo', 97.00, 'approved')
ON CONFLICT (payment_id) DO NOTHING;

-- ── Test (a): policy permissiva legada NÃO existe mais ─────────────────────────

SELECT ok(
  NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'payment_logs'
      AND policyname = 'Authenticated users can read payment_logs'
  ),
  'permissive "Authenticated users can read payment_logs" policy removed'
);

-- ── Test (b): policy admin-only "payment_logs_admin_select" existe ──────────────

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

-- ── Test (c): policy de SELECT de payment_logs existe apenas para authenticated
--              (não para anon, não para service_role como policy)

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

-- ── Test (d): RPC list_payment_logs_admin ──────────────────────────────────────

-- (d.1) Função existe
SELECT ok(
  EXISTS (
    SELECT 1 FROM pg_proc p
    JOIN pg_namespace n ON n.oid = p.pronamespace
    WHERE n.nspname = 'public'
      AND p.proname = 'list_payment_logs_admin'
  ),
  'list_payment_logs_admin function exists'
);

-- (d.2) É SECURITY DEFINER
SELECT ok(
  EXISTS (
    SELECT 1 FROM pg_proc p
    JOIN pg_namespace n ON n.oid = p.pronamespace
    WHERE n.nspname = 'public'
      AND p.proname = 'list_payment_logs_admin'
      AND p.prosecdef = true
  ),
  'list_payment_logs_admin is SECURITY DEFINER'
);

-- (d.3) search_path fixo = public
SELECT ok(
  EXISTS (
    SELECT 1 FROM pg_proc p
    JOIN pg_namespace n ON n.oid = p.pronamespace
    WHERE n.nspname = 'public'
      AND p.proname = 'list_payment_logs_admin'
      AND pg_get_functiondef(p.oid) ILIKE '%SET search_path = public%'
  ),
  'list_payment_logs_admin has fixed search_path = public'
);

-- (d.4) NÃO tem grant para anon
SELECT ok(
  NOT EXISTS (
    SELECT 1
    WHERE has_function_privilege('anon', 'public.list_payment_logs_admin()', 'EXECUTE')
  ),
  'list_payment_logs_admin has no EXECUTE grant for anon'
);

-- (d.5) Rejeita authenticated não-admin
SELECT set_config('request.jwt.claim.sub', '00000000-0000-0000-7777-000000000002', true);
SELECT set_config('request.jwt.claim.email', 'plain-user@example.test', true);
SELECT set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-7777-000000000002","email":"plain-user@example.test","role":"authenticated"}', true);

SET LOCAL ROLE authenticated;

SELECT throws_ok(
  $sql$SELECT * FROM public.list_payment_logs_admin()$sql$,
  '42501',
  NULL,
  'non-admin authenticated user is rejected by list_payment_logs_admin'
);

-- (d.6) Aceita admin autenticado
SELECT set_config('request.jwt.claim.sub', '00000000-0000-0000-7777-000000000001', true);
SELECT set_config('request.jwt.claim.email', 'payment-admin@example.test', true);
SELECT set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-7777-000000000001","email":"payment-admin@example.test","role":"authenticated"}', true);

SELECT lives_ok(
  $sql$SELECT * FROM public.list_payment_logs_admin() LIMIT 10$sql$,
  'admin authenticated user can call list_payment_logs_admin'
);

-- (d.7) Aceita service_role (não tem jwt.email, mas is_admin_email retorna true)
SET LOCAL ROLE service_role;
SELECT lives_ok(
  $sql$SELECT * FROM public.list_payment_logs_admin() LIMIT 10$sql$,
  'service_role can call list_payment_logs_admin'
);

RESET ROLE;

-- ── Test (e): bookings_anon_slots_read continua existindo ──────────────────────

SELECT ok(
  EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'workspace_bookings'
      AND policyname = 'bookings_anon_slots_read'
      AND cmd = 'SELECT'
      AND 'anon' = ANY (roles)
  ),
  'bookings_anon_slots_read policy still exists for anon SELECT'
);

-- ── Cleanup ────────────────────────────────────────────────────────────────────

RESET ROLE;

SELECT * FROM finish();
ROLLBACK;

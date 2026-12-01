-- ============================================================
-- Hardening: fechar o bypass NULL do guard de admin e revogar
-- privilégios de escrita/escrita-indireta do papel `anon`.
--
-- Contexto (verificado empiricamente contra o banco de produção
-- em 2026-12-01, via Supabase Management API):
--
-- 1) `list_all_workspaces_admin()` usava
--       IF (SELECT email FROM auth.users WHERE id = auth.uid()) != 'gustavu.dev@gmail.com'
--    Quando `auth.uid()` é NULL (visitante anônimo), a subquery
--    devolve NULL e `NULL != '...'` resulta NULL — que não é TRUE,
--    logo o `RAISE EXCEPTION` NÃO dispara. A função é
--    SECURITY DEFINER, então o SELECT roda com privilégios de
--    postgres e devolve workspaces + e-mails de owner.
--    Reproduzido: vazou os 11 workspaces com e-mail do owner.
--
-- 2) `get_expiring_trials()` é SECURITY DEFINER, executável por
--    `anon` e NÃO tem nenhuma checagem de autenticação. Vazou o
--    workspace em trial e o e-mail do owner.
--
-- 3) O papel `anon` mantinha privilégio TRUNCATE em tabelas
--    sensíveis. RLS NÃO se aplica a TRUNCATE — a policy é
--    ignorada e a tabela é esvaziada. Verificado: `anon` zerou
--    `public.site_content` (todo o conteúdo do site) e
--    `public.workspace_bookings` dentro de uma transação.
--    Impacto real depende de o atacante alcançar uma surface que
--    emita TRUNCATE (PostgREST não expõe TRUNCATE, mas qualquer
--    SQL dinâmico alcançável por `anon` o faria).
--
-- Todas as operações são idempotentes e reversíveis.
-- ============================================================

-- ------------------------------------------------------------
-- 1) Corrigir o bypass NULL em list_all_workspaces_admin
-- ------------------------------------------------------------
-- O guard anterior era:
--     IF (SELECT email FROM auth.users WHERE id = auth.uid()) != 'gustavu.dev@gmail.com'
-- Quando `auth.uid()` é NULL (visitante anônimo), a subquery
-- devolve NULL e `NULL != '...'` resulta NULL — que não é TRUE,
-- logo o `RAISE EXCEPTION` NÃO dispara. A função é
-- SECURITY DEFINER, então o SELECT roda com privilégios de
-- postgres e devolve workspaces + e-mails de owner.
-- Reproduzido: vazou os 11 workspaces com e-mail do owner.
--
-- A correção tem dois casos:
--   (i) `auth.uid() IS NULL` → rejeita com 28000. Isso fecha o
--        bypass do visitante anônimo.
--   (ii) e-mail precisa constar em `admin_emails` (via
--        `public.is_admin_email()`, a mesma fonte de verdade
--        usada pelas Edge Functions) — remove o e-mail hardcoded
--        e o bypass de NULL continua inoperante.
--
-- `service_role` é liberada explicitamente: a Edge Function
-- `payment-webhook` chama esta RPC com a service key para
-- descobrir o e-mail do owner e enviar o e-mail de
-- assinatura ativa. Sob `service_role`, `auth.uid()` é NULL
-- (verificado: `auth.uid()`, `auth.role()` e `auth.jwt()` são
-- todos NULL no role `service_role`), então sem esse ramo a
-- correção quebraria o webhook. O acesso por `service_role`
-- não é uma sessão de usuário — é a própria Edge Function,
-- que já tem bypass de RLS.

CREATE OR REPLACE FUNCTION public.list_all_workspaces_admin()
RETURNS TABLE(
  workspace_id uuid,
  workspace_name text,
  owner_email text,
  plan text,
  status text,
  trial_ends_at timestamptz,
  next_payment_date timestamptz,
  mp_preapproval_id text,
  created_at timestamptz
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
DECLARE
  v_role text;
BEGIN
  v_role := coalesce(auth.jwt() ->> 'role', '');

  -- (i) Chamada interna da Edge Function (service_role).
  IF v_role = 'service_role' THEN
    RETURN QUERY
    SELECT
      w.id                        AS workspace_id,
      w.name::text                AS workspace_name,
      au.email::text              AS owner_email,
      COALESCE(ws.plan, 'none')::text   AS plan,
      COALESCE(ws.status::text, 'sem_assinatura') AS status,
      ws.trial_ends_at,
      ws.next_payment_date,
      ws.mp_preapproval_id,
      w.created_at
    FROM workspaces w
    JOIN workspace_members wm
      ON wm.workspace_id = w.id AND wm.role = 'owner'
    JOIN auth.users au
      ON au.id = wm.user_id
    LEFT JOIN workspace_subscriptions ws
      ON ws.workspace_id = w.id
    ORDER BY w.created_at DESC;
    RETURN;
  END IF;

  -- (ii) Exige sessão autenticada. Sem isso, auth.uid() é NULL e
  --      qualquer comparação com NULL é NULL (não TRUE), o que
  --      deixaria o guard passar indevidamente.
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'authentication required' USING ERRCODE = '28000';
  END IF;

  -- (iii) Admin = e-mail presente na tabela admin_emails.
  IF NOT public.is_admin_email() THEN
    RAISE EXCEPTION 'Acesso negado' USING ERRCODE = '42501';
  END IF;

  RETURN QUERY
  SELECT
    w.id                        AS workspace_id,
    w.name::text                AS workspace_name,
    au.email::text              AS owner_email,
    COALESCE(ws.plan, 'none')::text   AS plan,
    COALESCE(ws.status::text, 'sem_assinatura') AS status,
    ws.trial_ends_at,
    ws.next_payment_date,
    ws.mp_preapproval_id,
    w.created_at
  FROM workspaces w
  JOIN workspace_members wm
    ON wm.workspace_id = w.id AND wm.role = 'owner'
  JOIN auth.users au
    ON au.id = wm.user_id
  LEFT JOIN workspace_subscriptions ws
    ON ws.workspace_id = w.id
  ORDER BY w.created_at DESC;
END;
$function$;

-- A RPC é usada pela Edge Function `payment-webhook` (service_role)
-- e pelo painel SaaS (admin autenticado). service_role já bypassa
-- RLS e auth.uid() é resolvido pelo JWT do service role; o guard
-- de e-mail continua valendo para qualquer sessão humana.
COMMENT ON FUNCTION public.list_all_workspaces_admin() IS
  'Lista todos os workspaces. Exige sessão autenticada cujo e-mail conste em admin_emails.';

-- ------------------------------------------------------------
-- 2) Remover o acesso anônimo a get_expiring_trials
-- ------------------------------------------------------------
-- A função é usada apenas por `send-workspace-email` com o
-- service_role (caminho já autenticado). O grant para `anon` e
-- `authenticated` era desnecessário e expunha dados de trial.

REVOKE ALL ON FUNCTION public.get_expiring_trials(integer)
  FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_expiring_trials(integer)
  TO service_role;

-- ------------------------------------------------------------
-- 3) Revogar o TRUNCATE do papel `anon`
-- ------------------------------------------------------------
-- TRUNCATE ignora RLS. O privilégio é latente (nenhuma policy de
-- escrita para anon nessas tabelas), mas quem conseguir executar
-- TRUNCATE apaga a tabela inteira sem passar por nenhuma policy.
-- O SELECT público continua funcionando via policies existentes.

REVOKE TRUNCATE ON TABLE public.site_content FROM anon;
REVOKE TRUNCATE ON TABLE public.blog_posts FROM anon;
REVOKE TRUNCATE ON TABLE public.workspace_booking_settings FROM anon;
REVOKE TRUNCATE ON TABLE public.workspace_booking_services FROM anon;
REVOKE TRUNCATE ON TABLE public.workspace_booking_availability FROM anon;
REVOKE TRUNCATE ON TABLE public.workspace_booking_blocked_dates FROM anon;
REVOKE TRUNCATE ON TABLE public.workspace_bookings FROM anon;
REVOKE TRUNCATE ON TABLE public.workspace_consultations FROM anon;
REVOKE TRUNCATE ON TABLE public.workspace_dietary_recalls FROM anon;
REVOKE TRUNCATE ON TABLE public.workspace_training_plans FROM anon;
REVOKE TRUNCATE ON TABLE public.workspace_training_exercises FROM anon;

-- TRIGGER e REFERENCES também não são cobertos por RLS e não são
-- necessários para leitura pública.

REVOKE TRIGGER, REFERENCES ON TABLE public.site_content FROM anon;
REVOKE TRIGGER, REFERENCES ON TABLE public.blog_posts FROM anon;
REVOKE TRIGGER, REFERENCES ON TABLE public.workspace_booking_settings FROM anon;
REVOKE TRIGGER, REFERENCES ON TABLE public.workspace_booking_services FROM anon;
REVOKE TRIGGER, REFERENCES ON TABLE public.workspace_booking_availability FROM anon;
REVOKE TRIGGER, REFERENCES ON TABLE public.workspace_booking_blocked_dates FROM anon;
REVOKE TRIGGER, REFERENCES ON TABLE public.workspace_bookings FROM anon;
REVOKE TRIGGER, REFERENCES ON TABLE public.workspace_consultations FROM anon;
REVOKE TRIGGER, REFERENCES ON TABLE public.workspace_dietary_recalls FROM anon;
REVOKE TRIGGER, REFERENCES ON TABLE public.workspace_training_plans FROM anon;
REVOKE TRIGGER, REFERENCES ON TABLE public.workspace_training_exercises FROM anon;

-- ------------------------------------------------------------
-- 4) Conceder UPDATE nas colunas que o webhook de pagamento
--    realmente grava.
--
-- Verificado empiricamente em 2026-12-01: o único GRANT UPDATE
-- de `payment_logs` cobria
--   (customer_name, customer_email, product_name, amount, status, updated_at)
-- mas o `payment-webhook` grava também `customer_cpf_hash`,
-- `product_index` e `pdf_url`
-- (supabase/functions/payment-webhook/index.ts, ramo de ebook).
-- O PATCH completo falhava com `42501 permission denied for
-- table payment_logs` — ou seja, o fulfillment de ebook estava
-- quebrado em produção e `customer_cpf_hash` nunca era
-- persistido.
--
-- Impacto: sem `customer_cpf_hash` persistido, a checagem de
-- compra duplicada por CPF (create-pix-payment) nunca casa e
-- o bloqueio de duplicidade fica inoperante.
--
-- `service_role` já bypassa RLS e é o papel das Edge Functions,
-- então conceder UPDATE nestas colunas não amplia a superfície
-- exposta ao cliente — apenas corrige a permissão que o
-- webhook sempre teve por premissa.
--
-- Coluna a coluna (não `UPDATE` na tabela inteira) para manter
-- o princípio do menor privilégio já adotado nesta tabela.

GRANT UPDATE (customer_cpf_hash, product_index, pdf_url)
  ON TABLE public.payment_logs TO service_role;

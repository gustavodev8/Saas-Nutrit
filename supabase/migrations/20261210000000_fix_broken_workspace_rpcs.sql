-- ============================================================
-- Corrigir duas RPCs quebradas em produção.
--
-- Ambas foram verificadas empiricamente contra o banco de
-- produção em 2026-12-01 (Supabase Management API), com
-- execução real sob o papel do usuário real — não por leitura
-- de código.
--
-- 1) `list_workspace_members(uuid)` — 42702
--    "column reference "user_id" is ambiguous"
--
--    A função declara `RETURNS TABLE(user_id uuid, ...)`. Em
--    PL/pgSQL, o nome da coluna de retorno cria uma VARIÁVEL
--    com o mesmo nome no escopo da função. O guard
--    `WHERE workspace_id = p_workspace_id AND user_id = auth.uid()`
--    referencia `user_id` sem qualificar, então o Postgres não
--    sabe se é a variável de saída ou a coluna da tabela.
--
--    Reproduzido com sessão de membro real
--    (bancosempremaisnut@gmail.com): a chamada falha com
--    `42702 column reference "user_id" is ambiguous` — a RPC
--    NUNCA funcionou. A lista de equipe em
--    `WorkspaceSettingsPage.tsx` está quebrada para todos os
--    workspaces, e o frontend só detecta o erro quando a
--    mensagem contém "list_workspace_members" ou "42883" —
--    a mensagem real é "42702 ... is ambiguous", então o
--    usuário vê a mensagem técnica crua em vez do aviso
--    amigável de "RPC ausente".
--
--    Correção: qualificar a coluna com o alias da tabela
--    (`wm.user_id`) — o mesmo padrão já usado no corpo do
--    `RETURN QUERY` logo abaixo, que nunca teve o problema.
--
-- 2) `get_expiring_trials(integer)` — 42804
--    "structure of query does not match function result type:
--     Returned type character varying(255) does not match
--     expected type text in column 3"
--
--    A função declara `RETURNS TABLE(... owner_email text ...)`
--    mas retorna `au.email`, que em `auth.users` é
--    `character varying(255)`. O `RETURN QUERY` de uma função
--    PL/pgSQL exige correspondência EXATA do tipo — não há
--    coerção implícita de varchar para text nesse ponto.
--
--    Reproduzido com `service_role` (o papel que a Edge Function
--    `send-workspace-email` usa): a chamada falha com `42804`.
--    Ou seja, o e-mail de trial-expirando nunca foi enviado
--    por esta RPC.
--
--    Correção: `au.email::text` — o mesmo cast já usado em
--    `list_workspace_members` e em `list_all_workspaces_admin`.
--
-- Nenhuma das correções altera o comportamento de segurança:
-- os guards existentes são preservados exatamente como estavam.
-- ============================================================

-- ------------------------------------------------------------
-- 1) list_workspace_members — desambiguar a coluna user_id
-- ------------------------------------------------------------

CREATE OR REPLACE FUNCTION public.list_workspace_members(p_workspace_id uuid)
RETURNS TABLE (
  user_id    uuid,
  email      text,
  role       text,
  status     text,
  created_at timestamptz
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM workspace_members wm
    WHERE wm.workspace_id = p_workspace_id
      AND wm.user_id = auth.uid()
      AND wm.status = 'active'
  ) THEN
    RAISE EXCEPTION 'permission_denied: você não é membro ativo deste workspace';
  END IF;

  RETURN QUERY
  SELECT
    wm.user_id,
    au.email::text,
    wm.role,
    wm.status,
    wm.created_at
  FROM workspace_members wm
  JOIN auth.users au ON au.id = wm.user_id
  WHERE wm.workspace_id = p_workspace_id
  ORDER BY
    CASE wm.role WHEN 'owner' THEN 0 ELSE 1 END,
    wm.created_at;
END;
$$;

-- Os grants já aplicados permanecem (a assinatura não muda).

-- ------------------------------------------------------------
-- 2) get_expiring_trials — casar o tipo de owner_email
-- ------------------------------------------------------------

CREATE OR REPLACE FUNCTION public.get_expiring_trials(days_ahead integer DEFAULT 3)
RETURNS TABLE(
  workspace_id   uuid,
  workspace_name text,
  owner_email    text,
  trial_ends_at  timestamptz
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
BEGIN
  RETURN QUERY
  SELECT
    w.id             AS workspace_id,
    w.name::text     AS workspace_name,
    au.email::text   AS owner_email,
    ws.trial_ends_at
  FROM workspace_subscriptions ws
  JOIN workspaces w         ON w.id  = ws.workspace_id
  JOIN workspace_members wm ON wm.workspace_id = ws.workspace_id AND wm.role = 'owner'
  JOIN auth.users au        ON au.id = wm.user_id
  WHERE ws.status = 'trialing'
    AND ws.trial_ends_at::date = (now() + (days_ahead || ' days')::interval)::date;
END;
$$;

-- O grant restrito a `service_role` (aplicado em
-- 20261209000000_harden_admin_guard_and_anon_truncate.sql)
-- permanece — `CREATE OR REPLACE` não altera o ACL.

COMMENT ON FUNCTION public.list_workspace_members(uuid) IS
  'Lista os membros ativos de um workspace. Exige que o chamador seja membro ativo do próprio workspace.';
COMMENT ON FUNCTION public.get_expiring_trials(integer) IS
  'Workspaces em trial que expiram em até N dias.uso restrito a service_role.';

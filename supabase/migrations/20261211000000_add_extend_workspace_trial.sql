-- ============================================================
-- Criar `extend_workspace_trial` — RPC ausente no banco.
--
-- Verificado empiricamente em 2026-12-01: a função NÃO EXISTIA
-- em produção (contagem de `pg_proc` = 0), apesar de o painel
-- SaaS Admin chamá-la em
-- `src/pages/SaaSAdminPage.tsx:79`:
--
--     workspaceSupabase.rpc("extend_workspace_trial", {
--       p_workspace_id: workspaceId, p_days: days })
--
-- O botão "Estender trial" do painel, portanto, falhava com
-- `PGRST202` (function not found) para todo workspace.
--
-- A migration `20261121030000_extend_trial_rpc.sql` do repo
-- define a função, mas nunca foi aplicada em produção — está
-- fora do ledger `supabase_migrations.schema_migrations`.
--
-- ------------------------------------------------------------
-- Correção do guard (o ponto crítico)
-- ------------------------------------------------------------
-- O arquivo do repo usava:
--
--     IF (SELECT email FROM auth.users WHERE id = auth.uid()) != 'gustavu.dev@gmail.com'
--
-- Esse é EXATAMENTE o bypass NULL que foi corrigido em
-- `20261209000000_harden_admin_guard_and_anon_truncate.sql`:
-- com `auth.uid()` NULL (visitante anônimo), a subquery devolve
-- NULL e `NULL != '...'` resulta NULL — que não é TRUE, logo o
-- `RAISE EXCEPTION` nunca dispara. Como a função é SECURITY
-- DEFINER, o UPDATE rodaria com privilégios de postgres e
-- qualquer anônimo poderia estender o trial de qualquer
-- workspace.
--
-- Aqui o guard é corrigido em dois pontos:
--   (i)  `auth.uid() IS NULL` → rejeita o anônimo (28000);
--   (ii) e-mail precisa constar em `admin_emails`, via
--        `public.is_admin_email()` — a mesma fonte de verdade
--        já usada pelas Edge Functions e pelo painel SaaS.
--        Isso também remove o e-mail hardcoded do corpo da
--        função (item SEC-3 do backlog).
--
-- `service_role` permanece com acesso (via `is_admin_email()`,
-- que já trata esse caso) para as Edge Functions.
--
-- ------------------------------------------------------------
-- Restrições de privilégio
-- ------------------------------------------------------------
-- A função altera `workspace_subscriptions` — só o painel
-- admin deve chamá-la. O grant original do repo
-- (`GRANT EXECUTE ... TO authenticated`) é mantido, e o
-- `anon` fica explicitamente sem acesso.
-- ============================================================

CREATE OR REPLACE FUNCTION public.extend_workspace_trial(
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

  -- (i) Chamada interna de Edge Function (service_role). Sob esse
  --     papel `auth.uid()` é NULL (verificado: `auth.uid()`,
  --     `auth.role()` e `auth.jwt()` são NULL no role
  --     `service_role`), então o teste de sessão abaixo
  --     rejeitaria chamadas internas legítimas.
  IF v_role = 'service_role' THEN
    -- segue direto para a validação dos dias
  ELSIF auth.uid() IS NULL THEN
    -- (ii) Anônimo não pode nem chegar aqui.
    RAISE EXCEPTION 'authentication required' USING ERRCODE = '28000';
  ELSIF NOT public.is_admin_email() THEN
    -- (iii) Admin = e-mail presente na tabela admin_emails.
    RAISE EXCEPTION 'Acesso negado' USING ERRCODE = '42501';
  END IF;

  -- (iii) Dias válidos: 1..365.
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

COMMENT ON FUNCTION public.extend_workspace_trial(uuid, integer) IS
  'Estende o trial de um workspace em N dias. Exige sessao de admin (e-mail em admin_emails).';

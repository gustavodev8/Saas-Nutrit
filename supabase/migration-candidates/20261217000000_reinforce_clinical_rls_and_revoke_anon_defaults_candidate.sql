-- ─────────────────────────────────────────────────────────────────────────────
-- A-02 / F-01 + F-03 — Reforça o RLS clínico e remove o privilégio herdado
--                   de escrita para o papel `anon`.
--
-- Contexto (ver AUDITORIA_A02_BANCO_2026-12-02.md):
--
--   F-01  As policies `wc_member` (workspace_consultations) e `wdr_member`
--         (workspace_dietary_recalls) foram criadas sem `TO`, o que as torna
--         `FOR ALL TO public`. Elas funcionam hoje apenas porque a expressão
--         `USING` referencia `workspace_members` — tabela sem SELECT para
--         `anon` — o que produz `permission denied` (falha fechada) em vez de
--         uma negação limpa. Isso é frágil: depende de uma GRANT ausente,
--         não do desenho da policy.
--
--   F-03  O default ACL do schema `public` concede `arwdDxtm` (privilégio
--         total) a `anon` em toda tabela nova criada sem GRANT explícito.
--         Quatro tabelas clínicas herdaram escrita para `anon`:
--         workspace_consultations, workspace_dietary_recalls,
--         workspace_training_exercises e workspace_training_plans.
--         Hoje o RLS bloqueia toda operação, mas qualquer tabela futura
--         criada sem policy própria ficaria aberta para escrita anônima.
--
-- Esta migration:
--   1. Redeclara as duas policies clínicas com `TO authenticated` e
--      `WITH CHECK` explícito (o `USING` de uma policy `FOR ALL` já é usado
--      como check no INSERT/UPDATE; declará-lo deixa a intenção legível).
--   2. Revoga o default ACL que dá privilégio total a `anon`/`authenticated`.
--   3. Revoga os grants de escrita herdados de `anon` nas quatro tabelas.
--
-- `anon` mantém SELECT em `availability_slots`, `blog_posts` e `site_content`
-- (exposição pública intencional) e INSERT por coluna em `leads`
-- (captura de lead do formulário público). `authenticated` e `service_role`
-- não têm nenhum privilégio removido — o caminho do produto é intocado.
--
-- Rollback: recriar as policies originais (FOR ALL, sem TO) e restaurar
-- GRANT INSERT, UPDATE, DELETE ... TO anon nas quatro tabelas, alem do
-- default ACL (ALTER DEFAULT PRIVILEGES ... GRANT ALL ON TABLES TO anon).
-- ─────────────────────────────────────────────────────────────────────────────

-- ── 1. Policies clínicas: papel explícito ───────────────────────────────────

DROP POLICY IF EXISTS wc_member ON public.workspace_consultations;

CREATE POLICY wc_member ON public.workspace_consultations
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1
      FROM workspace_members wm
      WHERE wm.workspace_id = workspace_consultations.workspace_id
        AND wm.user_id = auth.uid()
        AND wm.status = 'active'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1
      FROM workspace_members wm
      WHERE wm.workspace_id = workspace_consultations.workspace_id
        AND wm.user_id = auth.uid()
        AND wm.status = 'active'
    )
  );

DROP POLICY IF EXISTS wdr_member ON public.workspace_dietary_recalls;

CREATE POLICY wdr_member ON public.workspace_dietary_recalls
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1
      FROM workspace_members wm
      WHERE wm.workspace_id = workspace_dietary_recalls.workspace_id
        AND wm.user_id = auth.uid()
        AND wm.status = 'active'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1
      FROM workspace_members wm
      WHERE wm.workspace_id = workspace_dietary_recalls.workspace_id
        AND wm.user_id = auth.uid()
        AND wm.status = 'active'
    )
  );

-- ── 2. Default ACL: novas tabelas nao herdam escrita de anon ────────────────
-- O default anterior era `arwdDxtm` (INSERT, SELECT, UPDATE, DELETE, TRUNCATE,
-- REFERENCES, TRIGGER, MAINTAIN). Retiramos o papel `anon`; os GRANTs
-- explicitos de cada tabela (site_content, blog_posts, availability_slots,
-- leads) continuam valendo porque sao ACLs de objeto, nao default ACL.
--
-- O default de `authenticated` e' mantido de proposito: e' o papel com que o
-- app opera apos o login, e as tabelas sao regidas por RLS. Revoga-lo obrigaria
-- toda tabela futura a declarar GRANT explicito e viraria uma fonte de erro
-- silencioso (feature quebrada por falta de privilégio, nao por policy).

ALTER DEFAULT PRIVILEGES IN SCHEMA public REVOKE ALL ON TABLES FROM anon;

-- O mesmo default existe para o papel `supabase_admin` (criacao de schema
-- pelo dashboard). Revogamos para `anon` tambem nessa variante.
ALTER DEFAULT PRIVILEGES FOR ROLE supabase_admin IN SCHEMA public
  REVOKE ALL ON TABLES FROM anon;

-- ── 3. Grants herdados: escrita de anon nas quatro tabelas ─────────────────

REVOKE INSERT, UPDATE, DELETE ON TABLE public.workspace_consultations FROM anon;
REVOKE INSERT, UPDATE, DELETE ON TABLE public.workspace_dietary_recalls FROM anon;
REVOKE INSERT, UPDATE, DELETE ON TABLE public.workspace_training_exercises FROM anon;
REVOKE INSERT, UPDATE, DELETE ON TABLE public.workspace_training_plans FROM anon;

-- SELECT permanece para `anon` nas tabelas de treino (a policy
-- `wte_clinical_select` / `wtp_clinical_select` ja restringe a
-- `can_manage_workspace_clinical`, logo o resultado efetivo e vazio para
-- quem nao e membro — mas manter o GRANT evita quebrar o caminho
-- autenticado, que usa o mesmo papel apos o login).

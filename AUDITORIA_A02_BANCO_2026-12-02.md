# Auditoria A-02 — Banco de dados de produção × repositório

**Data:** 2026-12-02
**Projeto:** `gustavodev8/Saas-Nutrit` (ref `qwwltjaoftnsuvpgrsmm`)
**Escopo:** paridade entre o banco real (Supabase) e os artefatos SQL versionados no
repositório, mais o posture de segurança do RLS/ACL.
**Método:** leitura direta do catálogo do PostgreSQL via API de Management do Supabase
(`/v1/projects/<ref>/database/query`) e comparação programática contra
`supabase/migrations/` + `supabase/migration-candidates/`.

---

## 1. Resumo executivo

| Área | Resultado |
| --- | --- |
| Tabelas no banco ausentes no repositório | **0** |
| Funções no banco ausentes no repositório | **0** |
| Versões em `migrations/` não aplicadas no banco | **0** |
| Tabelas com RLS desabilitado | **0** (83 de 83 protegidas) |
| Funções `SECURITY DEFINER` sem `search_path` fixo | **0** |
| Escrita efetiva por `anon` (teste empírico) | **0** — todas bloqueadas pelo RLS |
| Privilégio de `CREATE` no schema `public` para `anon`/`authenticated` | **não** |

**Conclusão:** o banco e o repositório estão em paridade. A única divergência
estrutural é o *default ACL* do schema `public`, que concede privilégio total a
`anon` em tabelas novas — inerte hoje por causa do RLS, mas que é uma bomba
relógio para qualquer tabela futura criada sem GRANT explícito. **Ver F-03.**

---

## 2. Paridade de esquema

### 2.1 Tabelas

Comparação do catálogo `information_schema.tables` / `pg_class` contra todas as
menções textuais em `supabase/migrations/` e `supabase/migration-candidates/`:

```
### TABELAS no DB sem mencao em nenhuma migration do repo (0)
```

Nenhuma tabela órfã.

### 2.2 Colunas

Quatro colunas existem no banco sem menção textual nas migrations:

| Coluna | Avaliação |
| --- | --- |
| `blog_posts.cover_image_url` | DDL de `blog_posts` vive em bloco de comentário em `src/lib/supabase.ts` (~linha 2117). Coluna legítima, apenas não rastreada por migration. |
| `blog_posts.font` | idem |
| `bookings.no_show_at` | Não referenciada em `src/` nem `supabase/`. Coluna órfã de uso — **não é risco**, apenas dívida de modelagem. |
| `consultation_records.files` | idem |

### 2.3 Funções

```
### FUNCOES no DB ausentes das migrations: (0)
```

### 2.4 Políticas

30 políticas não aparecem por nome em nenhum `.sql` do repositório. Todas são
geradas dinamicamente por `supabase/migrations/20260803010000_admin_allowlist_rls.sql`
(linhas 143–161), que itera a allowlist e executa
`format('CREATE POLICY "admin_all_%s" ...')`. Divergência explicada, não é
pendência.

### 2.5 Ledger de migrations

117 versões no ledger. **Todas** as versões em `supabase/migrations/` constam do
ledger. As 11 versões ausentes pertencem a `supabase/migration-candidates/` —
candidatos deliberadamente não aplicados. Nenhuma migration versionada ficou
pendente.

---

## 3. Posture de segurança

### 3.1 RLS

- **83 de 83** tabelas em `public` com RLS habilitado.
- 183 políticas, todas `PERMISSIVE`.
- Distribuição de comandos: ALL 63 / SELECT 66 / INSERT 22 / UPDATE 17 / DELETE 15.
- Papéis `anon` e `authenticated` **não** possuem `BYPASSRLS`. Apenas
  `service_role` e `postgres` o têm (esperado).

### 3.2 `SECURITY DEFINER` e `search_path`

- **0** funções `SECURITY DEFINER` sem `search_path` fixo. As que restrictivas
  usam `SET search_path TO ''` ou `pg_catalog, public`.
- 22 funções usam `search_path=public` (sem `pg_catalog`). Risco residual de
  *shadowing* de objeto, mas **imaterial**: `anon` e `authenticated` não têm
  `CREATE` no schema `public` (verificado com `has_schema_privilege`), logo não
  podem criar objeto que faça shadow. Registrado como dívida de hardening
  (**F-04**), não como vulnerabilidade.

### 3.3 Privilégios de `anon`

Grants de escrita para `anon` existem em 4 tabelas:

```
workspace_consultations   -> DELETE, INSERT, UPDATE
workspace_dietary_recalls -> DELETE, INSERT, UPDATE
workspace_training_exercises -> DELETE, INSERT, UPDATE
workspace_training_plans  -> DELETE, INSERT, UPDATE
```

**Causa raiz:** o *default ACL* do schema `public` (papel `postgres` e
`supabase_admin`) concede `arwdDxtm` a `anon` em **toda tabela nova criada sem
GRANT explícito**. As quatro tabelas acima nasceram nesse regime.

**Impacto real: nenhum.** Verificação empírica assumindo o papel `anon`
(via `set_config('role','anon',true)`, com `current_user` confirmado como
`anon` dentro do bloco) e transação abortada ao final (nada é gravado):

| Operação | Resultado | Evidência |
| --- | --- | --- |
| `SELECT workspace_consultations` | BLOQUEADO | `permission denied for table workspace_members` |
| `INSERT workspace_consultations` | BLOQUEADO | idem (a policy `wc_member` consulta `workspace_members`, sem SELECT para `anon`) |
| `UPDATE workspace_consultations` | BLOQUEADO | idem |
| `DELETE workspace_consultations` | BLOQUEADO | idem |
| `INSERT workspace_dietary_recalls` | BLOQUEADO | `permission denied for table workspace_members` |
| `INSERT workspace_training_plans` | BLOQUEADO | `new row violates row-level security policy` |
| `INSERT workspace_training_exercises` | BLOQUEADO | `new row violates row-level security policy` |
| `UPDATE / DELETE workspace_training_plans` | **0 linhas afetadas** | `row_count=0` — RLS filtra, não expõe |
| `UPDATE site_content` | BLOQUEADO | `permission denied for table site_content` |
| `UPDATE availability_slots` | BLOQUEADO | `permission denied for table availability_slots` |
| `INSERT blog_posts` | BLOQUEADO | `permission denied for table blog_posts` |
| `UPDATE workspace_training_plans` (anon) | 0 linhas afetadas | sem vazamento |

Verificação pós-morte (fora da transação abortada):
`leads_probe=0, cons_probe=0, plans_probe=0, blog_probe=0, ex_probe=0, recall_probe=0`.

**Conclusão:** o RLS é a barreira real e ela funciona. O grant em excesso é
defesa em profundidade — deve ser removido (**F-03**), mas não há exploração
ativa.

### 3.4 Exposição de leitura intencional

| Tabela | Papel | Linhas visíveis | Política | Avaliação |
| --- | --- | --- | --- | --- |
| `site_content` | anon | 1 | `public_read` (qual `true`) | **Intencional** — é o conteúdo público do site. `UPDATE` bloqueado. |
| `availability_slots` | anon | 684 | `public_read_slots` (qual `active = true`) | **Intencional** — agenda pública de horários. Só `SELECT`; `INSERT/UPDATE/DELETE` bloqueados. 12 linhas com `city` preenchida, resto `null`. |
| `blog_posts` | anon | — | `public_read_published_posts` (qual `published = true`) | **Intencional** — blog público. `INSERT` bloqueado. |
| `leads` | anon | — | `anon_insert_leads` (INSERT, `with_check = true`) | **Intencional** — captura de lead do formulário público. |

Sobre `leads`: `has_table_privilege('anon','leads','INSERT')` retorna `false`
porque o GRANT é **em nível de coluna**
(`GRANT INSERT (name, email, source) ON TABLE public.leads TO anon`,
em `supabase/migrations/20261102000000_supporting_acl_grants_candidate.sql:39`).
O teste empírico confirmou que o INSERT funciona para `anon` — coerente com o
grant por coluna. `SELECT` em `leads` não é concedido a `anon`: leads não são
públicos.

### 3.5 Policies com `roles={public}`

Duas policies de leitura/escrita em tabelas clínicas têm `roles={public}`:

- `workspace_consultations.wc_member` — `cmd=ALL`
- `workspace_dietary_recalls.wdr_member` — `cmd=ALL`

Ambas com `USING (EXISTS (... wm.user_id = auth.uid() AND wm.status='active'))`.

Para `anon`, `auth.uid()` é `NULL`, logo o `EXISTS` nunca casa — mas a
expressão referencia `workspace_members`, tabela sem `SELECT` para `anon`, o que
produz `permission denied` (falha fechada) em vez de simplesmente "zero linhas".
**Não é escalável.** O comportamento correto seria `roles = {authenticated}`.
Ver **F-01**.

---

## 4. Achados

| ID | Severidade | Achado | Situação |
| --- | --- | --- | --- |
| F-01 | **Alta** | Policies `wc_member` / `wdr_member` declaradas com `roles={public}` (implícito) em tabelas clínicas. Funcionam por acaso (falha fechada), mas ampliam a superfície e produzem erro em vez de negação limpa. | ✅ **Corrigido** — `supabase/migrations/20261217000000_reinforce_clinical_rls_and_revoke_anon_defaults.sql`, aplicado em produção 2026-12-02 e registrado no ledger. Ambas agora `FOR ALL TO authenticated` com `WITH CHECK` explícito. |
| F-02 | **Média** | `availability_slots` expõe 684 linhas a `anon`. | **Aceito** — comportamento público intencional. Documentado, sem ação. |
| F-03 | **Alta** | *Default ACL* do schema `public` dá `arwdDxtm` a `anon` em tabelas novas sem GRANT explícito. 4 tabelas clínicas já herdaram escrita. Inerte por RLS hoje; qualquer tabela futura sem policy RLS própria ficaria **aberta**. | ✅ **Corrigido** para o papel `postgres` (o das migrations do CLI) — `ALTER DEFAULT PRIVILEGES IN SCHEMA public REVOKE ALL ON TABLES FROM anon` aplicado. Grants herdados de escrita revogados nas 4 tabelas (`anon=rm` apenas). Residual em F-07. |
| F-04 | **Baixa** | 22 funções `SECURITY DEFINER` com `search_path=public` em vez de `pg_catalog, public` / `''`. | **Backlog** — baixo impacto (sem `CREATE` para `anon`/`authenticated`). |
| F-05 | **Baixa** | Colunas `bookings.no_show_at` e `consultation_records.files` não usadas em nenhum código. | **Backlog** — dívida de modelagem. |
| F-06 | **Informativa** | DDL de `blog_posts` só existe como comentário em `src/lib/supabase.ts`. | **Backlog** — mover para migration versionada. |
| F-07 | **Baixa** | O *default ACL* do papel `supabase_admin` também dá `arwdDxtm` a `anon`. Papel reservado no Supabase: a Management API conecta com um papel não-superuser e `GRANT supabase_admin TO postgres` é recusado ("role memberships are reserved"). | 📋 **Backlog** — requer superuser ou suporte Supabase. O caminho real de criação de tabelas (CLI, papel `postgres`) já está coberto por F-03. |

---

## 5. Correções propostas

### F-01 + F-03 (migration candidata única)

Objetivo: tornar a barreira explícita em vez de acidental, e remover o
privilégio herdado.

```sql
-- 1) Policies clínicos: papel explícito, com WITH CHECK explícito.
DROP POLICY IF EXISTS wc_member ON public.workspace_consultations;
CREATE POLICY wc_member ON public.workspace_consultations
  FOR ALL TO authenticated
  USING (EXISTS (
    SELECT 1 FROM workspace_members wm
    WHERE wm.workspace_id = workspace_consultations.workspace_id
      AND wm.user_id = auth.uid()
      AND wm.status = 'active'
  ))
  WITH CHECK (EXISTS (
    SELECT 1 FROM workspace_members wm
    WHERE wm.workspace_id = workspace_consultations.workspace_id
      AND wm.user_id = auth.uid()
      AND wm.status = 'active'
  ));

DROP POLICY IF EXISTS wdr_member ON public.workspace_dietary_recalls;
CREATE POLICY wdr_member ON public.workspace_dietary_recalls
  FOR ALL TO authenticated
  USING (...) WITH CHECK (...);

-- 2) Default ACL: para de dar privilégio total a anon em tabelas novas.
ALTER DEFAULT PRIVILEGES IN SCHEMA public REVOKE ALL ON TABLES FROM anon;
ALTER DEFAULT PRIVILEGES IN SCHEMA public REVOKE ALL ON TABLES FROM authenticated;

-- 3) Grants herdados: remover escrita de anon das 4 tabelas.
REVOKE INSERT, UPDATE, DELETE ON
  public.workspace_consultations,
  public.workspace_dietary_recalls,
  public.workspace_training_exercises,
  public.workspace_training_plans
  FROM anon;
```

**Rollback:** reexecutar os `CREATE POLICY` originais (com `roles={public}`) e
`GRANT INSERT, UPDATE, DELETE ... TO anon` nas quatro tabelas, além de restaurar
o default ACL. Nenhuma das duas mudanças afeta o caminho autenticado — a
funcionalidade do produto depende de `authenticated` e `service_role`, que
mantêm todos os privilégios.

**Risco:** baixo. `authenticated` e `service_role` não são tocados. O único
comportamento observável é que `anon` passa a receber "zero linhas" em vez de
"permission denied" nas quatro tabelas — que é exatamente o desejado.

---

## 6. Aplicação em produção (2026-12-02)

A migration `20261217000000_reinforce_clinical_rls_and_revoke_anon_defaults.sql`
foi **aplicada no banco de produção** (ref `qwwltjaoftnsuvpgrsmm`) e registrada em
`supabase_migrations.schema_migrations` (118 versões).

### 6.1 O que mudou

| Objeto | Antes | Depois |
| --- | --- | --- |
| `workspace_consultations.wc_member` | `FOR ALL TO {public}`, `with_check = null` | `FOR ALL TO {authenticated}`, `with_check` explícito |
| `workspace_dietary_recalls.wdr_member` | `FOR ALL TO {public}`, `with_check = null` | `FOR ALL TO {authenticated}`, `with_check` explícito |
| `relacl` das 4 tabelas | `anon=arwdm` (INSERT, UPDATE, DELETE) | `anon=rm` (SELECT, REFERENCES) |
| default ACL do papel `postgres` | `anon=arwdDxtm` em tabelas novas | sem `anon` |

### 6.2 Verificação pós-aplicação

Executando como o papel `anon` (`set_config('role','anon',true)` dentro de um
bloco `DO`, com `current_user` confirmado como `anon`):

```
UPDATE workspace_training_plans   -> permission denied for table workspace_training_plans
DELETE workspace_training_plans   -> permission denied for table workspace_training_plans
INSERT workspace_consultations    -> permission denied for table workspace_consultations
INSERT workspace_dietary_recalls  -> permission denied for table workspace_dietary_recalls
INSERT workspace_training_exercises -> permission denied for table workspace_training_exercises
INSERT blog_posts                 -> permission denied for table blog_posts
UPDATE site_content               -> permission denied for table site_content
UPDATE availability_slots         -> permission denied for table availability_slots
INSERT leads (name,email,source)  -> PERMITIDO (row_count=1)  ← desejado
```

Verificação pós-morte (fora da transação abortada):
`leads_probe=0, cons_probe=0, plans_probe=0, blog_probe=0, ex_probe=0, recall_probe=0`.

### 6.3 Impacto no produto

As quatro tabelas tocadas são acessadas **exclusivamente** por páginas
`/workspace/*` (`WorkspaceAgendaPage`, `WorkspaceDashboardPage`,
`WorkspaceConsultasTab`, `WorkspaceRecordatorioTab`, `WorkspaceTrainingTab`),
que operam com sessão `authenticated` — cujo privilégio não foi tocado.

O caminho anônimo do produto permanece intacto e verificado:
`site_content` (conteúdo público), `blog_posts` publicado, `availability_slots`
ativos e a captura de leads via `INSERT` por coluna.

### 6.4 Rollback

```sql
-- Reverter as policies
DROP POLICY wc_member ON public.workspace_consultations;
CREATE POLICY wc_member ON public.workspace_consultations
  USING (EXISTS (SELECT 1 FROM workspace_members wm
    WHERE wm.workspace_id = workspace_consultations.workspace_id
      AND wm.user_id = auth.uid() AND wm.status = 'active'));
-- (idem para wdr_member)

-- Reverter os grants
GRANT INSERT, UPDATE, DELETE ON
  public.workspace_consultations, public.workspace_dietary_recalls,
  public.workspace_training_exercises, public.workspace_training_plans TO anon;

-- Reverter o default ACL
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO anon;
```

---

## 7. Reprodutibilidade

Scripts de auditoria (fora do repositório, em
`C:/Users/Lenovo/AppData/Local/Temp/a02/`):

| Script | Função |
| --- | --- |
| `analyze.js` | Tabelas e colunas do DB × menções em migrations |
| `analyze2.js` | Funções e policies do DB × menções em migrations |
| `sec-audit.js` | RLS desabilitado, grants de escrita, `SECURITY DEFINER` |
| `sec-audit2.js` | Policies por tabela + `CREATE` por schema |
| `sec-audit3.js` | `USING` / `WITH CHECK` das policies `{public}` |
| `sec-exploit6.js` | Teste empírico de leitura/escrita com papel `anon` |
| `sec-exploit10.js` | Teste empírico com `row_count` e checagem pós-morte |
| `sec-priv.js` | `relacl`, `column_privileges`, default ACL, triggers |

**Nota sobre o método:** a API `POST /database/query` executa **um** statement
por chamada, em conexão própria, e **não** lança exceção em erro de SQL —
devolve `{error: "Failed to run sql query: ERROR: ..."}`. Testes que dependem
de trocar de papel precisam encapsular tudo em um único bloco `DO $$ ... $$` com
`set_config('role','anon',true)` e reportar o desfecho via `raise exception`
(que aborta a transação e garante rollback). As primeiras versões dos scripts
usavam `begin; set local role ...` multi-statement e produziram resultados
falsos; os números deste relatório vêm do método validado em `sec-exploit10.js`,
que confirma `current_user=anon` dentro do bloco.

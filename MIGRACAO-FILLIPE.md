# Migração do Dr. Fillipe — legado (System A) → tenant do workspace (System B)

> **Status:** ✅ **OPÇÃO B EXECUTADA EM PROD — 2026-11-30.** Reassociação silenciosa concluída
> e verificada. O restante (Opção A: isolação + login + billing) continua como plano.
> Auditoria e execução ao vivo em produção (projeto `qwwltjaoftnsuvpgrsmm`).

---

## 0. O QUE FOI FEITO (execução 2026-11-30)

- **Workspace criado:** `Fillipe David` → id **`056b54a1-1a56-4b5a-b45b-991e1bde3bd7`**;
  `workspace_members` com o login da clínica (`bancosempremaisnut`, uid `c50e538d-…`) como
  **owner / active**.
- **Backup (plano FREE = sem PITR):** cópia COMPLETA das **1.476 linhas** afetadas no schema
  **`bkp_fillipe_20261130`** (RLS on, schema não exposto na API). Retido para rollback.
- **Escopo REAL = 20 tabelas** (o audit ao vivo achou 4 que a lista original esqueceria:
  `prescription_block_items` [91], `patient_photos` [1], `workout_sessions` [6],
  `workout_plan_exercises` [11]). Reassociadas **1.475 linhas / 41 pacientes**.
- **Catálogo global NÃO tocado:** `diet_templates` (126 nulos = modelos do sistema) e
  `workout_exercise_catalog` (25). Um "update geral de workspace_id IS NULL" teria sugado isso
  pro Fillipe — por isso o escopo é só tabelas de paciente.
- **Obstáculo achado no dry-run:** unique index parcial
  `bookings_workspace_group_session_uidx (workspace_id, booking_group_id, session_number) WHERE workspace_id IS NOT NULL`.
  Reservas **id 104 e 105** são duplicata (double-submit, 5s de intervalo, ambas `completed`).
  **Fix não-destrutivo:** movidas 15/16 reservas; a **id 105 ficou com `workspace_id` NULL**
  (segue visível no admin legado; decidir depois se purga a dup).
- **Mecânica:** `BEGIN; SET session_replication_role=replica;` → 20 UPDATEs → `SET … = origin;`
  → `COMMIT;`. `replica` desliga triggers/FK/RLS mas **não** unique indexes (por isso o erro de
  reserva apareceu — e foi tratado).
- **Admin intacto:** isolação `20261104020000` NÃO aplicada → as policies do admin continuam
  vendo tudo. O Fillipe segue no `/admin` normalmente; nada mudou pra ele.
- **Portal:** contas 48/58 confirmadas como teste (logins `paciente`/`teste22`, e-mails
  `@portal.local`, `last_login_at` nulo) → **0 ação**.

**Rollback (se necessário):** `UPDATE <tabela> SET workspace_id = NULL WHERE workspace_id = '056b54a1-1a56-4b5a-b45b-991e1bde3bd7'`
sob `session_replication_role = replica` nas 20 tabelas, **ou** restaurar de `bkp_fillipe_20261130`.

**Falta (Opção A, quando quiser o cutover):** aplicar isolação `20261104020000`, mover o login do
Fillipe para `/workspace`, configurar billing (`workspace_subscriptions`), limpar a reserva dup 105.

---

---

## 1. Situação auditada (prod, 2026-11-30)

- O Fillipe **ainda não tem workspace**. Os 10 workspaces existentes são todos de teste/carga
  (`Gustavo`, `testando`, `Workspace Carga 1–5`, E2E…). Ele opera **100% no admin legado**,
  com os dados em `workspace_id IS NULL`.
- **18 tabelas clínicas** carregam `workspace_id`: `patients`, `anamnesis`, `measurements`,
  `meal_plans`/`meals`/`meal_foods`, `bookings`, `consultation_records`,
  `workout_plans`/`workout_plan_versions`/`workout_session_logs`, `patient_reports`,
  `prescriptions`/`prescription_blocks`, `patient_exam_requests`, `patient_audit_logs`,
  `patient_portal_workspace_links`.

### Footprint do legado (linhas com `workspace_id IS NULL`)

| Entidade | Legado | Total |
|---|---:|---:|
| **patients** | **41** | 326 |
| meal_plans / meals / meal_foods | 53 / 266 / 598 | 85 / 426 / 1083 |
| measurements | 95 | 185 |
| anamnesis | 6 | 36 |
| workout_plans / versions / logs | 7 / 9 / 1 | 9 / 11 / 2 |
| patient_reports | 11 | 12 |
| prescriptions / blocks | 13 / 25 | 13 / 25 |
| patient_exam_requests | 5 | 5 |
| consultation_records / bookings | 25 / 16 | 25 / 16 |
| patient_audit_logs | 196 | 201 |

Volume pequeno (~41 pacientes) → migração rápida, cabe numa transação.

### Achados que reduzem risco
- **Portal dos pacientes = impacto baixo (corrigido 2026-11-30 após prep):** há **2 contas
  ativas** em `patient_portal_accounts`, e — ao contrário do que eu tinha assumido — **são de
  pacientes LEGADOS**: `patient 48` (login `paciente`) e `patient 58` (login `teste22`), ambos
  `workspace_id IS NULL`. Os nomes de login têm **cara de teste**. Os outros ~39 legados não têm
  login de portal. **Tratamento:** se forem contas de teste, **excluir antes** da migração; se
  forem reais, **re-linkar** (passo 7, SQL pronto abaixo). De qualquer forma, é pequeno (2
  pacientes), não os 41.
- **CPF sem duplicidade no legado:** `0` CPFs repetidos entre os 41. Mover todos para **um**
  workspace **não viola** o índice `patients_workspace_cpf_normalized_key`.

### Achados que são decisão/bloqueio
- **Isolação de admin NÃO aplicada:** a migração `20261104020000` (restringe o admin a
  `workspace_id IS NULL`) nunca entrou. A policy `admin_all_patients[ALL]` (e irmãs) vê
  **tudo**, inclusive dados com `workspace_id`. Consequência boa: migrar **não quebra** o
  admin hoje (ele continua vendo os dados). Consequência a decidir: sem ela, não há isolamento
  real — o admin legado e o workspace enxergam os mesmos dados.
- **Identidade do owner — candidato encontrado (prep 2026-11-30):** `is_admin_email()` lê da
  tabela `admin_emails`, que tem **2 e-mails**: o **de plataforma (dev)** e o **login da clínica
  do Fillipe** (`bancosempremai...@gmail.com`, auth user próprio). O owner do workspace deve ser
  o **auth user do login da clínica**. _(Os e-mails/uids concretos foram passados ao usuário no
  chat; mantidos fora deste doc por privacidade.)_ **Confirmar** com o usuário qual dos dois e
  usar o uid dele como `:owner`. O workspace exige `workspace_members (role=owner,
  status=active)` (o default de `status` já é `'active'`).

### Obstáculo técnico central: triggers
Um `UPDATE ... SET workspace_id = …` **direto é bloqueado**. Triggers relevantes:
- `derive_workout_workspace` (workout_plans/versions/sessions/exercises): deriva `workspace_id`
  do pai e **levanta `workout workspace is immutable`** se o valor mudar num UPDATE.
- `prevent_published_workout_version_changes`: versões publicadas são imutáveis.
- `validate_workout_plan_version_lineage`, `validate_workout_session_log_scope`.
- `guard_workspace_meal_plan_scope` / `guard_workspace_meal_child_scope` (meal_plans/meal_foods).
- `derive_consultation_record_workspace`, guards de `bookings` (slot, legacy booking group).

**Mitigação:** rodar a reassociação numa transação com
`SET session_replication_role = replica;` (desliga triggers de usuário **e** checagem de FK
**e** RLS para a sessão — disponível porque o SQL Editor conecta como `postgres`). Depois
`SET session_replication_role = origin;`, verificar e só então `COMMIT`.

---

## 2. O que "migrar o Fillipe" significa — decidir primeiro

**Opção A — Cutover completo p/ tenant (recomendada a médio prazo):** cria workspace do
Fillipe, reassocia os dados, e ele passa a usar `/workspace`. Exige owner auth definido +
(idealmente) aplicar a isolação `20261104020000` + billing (comp/trial).

**Opção B — Reassociação "silenciosa" (menor risco agora):** dá `workspace_id` aos dados do
Fillipe criando o workspace dele, mas ele **continua no `/admin`** (que, sem a isolação, segue
vendo tudo). Serve como passo 1 do cutover, reversível, sem mexer no login dele.

> Recomendo **B agora** (reassociação + workspace criado, admin intacto), e **A depois**
> (ligar isolação + mover o login), cada um validado em staging. Assim o risco é fatiado.

---

## 3. Procedimento seguro (passo a passo)

### Pré-requisitos (obrigatórios)
1. **Backup.** Confirmar PITR do Supabase ligado **e** tirar um `pg_dump` lógico das 18 tabelas
   + `workspaces`/`workspace_members` imediatamente antes. Anotar o timestamp de restauração.
2. **Dry-run em staging.** Restaurar um dump em projeto de staging e rodar o script inteiro lá,
   conferindo as queries de verificação. **Não** executar direto em prod sem isso.
3. **Definir o owner** (auth user do Fillipe) e o **nome** do workspace.
4. **Janela de baixo uso** + avisar que o admin não deve escrever durante a execução.

### Execução (uma transação)
1. Criar o workspace do Fillipe + `workspace_members (owner, active)`.
2. `BEGIN;` → `SET session_replication_role = replica;`
3. `UPDATE ... SET workspace_id = :ws WHERE workspace_id IS NULL;` em **todas** as 18 tabelas
   (ordem indiferente com os triggers desligados). Para `patient_portal_workspace_links` **não**
   há linhas legadas a mexer.
4. `SET session_replication_role = origin;`
5. Rodar as **queries de verificação** (seção 5). Se algo divergir, `ROLLBACK;`.
6. `COMMIT;`

### Pós-migração
7. **Portal:** os pacientes legados **48** (`paciente`) e **58** (`teste22`) têm conta de portal
   ativa. Se forem reais → re-linkar (SQL no passo 7 do script); se forem teste → excluir as
   contas antes. Os demais ~39 legados não têm portal, nada a fazer.
8. **Smoke test** logado como o nutri do workspace: abrir Pacientes, um plano alimentar, um
   treino, relatório, agenda — confirmar que tudo aparece sob o workspace.
9. **(Opção A)** aplicar `20261104020000` em staging→prod e mover o login do Fillipe para
   `/workspace`; criar `workspace_subscriptions` (trial/cortesia).

### Rollback
- Dentro da transação: `ROLLBACK;` reverte tudo.
- Depois do commit: restaurar do dump/PITR, **ou** rodar o UPDATE inverso
  (`SET workspace_id = NULL WHERE workspace_id = :ws`) também sob `session_replication_role =
  replica` — guardar a lista de ids afetados antes, por segurança.

---

## 4. Script DRAFT (NÃO aplicar sem dry-run)

```sql
-- Pré: substituir :ws pelo id do workspace do Fillipe (criado no passo 1) e :owner pelo auth uid.
-- Executar no SQL Editor (conexão postgres). Tudo em uma transação.

BEGIN;

-- (1) Workspace + membership — colunas confirmadas na prep (só `name` é obrigatório em workspaces;
--     id/created_at/portal_tabs têm default; workspace_members precisa de workspace_id/user_id/role,
--     status default já = 'active'). :owner = auth uid do login da clínica.
-- INSERT INTO public.workspaces (name, display_name) VALUES ('Fillipe David', 'Dr. Fillipe David') RETURNING id;  -- anote o id => :ws
-- INSERT INTO public.workspace_members (workspace_id, user_id, role, status) VALUES (:ws, :owner, 'owner', 'active');

-- (2) Desliga triggers/FK/RLS SÓ nesta sessão
SET session_replication_role = replica;

-- (3) Reassocia o legado (workspace_id IS NULL -> :ws)
UPDATE public.patients              SET workspace_id = :ws WHERE workspace_id IS NULL;
UPDATE public.anamnesis             SET workspace_id = :ws WHERE workspace_id IS NULL;
UPDATE public.measurements          SET workspace_id = :ws WHERE workspace_id IS NULL;
UPDATE public.meal_plans            SET workspace_id = :ws WHERE workspace_id IS NULL;
UPDATE public.meals                 SET workspace_id = :ws WHERE workspace_id IS NULL;
UPDATE public.meal_foods            SET workspace_id = :ws WHERE workspace_id IS NULL;
UPDATE public.bookings              SET workspace_id = :ws WHERE workspace_id IS NULL;
UPDATE public.consultation_records  SET workspace_id = :ws WHERE workspace_id IS NULL;
UPDATE public.workout_plans         SET workspace_id = :ws WHERE workspace_id IS NULL;
UPDATE public.workout_plan_versions SET workspace_id = :ws WHERE workspace_id IS NULL;
UPDATE public.workout_session_logs  SET workspace_id = :ws WHERE workspace_id IS NULL;
UPDATE public.patient_reports       SET workspace_id = :ws WHERE workspace_id IS NULL;
UPDATE public.prescriptions         SET workspace_id = :ws WHERE workspace_id IS NULL;
UPDATE public.prescription_blocks   SET workspace_id = :ws WHERE workspace_id IS NULL;
UPDATE public.patient_exam_requests SET workspace_id = :ws WHERE workspace_id IS NULL;
UPDATE public.patient_audit_logs    SET workspace_id = :ws WHERE workspace_id IS NULL;
-- OBS: workout_sessions / workout_plan_exercises herdam workspace_id pela cadeia; como
-- também têm a coluna, incluir UPDATEs equivalentes se tiverem linhas legadas (verificar no dry-run).

-- (4) Religa triggers/FK/RLS
SET session_replication_role = origin;

-- (5) VERIFICAÇÃO — tem de voltar 0 em todas
SELECT 'patients', count(*) FROM public.patients WHERE workspace_id IS NULL
UNION ALL SELECT 'meal_plans', count(*) FROM public.meal_plans WHERE workspace_id IS NULL
UNION ALL SELECT 'workout_plans', count(*) FROM public.workout_plans WHERE workspace_id IS NULL
UNION ALL SELECT 'measurements', count(*) FROM public.measurements WHERE workspace_id IS NULL
UNION ALL SELECT 'consultation_records', count(*) FROM public.consultation_records WHERE workspace_id IS NULL;
-- Checar integridade de cadeia (ex.: meals x meal_plans, exercises x sessions) antes do COMMIT.

-- COMMIT;   -- só depois de conferir a verificação
-- ROLLBACK; -- se algo divergir

-- (7) PORTAL — re-link dos pacientes legados 48/58, SÓ se forem reais e mantidos (DEPOIS do COMMIT).
--     patient_portal_workspace_links(auth_user_id, workspace_id, patient_id, status['active' def], ...).
--     Eles já têm auth_user_id na conta de portal, então dá p/ linkar direto:
-- INSERT INTO public.patient_portal_workspace_links (auth_user_id, workspace_id, patient_id, status)
--   SELECT a.auth_user_id, :ws, a.patient_id, 'active'
--   FROM public.patient_portal_accounts a
--   WHERE a.patient_id IN (48,58) AND a.auth_user_id IS NOT NULL
--   ON CONFLICT DO NOTHING;
--     Caminho "abençoado": fluxo de convite (create_patient_portal_link_invitation +
--     accept_patient_portal_link_invitation). Se 48/58 forem teste → pular e excluir as contas.
```

---

## 5. Checklist Go/No-Go

- [ ] Backup PITR confirmado + `pg_dump` das 18 tabelas tirado agora
- [ ] Dry-run rodado em staging, verificação = 0 nulos, smoke ok
- [ ] Owner auth do Fillipe definido + nome do workspace
- [ ] Decisão A vs B registrada
- [ ] (A) `20261104020000` revisada e testada em staging
- [ ] (A) billing: `workspace_subscriptions` do Fillipe (trial/cortesia) definido
- [ ] Janela combinada, admin sem escrever durante a execução
- [ ] Decidir sobre as 2 contas de portal legadas (48/58): reais → re-link; teste → excluir
- [ ] Pós: smoke logado como o nutri (Pacientes/plano/treino/relatório/agenda)
- [ ] Rollback ensaiado (sei restaurar/reverter)

---

## 6. Resumo franco

O **produto** está pronto (paridade clínica + fundação no ar). A **migração do Fillipe** é um
projeto à parte, mas **menor do que parecia**: volume pequeno, CPF sem duplicata, portal
praticamente sem impacto. Os pontos que **ainda não estão prontos** e precisam de decisão
humana antes de executar: (1) **confirmar o owner auth** (candidato já achado = login da
clínica), (2) **A vs B** (cutover x reassociação), (3) **isolação `20261104020000`** se for
cutover, (4) **billing** do tenant. A prep também descobriu que os pacientes de portal 48/58 são
legados (decidir: reais → re-link, teste → excluir).
Com o dry-run em staging + backup, dá para fazer **com segurança** — mas não às cegas e não sem
essas 4 decisões.

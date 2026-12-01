# Backlog Consolidado — Ciclo 1 (2026-12-01)

Consolidado a partir de 5 diagnósticos paralelos (Testes, Organização, Segurança, UI/UX, Mercado).
Prioridade: **segurança crítica > bugs > desempenho > melhorias**.
Legenda: ⬜ pendente · 🔄 em andamento · ✅ concluído · ⛔ bloqueado

Frentes de trabalho sem sobreposição de arquivos — ver `.coordination/PROTOCOLO.md`.

---

## 🔴 CRÍTICOS

| # | Grupo | Item | Arquivo | Esforço | Evidência |
|---|---|---|---|---|---|
| C-01 | 4 | **Nenhum modal tem `role="dialog"` / `aria-modal` / focus trap / ESC** — 7 modais de agendamento + ~6 de admin + 5 de workspace | `BookingDetailModal`, `CompleteSessionModal`, `NewBookingModal`, `RecordDetailModal`, `RescheduleBookingModal`, `ScheduleReturnModal`, `SendMaterialModal` | M | `grep -rl 'role="dialog"' src/` → vazio em `src/pages/admin/agendamentos/`; `aria-modal` só em `LeadCapturePopup.tsx` |
| C-02 | 4 | **Nenhuma aba tem `aria-controls` / `role="tabpanel"`** — pattern `role="tab"` presente sem painel acessível | `WorkspacePatientDetailPage.tsx:481`, `WorkspaceAgendaPage.tsx:67` | P | `grep -rn 'role="tabpanel"' src/` → 0 ocorrências; `aria-controls` → 0 |
| C-03 | 3 | **Wildcard CORS em endpoint autenticado de mutação** — qualquer origem pode disparar cancelamento de assinatura | `cancel-workspace-subscription/index.ts:5` | P | `"Access-Control-Allow-Origin": "*"` |
| C-04 | 3 | **Caminho paralelo de autorização admin** — `VITE_ADMIN_EMAIL` (variável client-visible) concede admin sem passar por `is_admin_email()` nem trilha de auditoria | `_shared/adminAuth.ts:80-93` | M | linha 91 retorna admin antes do fallback ao banco (linha 95) |

---

## 🟠 ALTOS

| # | Grupo | Item | Arquivo | Esforço | Evidência |
|---|---|---|---|---|---|
| A-01 | 2 | **`tsconfig.app.json` com `strict: false` e `noImplicitAny: false`** — contradiz o CLAUDE.md ("TypeScript estrito: sem `any`") | `tsconfig.app.json:16,25` | G | `strict: false` (linha 25); `tsconfig.node.json:16` tem `strict: true` — inconsistente |
| A-02 | 3 | **24 migration candidates não aplicadas** — RLS de `patients`, training, anamnesis, measurements, prescriptions etc. sem isolamento de workspace | `supabase/migration-candidates/` (24 arquivos) | G | `20261103020000`, `20261107020000`, `20261209000000`, `20261212000000` |
| A-03 | 1 | **Sem CI** — 93 arquivos de teste, nenhum workflow GitHub Actions | `.github/workflows/` inexistente | M | `ls .github/workflows/` → não existe |
| A-04 | 1 | **Sem e2e para jornadas críticas** — 1 spec cobre 3 páginas públicas + 2 redirects; login, criar paciente, excluir plano, agendar não cobertos | `e2e/smoke.spec.ts` | G | único arquivo em `e2e/` |
| A-05 | 4 | **Erros de login e de pagamento não anunciados** — sem `role="alert"` nem `aria-live` | `AdminLogin.tsx:108`, `PatientPortalLogin.tsx:68`, `WorkspacePublicBookingPage.tsx:645` | P | `grep 'role="alert"'` → 0 nos 3 arquivos |
| A-06 | 4 | **`ProtectedRoute` renderiza tela em branco** durante verificação de auth | `src/components/admin/ProtectedRoute.tsx:13` | P | `WorkspaceProtectedRoute.tsx` já usa `LeafLoader` — padrão existe |
| A-07 | 3 | **`is_admin_email()` confia no claim `auth.role()`** — se um JWT com `role: service_role` ever passar, todas as RPCs admin abrem | `20260803010000_admin_allowlist_rls.sql:38` | M | `IF auth.role() = 'service_role' THEN RETURN true;` |
| A-08 | 3 | **Taxas de pagamento do Mercado Pago vulneráveis** — sem rate limit em `cancel-workspace-subscription` e `extend_workspace_trial` | `cancel-workspace-subscription/index.ts`, `20261211000000:104` | P | sem `enforceRateLimit`; GRANT `TO authenticated` sem limite |
| A-09 | 4 | **CORS inconsistente** — `send-broadcast` restringe a `SITE_URL`; `cancel-workspace-subscription`, `create-workspace-subscription`, `workspace-access-request-admin` usam `*` | 3 arquivos | P | contraste entre `send-broadcast:6` e `cancel-workspace-subscription:5` |
| A-10 | 4 | **10 arquivos com cor hardcoded quebrando dark mode** | `MealTableEditor`, `ClinicalCentralTab`, `WorkspaceEmailMaterialModal`, `WorkspaceMeasurementCharts`, `WorkspacePaywall`, `WorkspaceRecordatorioTab`, `WorkspaceTrainingTab`, `WorkspaceTrialGate`, `AdminPlanoAlimentar`, `PublicSaaSLandingPage` | M | `grep '#166b50\|#e6f1eb\|bg-white/70'` |

---

## 🟡 MÉDIOS

| # | Grupo | Item | Arquivo | Esforço | Evidência |
|---|---|---|---|---|---|
| M-01 | 4 | 8 links `target="_blank"` sem `rel="noopener noreferrer"` | `AdminLayout:304`, `ClientGate:46`, `CTASection:34`, `Footer:90`, `PricingSection:96`, `ResultsSection:131`, `WhatsAppButton:68`, `WorkspaceBookingSettingsTab:343` | P | 8 ocorrências |
| M-02 | 2 | ESLint: 6 erros + 30 warnings | `WorkspaceAuthContext.tsx:41,52,69` (empty block), `workspaceBookings.test.ts:218` (control char) | P | `npx eslint .` → 36 problems |
| M-03 | 2 | `cacheDir: "/tmp/vite-cache"` — caminho Unix em máquina Windows | `vite.config.ts:10` | P | path inválido no Windows |
| M-04 | 2 | `.agents/team.md` obsoleto — cita `multi_agent_v1.spawn_agent` e modelos `gpt-5.5` (API inexistente) | `.agents/team.md` | P | nenhuma referência válida no harness atual |
| M-05 | 3 | `send-workspace-email`: wildcard CORS + `type` controlado pelo body | `send-workspace-email/index.ts:5,186-280` | M | tipo sem enum; `type: "admin-new-signup"` |
| M-06 | 3 | `broadcastAudience` lê `patients` com `workspace_id IS NULL` via `service_role` (bypassa RLS) sem gate de escopo no banco | `_shared/broadcastAudience.ts:142` | M | herança de legado Fillipe |
| M-07 | 3 | `extend_workspace_trial` com EXECUTE para `authenticated` (checagem de admin só em runtime) | `20261211000000:104-106` | P | GRANT sem limite |
| M-08 | 4 | `onClick` em `<div>` — backdrop de modal e linha de tabela | `ExamLibraryManager.tsx:160`, `BookingRecordsTab.tsx:144` | P | `<div ... onClick>` |
| M-09 | 4 | `ThemeContext` sem `useMemo`/`useCallback` — re-render cascata | `src/contexts/ThemeContext.tsx` | P | `grep -c` → 0 |
| M-10 | 1 | 2 testes pré-existentes falhando | `workspacePatients.test.ts`, `FoodSearchInput.test.tsx` | M | 477/479 passam; ambos em arquivos não tocados pela branch |
| M-11 | 1 | Sem threshold de cobertura no vitest | `vitest.config.ts` | P | config sem `coverage` |
| M-12 | 1 | ~100 componentes/páginas sem teste (detalhe no relatório G1) | `src/pages/**`, `src/components/**` | G | inventário por `find` |
| M-13 | 2 | Componentes obsoletos não importados por nada (código morto) | `ShopSection.tsx`, `PricingSection.tsx`, `ScheduleSection.tsx` | P | `grep` → 0 imports |
| M-14 | 3 | `VITE_ADMIN_EMAIL` em `.env.example` — variável client-side exposta | `.env.example:13` | P | bundled pelo Vite |
| M-15 | 4 | Sem virtualização em listas grandes | listas de pacientes/agendamentos | M | sem `react-window`/`react-virtuoso` |
| M-16 | 2 | Sem Prettier — formatação inconsistente | — | P | sem `.prettierrc*` |
| M-17 | 3 | E-mail pessoal hardcoded no código de produção | `send-workspace-email/index.ts` (~285) | P | `gustavu.dev@gmail.com` |

---

## 🔵 BAIXOS / MERCADO

| # | Grupo | Item | Estado |
|---|---|---|---|
| B-01 | 5 | **Preço igual ao DietSystem (R$79,90/mês)** — sem diferenciação de preço | 📋 monitorar |
| B-02 | 5 | **IA é baseline** — Flow Nutri (transcrição, foto corporal, exames, bioimpedância, import PDF) e DietSystem (BodyScan) já têm; o produto não tem | 📋 backlog — gap de 2º maior |
| B-03 | 5 | **App do paciente nativo é baseline** — 4 de 5 concorrentes têm (iOS+Android); o produto só tem portal web | 📋 backlog |
| B-04 | 5 | **WhatsApp integrado é baseline** — Flow Nutri e DietSystem têm confirmação automática; o produto só tem link manual | 📋 backlog |
| B-05 | 5 | **Base de alimentos** — concorrentes citam 22 mil+ itens; verificar cobertura do catálogo master | 📋 backlog |
| B-06 | 5 | **Vantagem competitiva real** — treino de força + biblioteca + PDF, 0 de 9 concorrentes oferecem | ✅ manter como eixo de posicionamento |
| B-07 | 5 | **Multi-tenant white-label** — concorrentes são single-tenant; este produto é SaaS multi-workspace | ✅ manter |
| B-08 | 3 | `.env` no histórico git (SEC-8) | ⛔ decisão do gestor (rewrite de histórico) |
| B-09 | 3 | CSP com `unsafe-inline` (SEC-5) | ⛔ decisão do gestor (pode quebrar Mercado Pago) |
| B-10 | 3 | `FORCE ROW LEVEL SECURITY` em ~50 tabelas | 📋 backlog — esforço grande |
| B-11 | 3 | Policies de booking sem `status='active'` (ex-membro mantém acesso) | 📋 backlog |
| B-12 | 2 | `docs/SAAS-ACCESS-PRIVACY-DRAFT.md` é rascunho não publicado | 📋 backlog |
| B-13 | 5 | App mobile nativo do paciente — decisão de produto | ⛔ gestor |

---

## Fontes de mercado (G5)

- [Flow Nutri — comparativo 2026](https://flownutri.com/melhor-software-para-nutricionista) (dados conferidos 31/10/2026)
- [DietSystem — preços](https://www.dietsystem.com.br/precos/)
- [DietSystem — site](https://www.dietsystem.com.br/)
- [Dietbox](https://dietbox.me/)
- [Alianutri — como comparar](https://alianutri.com.br/comparar)
- [Salte — funcionalidades para clínica](https://salte.app/blog/software-para-nutricionista-clinica-funcionalidades-prontuario-evolucao-2)
- [TryTwoFold — IAs para nutricionistas](https://www.trytwofold.com/pt-br/blog/melhores-ias-para-nutricionistas)
- [Nutrio](https://nutrio.com.br/) · [Dietitian](https://dietitian.com.br/) · [Fitlab](https://www.fitlab.pro/app)
- [Telediets — buyer's guide](https://telediets.com/nutrition-software-ai/) · [Nutritio — EHR comparison](https://nutritioapp.com/nutrition-software-comparison/)

### Tabela competitiva (G5)

| Software | Preço/mês | Prontuário | Agenda | Cardápio | App paciente | IA | WhatsApp |
|---|---|---|---|---|---|---|---|
| Flow Nutri | R$79 (R$69 anual) · free até 5 pacientes | ✅ | ✅ site próprio | ✅ 22k+ alimentos | ✅ iOS/Android white-label | ✅ transcrição, fotos, exames, bioimpedância, import PDF | ✅ incluso |
| DietSystem | R$79,90 (R$29,90 1º mês) | ✅ anamnese por IA | ✅ link público | ✅ PDF + app | ✅ iOS/Android | ✅ transcrição + BodyScan | ✅ WhatsApp Business |
| Amplimed | R$89 Lite / R$139 Pro | ⚠️ escasso | ✅ PRO | ⚠️ parcial | ✅ sem cardápio | ⚠️ módulo separado | ⚠️ módulo separado |
| Dietbox | — | ✅ | ✅ | ✅ lâminas educativas | ✅ | — | WhatsSync/Academy |
| **Este produto** | R$79,90 | ✅ | ✅ | ✅ | ⚠️ só portal web | ❌ | ⚠️ só link |

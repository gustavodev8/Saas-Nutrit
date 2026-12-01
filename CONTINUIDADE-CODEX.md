# Continuidade Codex — Ciclo 1 (pós 2026-12-01)

## Repositório
- GitHub: `gustavodev8/Saas-Nutrit`
- Branch ativa: `grupo/g3-seguranca`
- Deploy: Vercel auto-deploy via `main`
- Supabase prod: `qwwltjaoftnsuvpgrsmm`

## Stack
React 18 + TypeScript + Vite + Tailwind + shadcn/ui (Radix UI) + React Router v7 + Supabase

**Regras de codificação obrigatórias (CLAUDE.md):**
- `src/components/ui/` → NÃO editar (shadcn/ui gerado)
- Ícones: lucide-react
- Sem CSS inline nem .css separados — somente Tailwind
- `tsconfig.app.json` tem `strict: false` — não confiar no tsc para pegar erros de tipo

## Estado atual do ciclo 1

### Commits entregues (já em grupo/g3-seguranca)
| Commit | O que fez |
|--------|-----------|
| `bc95f9f0` | C-03/A-09 CORS wildcard fechado; C-04 caminho paralelo admin removido; A-08 rate limit; M-17 e-mail hardcoded; M-14 .env.example |
| `13a903ef` | **C-01** 7 modais → DialogPrimitive (role=dialog, aria-modal, focus trap, ESC); **A-07** is_admin_email() sem bypass service_role |

### Backlog aberto (do `.coordination/BACKLOG-CICLO-1.md`)

#### 🔴 CRÍTICOS restantes
| # | Descrição | Arquivos | Esforço |
|---|-----------|----------|---------|
| C-02 | Nenhuma aba tem `aria-controls`/`role="tabpanel"` | `WorkspacePatientDetailPage.tsx:481`, `WorkspaceAgendaPage.tsx:67` | P |

#### 🟠 ALTOS restantes
| # | Descrição | Arquivos | Esforço |
|---|-----------|----------|---------|
| A-05 | Erros de login/pagamento sem `role="alert"` nem `aria-live` | `AdminLogin.tsx:108`, `PatientPortalLogin.tsx:68`, `WorkspacePublicBookingPage.tsx:645` | P |
| A-06 | `ProtectedRoute` renderiza tela em branco durante auth | `src/components/admin/ProtectedRoute.tsx:13` (fix: usar `LeafLoader` como `WorkspaceProtectedRoute.tsx`) | P |
| A-02 | 24 migration candidates não aplicadas (RLS workspace) | `supabase/migration-candidates/` | G |
| A-03 | Sem CI (GitHub Actions) | `.github/workflows/` inexistente | M |
| A-04 | E2E só cobre 3 páginas públicas; login/criar paciente/agendar não cobertos | `e2e/smoke.spec.ts` | G |

#### 🟡 MÉDIOS restantes (selecionar os mais baratos)
| # | Descrição | Arquivos |
|---|-----------|---------|
| M-01 | 8 links `target="_blank"` sem `rel="noopener noreferrer"` | AdminLayout, Footer, WhatsAppButton, etc. |
| M-05 | `send-workspace-email`: wildcard CORS + `type` sem enum | `send-workspace-email/index.ts` |
| M-06 | `broadcastAudience` lê legado sem gate de scope | `_shared/broadcastAudience.ts:142` |
| M-08 | `onClick` em `<div>` (backdrop modal + linha de tabela) | `ExamLibraryManager.tsx:160`, `BookingRecordsTab.tsx:144` |
| M-09 | `ThemeContext` sem `useMemo`/`useCallback` | `src/contexts/ThemeContext.tsx` |

## Como executar
```bash
npm run dev        # localhost:8080
npm run build      # build prod (tsc + vite build)
npm test -- --run  # suite completa sem watch (484 testes, ~2 min)
npm run lint       # ESLint
npx tsc --noEmit   # check de tipos
```

## Regras de branch/commit
- Trabalhar em `grupo/g3-seguranca` (branch atual)
- Push: `git push --set-upstream origin grupo/g3-seguranca` se precisar
- Mensagem de commit em Conventional Commits (pt-BR ok no corpo)
- Atribuição obrigatória no fim: `Co-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>`

## Verificação antes de commitar
1. `npx tsc --noEmit` → 0 erros
2. `npm test -- --run` → todos os testes passando
3. `npm run lint` → 0 erros ESLint (warnings tolerados)

## Itens DECIDIDOS — NÃO fazer sem pedido explícito do gestor
- SEC-5: endurecer CSP (remove unsafe-inline) → pode quebrar Mercado Pago
- SEC-8: rewrite de histórico git (.env exposto)
- A-02: aplicar 24 migrations candidates → esforço grande
- Qualquer push para `main` ou PR de merge → só o gestor faz

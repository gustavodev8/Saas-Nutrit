# Painel de Execução — NutriNutri

Última atualização: 2026-12-01 · Ciclo 1 (Diagnóstico → Execução)

## Visão geral

| Grupo | Branch | Diagnóstico | Execução | Revisão | Estado |
|---|---|---|---|---|---|
| 1 · Testes | `grupo/g1-testes` | ✅ | 🔄 | ✅ | 2 commits — suíte verde |
| 2 · Organização | `grupo/g2-organizacao` | ✅ | 🔄 | ✅ | 8 commits — ESLint 0 erros |
| 3 · Segurança | `grupo/g3-seguranca` | ✅ | 🔄 | ⬜ | em andamento, 0 commits |
| 4 · UI/UX | `grupo/g4-uiux` | ✅ | 🔄 | ✅ | 7 commits + 10 arquivos em edição |
| 5 · Mercado | `grupo/g5-mercado` | ✅ | ✅ | ✅ | relatório em `G5-MERCADO.md` |

## Worktrees (isolamento)

| Grupo | Worktree |
|---|---|
| G1 | `C:/Users/Lenovo/.codex/worktrees/g1-testes` |
| G2 | `C:/Users/Lenovo/.codex/worktrees/g2-organizacao` |
| G3 | `C:/Users/Lenovo/.codex/worktrees/booking-delete-feedback/nutri_ladingpage` |
| G4 | `C:/Users/Lenovo/.codex/worktrees/g4-uiux` |
| Magistral | `C:/Users/Lenovo/.codex/worktrees/magistral-integracao` |

**Zero sobreposição de arquivos** entre branches (verificado por `comm -12`).

## Revisão do Magistral (verificada por execução)

| Branch | Verificação | Resultado |
|---|---|---|
| G1 | `vitest run` nos 2 arquivos corrigidos | ✅ 12/12 verdes (M-10 resolvido) |
| G2 | `npx eslint .` | ✅ 0 erros (era 6), 23 warnings restantes |
| G4 | `vitest run` em 6 arquivos de teste | ✅ 16/16 verdes |
| PR #33 | `git rev-parse` local vs remoto | ✅ `545f4f85` = `545f4f85` |

## Itens entregues no Ciclo 1

### G1 · Testes
- `9d05f663` — corrige mock incompleto da cadeia de filtros (`workspacePatients`)
- `de0bc5fa` — reescreve teste obsoleto pela busca real (`FoodSearchInput`)
- Em andamento: `vitest.config.ts` com `testTimeout: 30s` + thresholds de cobertura v8

### G2 · Organização
- `9dc6ff51` — remove `ShopSection.tsx` e `ScheduleSection.tsx` (código morto, M-13)
- `a2dcbdee` — `cacheDir` relativo ao projeto em vez de path Unix (M-03)
- `2b053112` — externaliza `html2canvas`, elimina chunk morto de 201 kB (PERF-7)
- `34af653d` — zera os 6 erros do ESLint (M-02)
- `dfce7d63` — reescreve `.agents/team.md` (M-04)
- `e05f61da` — adiciona Prettier + scripts (M-16)
- `9ec9bd9c` — atualiza CLAUDE.md, AGENTS.md, README.md, PROJETO_OVERVIEW.md
- `35d42811` — evidencia pendência de retenção que bloqueia o intake

### G4 · UI/UX
- `e33ae1c8` — `rel="noopener noreferrer"` em links que abrem em nova aba (M-01 parcial)
- `8b470366` — `role="alert"` em erros de login e pagamento (A-05)
- `93df46ca` — `ProtectedRoute` mostra loader em vez de tela em branco (A-06)
- `f16631f6` — memoiza `ThemeContext` (M-09)
- `a7ab4f29` — `onClick` de `<div>` → elemento focável (M-08)
- `74614188` — `focus:opacity-100` no botão excluir paciente (UX-9)
- `c8677e9e` — abas ligadas ao painel com `aria-controls`/`role="tabpanel"` (C-02)
- Em andamento: A-10 (10 arquivos com cor hardcoded), UX-10 (`AlertDialog`), C-01 (17 modais → Radix `Dialog`)

### G5 · Mercado
Relatório completo em `.coordination/G5-MERCADO.md`. **MKT-1 (diferencial único) REFUTADO** —
PremiumCoach R$47, Welltrainer R$37 e Prime Coaching R$59,90 já entregam treino + biblioteca
+ app + dieta. Novo: Nutreasy **grátis** com pacientes ilimitados (preço-piso), zero IA no
produto, sem PWA, sem sync Google Calendar, sem WhatsApp Business API, 24 exercícios
seedados na biblioteca.

## Incidente resolvido

Worktree compartilhado usado por 3 grupos → deleção do G2 vazou para a árvore do G3.
Contido, trabalho íntegro, zero perda. Detalhes em `INCIDENTE-WORKTREE.md`.

## Decisões do gestor pendentes

1. **SEC-5** — CSP sem `unsafe-inline'` (B-09). Pode quebrar o SDK do Mercado Pago.
2. **SEC-8** — `.env` no histórico git (B-08). Exige rewrite de histórico.
3. **SEC-7 / B-10** — `FORCE ROW LEVEL SECURITY` em ~50 tabelas. Esforço grande.
4. **MKT-1** — recalibrar ou abandonar a claim de "diferencial único de treino".
5. **Preço** — piso gratuito (Nutreasy) vs R$79,90/mês: modelo de tier a decidir.

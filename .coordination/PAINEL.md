# Painel de Execução — NutriNutri

Última atualização: 2026-12-01 · Ciclo 1 (Diagnóstico)

## Visão geral

| Grupo | Delegador | Diagnóstico | Execução | Revisão | Integração | Estado |
|---|---|---|---|---|---|---|
| 1 · Testes | — | 🔄 | ⬜ | ⬜ | ⬜ | **em andamento** |
| 2 · Organização | — | 🔄 | ⬜ | ⬜ | ⬜ | **em andamento** |
| 3 · Segurança | — | 🔄 | ⬜ | ⬜ | ⬜ | **em andamento** |
| 4 · UI/UX | — | 🔄 | ⬜ | ⬜ | ⬜ | **em andamento** |
| 5 · Mercado | — | 🔄 | ⬜ | ⬜ | ⬜ | **em andamento** |

Legenda: ⬜ pendente · 🔄 em andamento · ✅ concluído · ⛔ bloqueado

## Fila do backlog (consolidada pelo Magistral)

### Críticos
| # | Item | Grupo | Estado |
|---|---|---|---|
| UX-2 | 7 modais sem `role="dialog"`/`aria-modal`/focus trap | 4 | ⬜ |
| UX-3 | Abas sem `aria-controls`/`role="tabpanel"` | 4 | ⬜ |
| TEST-4 | Sem e2e para jornadas críticas | 1 | ⬜ |

### Altos
| # | Item | Grupo | Estado |
|---|---|---|---|
| BUG-2 | Fallback INSERT anônimo morto em `insertBooking` | 3 | ⬜ |
| PERF-2 | Contextos sem `useMemo` — re-render cascata | 4 | ⬜ |
| PERF-3 | Loop de fetch em `MealTableEditor` | 4 | ⬜ |
| PERF-4 | Polling PIX sem timeout | 4 | ⬜ |
| PERF-5 | 98× `select("*")` em tabelas largas | 3 | ⬜ |
| PERF-6 | Índices ausentes em tabelas filtradas | 3 | ⬜ |
| SEC-5 | CSP com `unsafe-inline` | 3 | ⬜ |
| SEC-6 | `target="_blank"` sem `noopener` | 3 | ⬜ |
| SEC-7 | Sem `FORCE ROW LEVEL SECURITY` | 3 | ⬜ |
| UX-4 | Erros de login sem `role="alert"` | 4 | ⬜ |
| UX-5 | Erro de pagamento não anunciado | 4 | ⬜ |
| UX-6 | Tela em branco no `ProtectedRoute` | 4 | ⬜ |
| UX-9 | Botão excluir invisível por hover | 4 | ⬜ |
| UX-10 | Confirmação de exclusão sem `AlertDialog` | 4 | ⬜ |
| TEST-1 | 4 falhas pré-existentes na suíte | 1 | ⬜ |

### Médios / baixos
| # | Item | Grupo | Estado |
|---|---|---|---|
| SEC-9 | Policies de booking sem `status='active'` | 3 | ⬜ |
| SEC-8 | `.env` no histórico git | 3 | ⬜ |
| BUG-3 | Reagendamento sem rollback | 4 | ⬜ |
| BUG-4 | `key` por índice em cards de exame | 4 | ⬜ |
| BUG-5 | Gráfico retorna `null` sem feedback | 4 | ⬜ |
| BUG-6 | `autoCompleteBookings` sem proteção concurrency | 3 | ⬜ |
| PERF-7 | `html2canvas` em chunk morto | 2 | ⬜ |
| PERF-8 | 9 abas do prontuário estáticas | 4 | ⬜ |
| PERF-9 | Scroll listeners sem throttle | 4 | ⬜ |
| PERF-10 | `supabase.ts` 216 kB no chunk principal | 2 | ⬜ |
| UX-11 | Labels sem associação com inputs | 4 | ⬜ |
| UX-12 | Troca de etapa sem `aria-live` | 4 | ⬜ |
| UX-13 | `aria-current="step"` fora de contexto | 4 | ⬜ |
| UX-14 | Rolagem horizontal sem indicador | 4 | ⬜ |
| UX-15 | Alvo de toque 28 px | 4 | ⬜ |
| LINT-* | Backlog de lint/formatação | 2 | ⬜ |
| DEAD-* | Código morto/duplicado | 2 | ⬜ |
| DOC-* | Documentação desatualizada | 2 | ⬜ |
| MKT-* | Lacunas de mercado | 5 | ⬜ |

## Decisões do gestor pendentes

1. **CSP sem `unsafe-inline'`** (SEC-5) — visível, pode quebrar SDK do Mercado Pago.
2. **Limpeza de histórico git** (SEC-8) — exige rewrite de histórico; decisão do gestor.
3. **`FORCE ROW LEVEL SECURITY`** (SEC-7) — esforço grande; decidir escopo.

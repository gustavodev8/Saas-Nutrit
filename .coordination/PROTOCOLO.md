# Protocolo de Execução em 3 Níveis — NutriNutri

## Níveis

| Nível | Papel | Quem | Pode |
|---|---|---|---|
| 1 | **Magistral** | gestor + Claude (orquestrador principal) | Define grupos/escopo/prioridade, arbitra conflitos entre grupos, guia delegadores travados, aprova entregas, aciona o gestor só para decisões que dependem dele |
| 2 | **Delegador** | 1 Claude por grupo | Recebe escopo, quebra em tarefas atômicas, distribui aos executores, revisa entregas, consolida relatório do grupo. **Não implementa.** |
| 3 | **Executor** | Sonnet, vários por grupo, em paralelo | Tarefa de escopo fechado (arquivos + critério de pronto definidos). Implementa, escreve testes, devolve evidência (diff + testes). **Não commita.** |

## Grupos

| # | Grupo | Domínio |
|---|---|---|
| 1 | Testes | unitários, integração, E2E dos fluxos críticos, cobertura |
| 2 | Organização | estrutura, lint, formatação, código morto/duplicado, documentação |
| 3 | Segurança | auth/authz, validação de entrada, injeção/XSS/CSRF, segredos, dependências, rate limit, LGPD |
| 4 | UI/UX | design system, responsividade, acessibilidade, estados de loading/erro/vazio |
| 5 | Mercado | concorrentes e tendências do nicho (com fontes e data), lacunas de funcionalidade e UX |

## Propriedade de arquivos (fronteiras — sem sobreposição)

O grupo que é dono de um arquivo é o ÚNICO que pode alterá-lo. Se um grupo precisa
de um arquivo de outro, ele **escala ao Magistral** — não altera por conta própria.

### G1 — Testes
- `src/**/*.test.ts`, `src/**/*.test.tsx`
- `e2e/**`
- `vitest.config.ts`, `playwright.config.ts`, `playwright-fixture.ts`
- `src/test/**`

### G2 — Organização
- `eslint.config.js`, `vite.config.ts`, `tsconfig*.json`, `package.json`, `package-lock.json`
- `docs/**`
- `*.md` na raiz (exceto `BACKLOG-2026-12-01.md` e `CONTINUIDADE-CODEX.md`, do Magistral)
- `scripts/**`, `.agents/**`
- Componentes obsoletos declarados no CLAUDE.md: `src/components/ShopSection.tsx`, `src/components/PricingSection.tsx`, `src/components/ScheduleSection.tsx`

### G3 — Segurança
- `supabase/**` (migrations, functions, tests, configs)
- `vercel.json`
- `src/lib/supabase.ts`
- `src/lib/mpWebhookSecurity.ts`, `src/lib/mpWebhookSecurity.test.ts`
- `src/lib/workspaceAccess*`, `src/lib/workspaceAuth*`
- `src/components/admin/ProtectedRoute.tsx`, `src/components/workspace/WorkspaceProtectedRoute.tsx`
- `.env.example`, `.github/**`

### G4 — UI/UX
- `src/components/**` (exceto `src/components/ui/**`, que é shadcn/ui — **somente leitura**, nunca editar)
- `src/pages/**`
- `src/contexts/**`, `src/hooks/**`
- `src/index.css`, `src/App.tsx`, `src/main.tsx`

### G5 — Mercado
- `docs/market/**` (criado pelo grupo)
- Todo o resto: **somente leitura**

## Regras de execução

1. **Executores não commitam.** Devolvem diff + evidência de teste. O delegador commita.
2. **Branch por grupo.** Cada grupo trabalha em branch própria a partir do HEAD da branch de integração.
3. **Commits pequenos e focados.** Um commit por tarefa atômica, com mensagem explicando o porquê.
4. **Nenhum arquivo fora do escopo do grupo.** Descobrir que precisa sair do escopo = escalar, não invadir.
5. **Nada em produção sem passar pelo Magistral.** Banco, credenciais, deploy e secrets são do Magistral.
6. **Nada é declarado corrigido sem execução.** Teste passando ou comportamento observado, senão é hipótese.
7. **Duas tentativas malsucedidas = parar e reportar.**

## Ciclo

```
1. Diagnóstico  — cada grupo audita em modo somente leitura, reporta achados com evidência
2. Consolidação — o Magistral funde num backlog único priorizado
3. Execução     — delegadores distribuem; executores trabalham em paralelo
4. Revisão      — o delegador revisa seus executores; o Magistral revisa os delegadores
5. Integração   — merge por grupo, suíte completa + build a cada integração
6. Repetir      — até o backlog crítico e alto estar zerado e verificado
```

## Escalonamento

Executores e delegadores escalam ao Magistral em: bloqueios, conflito de arquivo
entre grupos, decisão de arquitetura, risco de segurança, ou pedido de mudança
em produção.

# Equipe de Execucao do Projeto

Este arquivo descreve o modelo de execucao em 3 niveis usado no repositorio
`nutri_ladingpage`. Ele substitui a versao anterior, que citava uma API de
spawn (`multi_agent_v1.spawn_agent`) e modelos (`gpt-5.5`, `gpt-5.4`) que nao
existem no harness atual.

A fonte da verdade e `.coordination/PROTOCOLO.md` (versionado pelo
coordenador). Este arquivo resume o mesmo protocolo para quem abre o repo sem
o contexto do ciclo.

## Os 3 niveis

| Nivel | Papel | Quem | Pode |
|---|---|---|---|
| 1 | **Magistral** | gestor + Claude orquestrador principal | Define grupos, escopo e prioridade; arbitra conflitos entre grupos; guia delegadores travados; aprova entregas; aciona o gestor so para decisoes que dependem dele |
| 2 | **Delegador** | 1 Claude por grupo | Recebe o escopo do grupo, quebra em tarefas atomicas, distribui aos executores, revisa as entregas, consolida o relatorio do grupo. **Nao implementa.** |
| 3 | **Executor** | Claude Sonnet, varios em paralelo por grupo | Tarefa de escopo fechado (arquivos + criterio de pronto definidos). Implementa, escreve testes, devolve evidencia (diff + testes). **Nao commita.** |

O harness real e o Claude Code: o nivel 1 e a sessao principal, o nivel 2 e um
delegador por grupo e o nivel 3 sao subagentes lancados com a ferramenta
`Agent` (`subagent_type: "general-purpose"`, `model: "sonnet"`).

## Grupos

| # | Grupo | Dominio |
|---|---|---|
| 1 | Testes | unitarios, integracao, E2E dos fluxos criticos, cobertura |
| 2 | Organizacao | estrutura, lint, formatacao, codigo morto/duplicado, documentacao |
| 3 | Seguranca | auth/authz, validacao de entrada, injecao/XSS/CSRF, segredos, dependencias, rate limit, LGPD |
| 4 | UI/UX | design system, responsividade, acessibilidade, estados de loading/erro/vazio |
| 5 | Mercado | concorrentes e tendencias do nicho (com fontes e data), lacunas de funcionalidade e UX |

## Propriedade de arquivos (fronteiras — sem sobreposicao)

O grupo dono de um arquivo e o UNICO que pode altera-lo. Se um grupo precisa
de um arquivo de outro, ele **escala ao Magistral** — nao altera por conta
propria.

### G1 — Testes
- `src/**/*.test.ts`, `src/**/*.test.tsx`
- `e2e/**`
- `vitest.config.ts`, `playwright.config.ts`, `playwright-fixture.ts`
- `src/test/**`

### G2 — Organizacao
- `eslint.config.js`, `vite.config.ts`, `tsconfig*.json`, `package.json`, `package-lock.json`
- `docs/**`
- `*.md` na raiz (exceto `BACKLOG-2026-12-01.md` e `CONTINUIDADE-CODEX.md`, do Magistral)
- `scripts/**`, `.agents/**`
- Componentes obsoletos declarados no CLAUDE.md: `src/components/ShopSection.tsx`, `src/components/PricingSection.tsx`, `src/components/ScheduleSection.tsx`

### G3 — Seguranca
- `supabase/**` (migrations, functions, tests, configs)
- `vercel.json`
- `src/lib/supabase.ts`
- `src/lib/mpWebhookSecurity.ts`, `src/lib/mpWebhookSecurity.test.ts`
- `src/lib/workspaceAccess*`, `src/lib/workspaceAuth*`
- `src/components/admin/ProtectedRoute.tsx`, `src/components/workspace/WorkspaceProtectedRoute.tsx`
- `.env.example`, `.github/**`

### G4 — UI/UX
- `src/components/**` (exceto `src/components/ui/**`, que e shadcn/ui — **somente leitura**, nunca editar)
- `src/pages/**`
- `src/contexts/**`, `src/hooks/**`
- `src/index.css`, `src/App.tsx`, `src/main.tsx`

### G5 — Mercado
- `docs/market/**` (criado pelo grupo)
- Todo o resto: **somente leitura**

## Regras de execucao

1. **Executores nao commitam.** Devolvem diff + evidencia de teste. O delegador commita.
2. **Branch por grupo.** Cada grupo trabalha em branch propria a partir do HEAD da branch de integracao.
3. **Commits pequenos e focados.** Um commit por tarefa atomica, com mensagem explicando o porque.
4. **Nenhum arquivo fora do escopo do grupo.** Descobrir que precisa sair do escopo = escalar, nao invadir.
5. **Nada em producao sem passar pelo Magistral.** Banco, credenciais, deploy e secrets sao do Magistral.
6. **Nada e declarado corrigido sem execucao.** Teste passando ou comportamento observado, senao e hipotese.
7. **Duas tentativas malsucedidas = parar e reportar.**

## Ciclo

```
1. Diagnostico  — cada grupo audita em modo somente leitura, reporta achados com evidencia
2. Consolidacao — o Magistral funde num backlog unico priorizado
3. Execucao     — delegadores distribuem; executores trabalham em paralelo
4. Revisao      — o delegador revisa seus executores; o Magistral revisa os delegadores
5. Integracao   — merge por grupo, suite completa + build a cada integracao
6. Repetir      — ate o backlog critico e alto estar zerado e verificado
```

## Escalonamento

Executores e delegadores escalam ao Magistral em: bloqueios, conflito de
arquivo entre grupos, decisao de arquitetura, risco de seguranca, ou pedido
de mudanca em producao.

## Como dividir trabalho

Use subagentes quando:

- as tarefas forem independentes;
- os arquivos de escrita forem disjuntos;
- houver ganho real de paralelismo;
- a analise puder acontecer em paralelo com implementacao local.

Evite subagentes quando:

- a proxima acao depende imediatamente daquele resultado;
- dois agentes precisariam editar o mesmo arquivo;
- a tarefa for pequena o suficiente para resolver localmente;
- a decisao envolver banco, pagamento ou regra clinica sem alinhamento previo.

## Politica de decisao

Decisoes pequenas:

- o subagente pode sugerir e aplicar no proprio escopo.

Decisoes medias:

- o coordenador decide na integracao.

Decisoes grandes:

- perguntar ao usuario antes de aplicar.

Exemplos de decisao grande:

- mudanca estrutural no banco;
- remocao de funcionalidade;
- alteracao em fluxo de pagamento;
- alteracao de regra clinica;
- refatoracao que muda muitas telas ao mesmo tempo.

## Validacao minima

Para mudanca de codigo:

- `npm run build`
- `npm test` quando aplicavel

Para mudanca de banco:

- gerar SQL versionado;
- validar dados afetados;
- confirmar se a migration ja foi aplicada quando depender do Supabase remoto.

Para mudanca de UI:

- conferir responsividade basica;
- evitar textos quebrados;
- manter consistencia com o admin atual.

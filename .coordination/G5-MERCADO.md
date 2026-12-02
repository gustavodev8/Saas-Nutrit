# G5 — Mercado · Relatório de Diagnóstico

**Data:** 2026-12-01 · **Modo:** somente leitura · **Ciclo:** 1 (Diagnóstico)

## Resumo

A principal alegação de posicionamento do backlog (**MKT-1**: "treino de força + biblioteca
+ PDF é o único diferencial de categoria — 0 de 9 concorrentes oferecem") é **REFUTADA**.
O set de concorrentes auditado antes estava delimitado a plataformas de *nutrição*; o
mercado adjacente de **dupla-formação (personal trainer + nutricionista)** já entrega
exatamente "treino + biblioteca + app + dieta" — a **metade do preço** de Nutrit.

A ameaça mais urgente não é o concorrente de mesmo preço, é o **piso de preço gratuito**
(Nutreasy: grátis, pacientes e prescrições ilimitados).

**MKT-3 (IA) é confirmado e subestimado:** IA já é commodity entregue por todos os
concorrentes de topo, e NutriNutri tem **zero** integração com qualquer provedor.

## Verificação das alegações pré-existentes

| Alegação | Veredito | Porquê |
|---|---|---|
| **MKT-1** — treino é diferencial único | 🔴 **REFUTADA** | PremiumCoach R$47/mês (4.000+ exercícios, 40 métodos, treino+dieta na mesma timeline, app do aluno); Welltrainer R$37/mês (682 exercícios, 623 vídeos 4K, periodização, app + watch, **PDF com CRN**, Pix); Prime Coaching R$59,90; MyFitnessClient (5.600 exercícios, PDF, app); Vedius R$79,90. O set original de 9 (todos nutrition-only) realmente não tinha treino — mas o set estava mal delimitado. |
| **MKT-2** — 7 de 9 têm app nativo | 🟡 **CONFIRMADA no substance** | Portal é SPA web (`src/pages/portal/*`), sem PWA manifest, sem `apple-mobile-web-app`, sem app iOS/Android, sem chat, sem diário alimentar. 7 de 7 dos verificados têm app. A contagem exata "7 de 9" não é auditável (não há lista nomeada no repo). |
| **MKT-3** — IA virou baseline | 🔴 **CONFIRMADA e subestimada** | DietSystem (BodyScan, Diana voz, transcrição, leitura de exames), Flow Nutri, Amplinutri (9 ferramentas), Nutrio (Claude+ChatGPT), Nutreasy (R$0,15/uso). Em NutriNutri: `grep -rniE "openai\|anthropic\|gemini\|mistral\|groq" src supabase` → **0 resultados**. |
| **MKT-4** — DietSystem mesmo preço | 🟡 **CONFIRMADO preço / PARCIAL refutado ameaça** | Preço: R$29,90 → R$49,90 → **R$79,90/mês** a partir do 3º; anual R$697. Mas a ameaça real é "mesmo preço **com mais features**" — e Nutrit não é o único a bater R$79,90. |
| **MKT-5** — dependência de gateway | 🟡 **PARCIALMENTE CONFIRMADA** | Dependência de MP: **confirmada** (único gateway, sem abstração — Asaas/Pagar.me/PagBank/Stripe ausentes). "PIX-only": **refutado** — checkout público já aceita `credit_card` (`WorkspacePublicBookingPage.tsx:257`) e assinatura usa `/preapproval`. Pix = 55,2% das transações no 1ºS/2026 (BC). Concorrência de preço: **confirmada e subestimada** (6 plataformas ≤ R$79,90). |

## Achados novos (não cobertos pelo backlog original)

| ID | Sev | Categoria | Descrição | Evidência |
|---|---|---|---|---|
| MKT-F5 | 🔴 crítico | Preço | **Nutreasy é gratuito com pacientes e prescrições ilimitados**, app do paciente grátis, IA a ~R$0,15/uso | https://www.nutreasy.com.br/ |
| MKT-F6 | 🟠 alto | Preço | **Nutrio R$44,90/mês** — 44% abaixo de Nutrit, com app profissional + paciente, BodyScan, transcrição, WhatsApp | https://nutrio.com.br/ |
| MKT-F7 | 🟠 alto | Preço | **Flow Nutri R$79/mês** (mesmo preço) **com plano gratuito permanente até 5 pacientes, incluindo IA** | https://flownutri.com/ |
| MKT-F14 | 🔴 crítico | Feature gap | **Zero integração de IA.** Sem análise por foto, sem transcrição, sem leitura de exames | grep vazio em `src/` e `supabase/` |
| MKT-F15 | 🟠 alto | Feature gap | **Sem app nativo e sem PWA.** `public/` sem manifest; `index.html` sem meta apple-mobile-web-app | `src/pages/portal/`, `index.html` |
| MKT-F16 | 🟠 alto | Feature gap | **Google Calendar bidirecional ausente** — só export `.ics` manual (`src/lib/icsBooking.ts`); sem `googleapis`/`calendar/v3` | `src/lib/icsBooking.ts` |
| MKT-F17 | 🟠 alto | Feature gap | **Sem WhatsApp Business API real** — só deep-links `wa.me`; DietSystem usa Meta Graph API com CRM e lembretes | grep `graph.whatsapp` vazio |
| MKT-F19 | 🟡 médio | Feature gap | **Biblioteca de treino com 24 exercícios seedados**, sem mídia — vs. 682–5.600 dos concorrentes | `20261129000000_workout_library_candidate.sql:76-100` |
| MKT-F24 | 🟡 médio | Retenção | **Sem dunning/retry/smart-retry** — churn involuntário = 20–40% do churn total; churn mediano SaaS 4,7%/mês | `src/lib/workspaceSubscription.ts` (só `past_due`/`suspended` estáticos) |
| MKT-F25 | 🟡 médio | GTM | **Landing em modo piloto** (`VITE_SAAS_PILOT_MODE`) e **não menciona treino** em nenhum dos 3 blocos de feature | `src/App.tsx:106,177`, `PublicSaaSLandingPage.tsx:120-137` |
| MKT-F26 | 🟡 médio | GTM | Landing lista só 3 features genéricas (Pacientes / Registros / Planos) — nenhum diferencial | `PublicSaaSLandingPage.tsx:124-135` |
| MKT-F28 | 🟡 médio | Adjacente | Mercado fitness-brasil ocupa "app de treino + dieta" a **R$10,90/mês** — Nutrit a R$79,90 está no lado caro | https://welltrainer.com.br/ |

## Recomendações (top 5, priorizadas)

1. **P0 — Recalibrar o posicionamento de treino.** A claim de unicidade é refutável em 5
   minutos por qualquer prospect. Duas saídas: (a) abandonar a claim e competir por
   **prontuário + multi-tenant + lineage/adherence de treino** (`workout_plan_versions`,
   `workout_session_logs`, `workout_exercise_logs` já existem e são difíceis de copiar);
   ou (b) manter o eixo de treino, que só se sustenta **com escala de biblioteca** (24 vs.
   682–5.600) e watch integrations. Recomendação: **(a)**.
2. **P0 — Resolver o piso de preço gratuito antes de escalar aquisição.** Free tier real
   (1 workspace, 3 pacientes) + tier pago; ou plano anual ~R$570 (R$47,50/mês) como os
   concorrentes fazem; ou bundling com a landing do Fillipe David como canal de aquisição.
3. **P1 — IA mínima: transcrição de consulta + leitura de exames, cobrada por uso.**
   Maior delta de valor-perceptível por esforço; já há `epic11_magistral_prescriptions.sql`
   e o `ExamesTab` já tem PDFs. Espelhar Nutreasy (R$0,15/uso + créditos).
4. **P1 — Camada de abstração de gateway + dunning.** MP + Asaas (recorrência nativa,
   dunning, smart retry) — resolve MKT-F24 (20–40% do churn) e a concentração de risco.
   Boleto parcelado para quem não tem cartão.
5. **P1 — Corrigir a landing page e o gating.** O produto real (portal, treino, WhatsApp,
   PIX, multi-tenant) não aparece na home. Antes de gastar em aquisição, a home precisa
   refletir o produto, e o modo piloto precisa de plano de saída.

## Limitações desta auditoria

- Preços: das páginas oficiais dos concorrentes, exceto onde indicado (comparativos de
  blog). Promoções temporárias (Black Friday até 30/11, 3 primeiros meses) — os preços
  de renovação são os comparáveis.
- **Nutrium** e **Simplenutri** sem tabela de preços BRL oficial confirmada; **Avanutri**
  e **DietWin** só via blog → **NÃO CONFIRMADO**, requer contato comercial.
- **Kilo.app** está agora um **domínio estacionado** (redireciona p/ venda) — saiu do
  backlog de concorrentes.
- Todos os comparativos 2026 disponíveis são **blogs de concorrentes** (simplenutri,
  flownutri, byvillo, dietsystem) → **viés de fonte estrutural**. Os preços citados
  foram conferidos nas páginas oficiais.
- Métricas de engajamento/retenção de apps de saúde no Brasil em 2026 **não localizadas**;
  benchmarks de churn são globais → **NÃO CONFIRMADO para o Brasil**.
- Sem dados de uso reais do NutriNutri (nº de workspaces, MRR, churn próprio) — as
  avaliações de risco de retenção são inferências.

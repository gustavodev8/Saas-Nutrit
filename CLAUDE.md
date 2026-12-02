# Fillipe David Nutrição — Guia do Projeto

## Sobre o projeto
Landing page profissional para o Dr. Fillipe David, nutricionista clínico e esportivo de Alagoinhas/BA.
Painel administrativo completo para o nutricionista gerenciar conteúdo, agendamentos e prontuários.

**Relatório completo:** leia `PROJETO_RELATORIO.txt` na raiz para entender toda a arquitetura.

## Stack
- React 18 + TypeScript + Vite
- Tailwind CSS + shadcn/ui (Radix UI)
- Supabase (PostgreSQL + Auth + Storage + Edge Functions)
- React Router v7 (SPA — depende do vercel.json para funcionar no deploy)
- Deploy: Vercel (auto-deploy via push para main)

## Estrutura de páginas
- `/` → `src/pages/Index.tsx` (home)
- `/consultas` → `src/pages/ConsultasPage.tsx`
- `/resultados` → `src/pages/ResultadosPage.tsx`
- `/admin` → painel admin protegido por Supabase Auth aaa

## Regras de codificação
- Todo conteúdo editável do site passa pelo `ContentContext` (`src/contexts/ContentContext.tsx`)
- Para editar conteúdo: use `updateContent()` — nunca edite diretamente o DEFAULT_CONTENT em produção
- Componentes de UI prontos ficam em `src/components/ui/` — não editar manualmente
- Ícones: usar **lucide-react** (já instalado)
- Estilização: **Tailwind CSS** — não usar CSS inline nem arquivos .css separados
- Tipagem: sempre tipar props e retornos; evitar `any` (ver "TypeScript" abaixo)

## TypeScript

**Atenção:** o `tsconfig.app.json` **não** está em modo estrito — `strict: false` e
`noImplicitAny: false`. O `tsconfig.node.json` está em `strict: true`, e o
`tsconfig.json` (raiz) tem `strictNullChecks: false`. A configuração é
intencionalmente inconsistente e mudar isso altera o comportamento de compilação
de todo o repositório — qualquer mudança aqui precisa passar pelo Magistral
(item A-01 do backlog do ciclo 1).

Na prática: **não confie em `strict` para pegar erros.** O `npx tsc` (sem
`--noEmit`) passa mesmo com código que o TypeScript estrito rejeitaria.

## Padrões importantes
- Páginas internas (não-home) usam `<PageLayout>` que já inclui Navbar + Footer + WhatsApp
- A Navbar faz scroll suave para âncoras `#sobre`, `#servicos`, etc. e navega para páginas `/consultas`, `/resultados`
- WhatsApp: número `5575991268688`, links gerados via `whatsappUrl()` do ContentContext
- Sem convênios — somente particular

## Banco de dados (Supabase)
Tabelas: `site_content`, `bookings`, `availability_slots`, `consultation_records`, `payment_logs`
- `site_content`: única linha (id=1), coluna `content` JSONB com todo o conteúdo do site
- `bookings`: status possíveis → `pending | confirmed | completed | no_show | cancelled`

## O que NÃO fazer
- Não commitar o arquivo `.env`
- Não editar arquivos em `src/components/ui/` (são componentes shadcn/ui)
- Não remover o `vercel.json` (SPA routing depende dele)
- Não usar `ShopSection`, `PricingSection` ou `ScheduleSection` — estão obsoletos
  (`ShopSection` e `ScheduleSection` já foram removidos; `PricingSection` ainda
  existe e está reserved para o Grupo 4)
- Não fazer push com `--force` para o main

## Formatação e lint
- **ESLint**: `npm run lint` (`eslint .`). Configuração em `eslint.config.js`
- **Prettier**: `npm run format` (reescreve) e `npm run format:check` (modo check, para CI)
  - Configuração em `.prettierrc.json`; exclusões em `.prettierignore`
  - O repositório **ainda não** está formatado segundo essa config — o `format:check`
    falha hoje. Aplicar `npm run format` gera um diff grande; prefira formatar
    por área, com um commit próprio por área, para não colidir com outros trabalhos.

## Comandos úteis
```bash
npm run dev       # servidor local (localhost:8080)
npm run build     # build de produção (tsc + vite build)
npm run lint      # ESLint
npm test          # suíte unitária (vitest)
npm run test:e2e  # Playwright
npm run format    # Prettier — reescreve os arquivos
```

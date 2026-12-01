# Nutrivida — Landing page e painel clínico

Landing page profissional e sistema de gestão clínica (EHR) para o
**Dr. Fillipe David**, nutricionista clínico e esportivo de Alagoinhas/BA.
O produto evoluiu para um SaaS multi-tenant: cada consultório é um
*workspace* isolado no mesmo banco, com uma base clinical compartilhada.

## Stack

| Camada | Tecnologia |
|---|---|
| Front-end | React 18 + TypeScript + Vite |
| UI | Tailwind CSS + shadcn/ui (Radix UI) + lucide-react |
| Dados | Supabase (PostgreSQL + Auth + Storage + Edge Functions) |
| Roteamento | React Router v7 (SPA — depende do `vercel.json`) |
| Deploy | Vercel (auto-deploy a cada push na `main`) |

## Como rodar

```bash
npm install
cp .env.example .env.local   # preencha as chaves do Supabase
npm run dev                  # http://localhost:8080
```

## Comandos

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção (`tsc` + `vite build`) |
| `npm run lint` | ESLint |
| `npm test` | Suíte unitária (Vitest) |
| `npm run test:e2e` | E2E (Playwright) |
| `npm run format` | Prettier — reescreve os arquivos |
| `npm run format:check` | Prettier em modo check (para CI) |

## Estrutura

```
src/
  pages/          páginas públicas e do painel (admin/, workspace/, platform/)
  components/     componentes reutilizáveis; ui/ são copies do shadcn/ui
  contexts/       estado global — ContentContext é o central do conteúdo editável
  lib/            utilitários, cliente Supabase e regras de negócio
  hooks/          hooks compartilhados
supabase/
  migrations/     SQL versionado (aplicado em produção)
  functions/      Edge Functions
docs/             especificações e rascunhos de produto
```

## Onboarding

- `CLAUDE.md` — regras de codificação, padrões e o que **não** fazer
- `AGENTS.md` — protocolo de colaboração e regra de evolução para SaaS
- `PROJETO_OVERVIEW.md` — visão geral técnica da arquitetura
- `PROJETO_RELATORIO.txt` — relatório completo do projeto
- `.agents/team.md` — modelo de execução em 3 níveis e fronteiras de arquivo
  por grupo

## Regras rápidas

- Todo conteúdo editável passa pelo `ContentContext`; nunca edite o
  `DEFAULT_CONTENT` em produção.
- Não edite `src/components/ui/` (copies upstream do shadcn/ui).
- Não commite `.env`. Não remova o `vercel.json` (o roteamento SPA depende dele).
- O `tsconfig.app.json` **não** está em modo estrito — não confie em `strict`
  para pegar erros. Ver `CLAUDE.md`.

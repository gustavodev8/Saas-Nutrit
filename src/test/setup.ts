import "@testing-library/jest-dom";
import { configure } from "@testing-library/react";
import { vi } from "vitest";

// `findBy*`/`waitFor` do Testing Library esperam no maximo 1 s pelo padrao.
// A pagina de prontuario carrega as abas sob demanda (PERF-8), entao abrir
// uma aba e esperar pelo conteudo dela passa a depender do carregamento do
// chunk — o que pode passar de 1 s na primeira transformacao do modulo.
// Sem esta folga, o teste falha por tempo, nao por comportamento.
configure({ asyncUtilTimeout: 10_000 });

// A suite de testes nao pode depender de um `.env` local: em CI nao existe
// arquivo de ambiente, e `src/lib/supabase.ts` / `src/lib/workspaceSupabase.ts`
// lancam no import quando `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY`
// faltam. Os testes nunca falam com o Supabase de verdade (mockam o cliente),
// entao basta um placeholder valido para o modulo ser importado.
//
// `vi.stubEnv` escreve em `process.env` e em `import.meta.env`.
vi.stubEnv("VITE_SUPABASE_URL", "https://placeholder.supabase.co");
vi.stubEnv("VITE_SUPABASE_ANON_KEY", "placeholder-anon-key-test");

Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => {},
  }),
});

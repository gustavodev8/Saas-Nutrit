import "@testing-library/jest-dom";
import { vi } from "vitest";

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

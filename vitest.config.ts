import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react-swc";
import path from "path";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/test/setup.ts"],
    include: ["src/**/*.{test,spec}.{ts,tsx}"],
    // Alguns testes exercitam renderizacao pesada (geracao real de PDF) e
    // estouram o padrao de 5s quando a suite roda em paralelo nesta maquina.
    // 60s da folga sem alterar o comportamento dos testes. O CI roda com
    // menos nucleos que a maquina local, entao a folga precisa ser maior que
    // a local — 30s ja falhou com 3 typechecks competing pelos mesmos nucleos.
    testTimeout: 60_000,
    hookTimeout: 60_000,
    expect: {
      // `vi.waitFor` usa `expect.poll.timeout`, cujo default e 1s —
      // independente do `testTimeout` acima. Sem isto, a geracao real de PDF
      // estoura o waitFor quando a suite roda em paralelo e o teste falha
      // com "expected spy to be called 1 times, but got 0 times", embora o
      // comportamento do app esteja correto.
      poll: { timeout: 30_000, interval: 50 },
    },
    coverage: {
      provider: "v8",
      reporter: ["text", "json-summary"],
      reportsDirectory: "./coverage",
      include: ["src/**/*.{ts,tsx}"],
      exclude: [
        "src/**/*.{test,spec}.{ts,tsx}",
        "src/test/**",
        "src/vite-env.d.ts",
        "src/main.tsx",
      ],
      thresholds: {
        lines: 20,
        statements: 20,
        functions: 35,
        branches: 60,
      },
    },
  },
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
});

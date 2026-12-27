import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { createBuildInfoPlugin } from "./vite.buildInfo";
import { createSaaSHtmlPlugin } from "./vite.saasHtml";

export default defineConfig(({ command, mode }) => ({
  define: {
    __BUILD_TIME__: JSON.stringify(new Date().toISOString()),
  },
  // Caminho relativo ao projeto: "/tmp/vite-cache" e um path Unix e nao
  // existe em Windows (a build local falhava ao criar o cache dir).
  cacheDir: "node_modules/.vite",
  server: {
    host: "127.0.0.1",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [
    react(),
    createSaaSHtmlPlugin({ mode, envDir: __dirname }),
    ...(command === "build"
      ? [createBuildInfoPlugin({ mode, envDir: __dirname })]
      : []),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    dedupe: ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime"],
  },
  build: {
    rollupOptions: {
      // `html2canvas` (201 kB) e uma optionalDependency do jspdf. Nao ha
      // nenhum import direto dele no codigo do projeto e nenhuma chamada ao
      // metodo `.html()` do jspdf, entao ele era empacotado num chunk morto
      // (201,42 kB / 48,03 kB gzip). Externalizado, so seria carregado se
      // algum gerador de PDF usasse `.html()` — o que nao ocorre.
      external: ["html2canvas"],
      output: {
        manualChunks: {
          "react-vendor": ["react", "react-dom", "react-router-dom"],
          "ui-vendor": ["@radix-ui/react-accordion", "@radix-ui/react-dialog", "@radix-ui/react-select", "@radix-ui/react-switch", "@radix-ui/react-tabs", "@radix-ui/react-tooltip"],
          "supabase": ["@supabase/supabase-js"],
        },
      },
    },
  },
}));

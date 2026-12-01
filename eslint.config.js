import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import tseslint from "typescript-eslint";

export default tseslint.config(
  { ignores: ["dist"] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    plugins: {
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      "react-refresh/only-export-components": ["warn", { allowConstantExport: true }],
      "@typescript-eslint/no-unused-vars": "off",
      // `catch {}` vazio e um engolimento deliberado de falha em modo
      // best-effort (acesso a localStorage/sessionStorage em modo privado,
      // notificacao fire-and-forget). O proprio ESLint prove `allowEmptyCatch`
      // para esse caso; sem a opcao, todo bloco vazio era reportado.
      "no-empty": ["error", { allowEmptyCatch: true }],
    },
  },
  {
    // Testes usam ranges de expressao regular com caracteres de controle
    // (ex.: `[^\x00-\x7F]` para validar remocao de acentos). O uso e
    // intencional e nao representa entrada nao confiavel.
    files: ["**/*.test.ts", "**/*.test.tsx", "**/__tests__/**/*.{ts,tsx}"],
    rules: {
      "no-control-regex": "off",
    },
  },
  {
    // `src/components/ui/` sao componentes shadcn/ui gerados. Esse aviso
    // nao se aplica a eles: sao copias upstream que nao devem ser editadas.
    files: ["src/components/ui/**/*.{ts,tsx}"],
    rules: {
      "react-refresh/only-export-components": "off",
    },
  },
);

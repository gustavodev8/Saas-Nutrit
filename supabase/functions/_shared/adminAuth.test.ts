import assert from "node:assert/strict";
import { test } from "node:test";

// SEC-C-04: `VITE_ADMIN_EMAIL` nao pode conceder admin.
//
// O prefixo `VITE_` faz o Vite embutir o valor no bundle do CLIENTE —
// ele e publico por design. Usar essa variavel como fonte de
// autorizacao criava um caminho paralelo a `public.admin_emails`
// (a fonte de verdade auditavel) e nao deixava trilha de auditoria.
//
// Este teste fixa o comportamento por Leitura do fonte: e um teste de
// contrato, nao um teste de runtime Deno (o modulo usa `Deno.env`).

const source = await import("node:fs/promises").then((fs) =>
  fs.readFile(
    new URL("./adminAuth.ts", import.meta.url),
    "utf8",
  ),
);

test("adminAuth nao usa VITE_ADMIN_EMAIL como fonte de autorizacao", () => {
  assert.doesNotMatch(
    source,
    /Deno\.env\.get\(\s*["']VITE_ADMIN_EMAIL["']\s*\)/,
    "VITE_ADMIN_EMAIL e client-visible (embutido no bundle pelo Vite) — " +
      "nao pode ser fonte de autorizacao administrativa",
  );
});

test("adminAuth consulta a allowlist do banco (admin_emails)", () => {
  assert.match(
    source,
    /isDatabaseAdmin\(supabaseUrl,\s*serviceKey,\s*userEmail\)/,
    "o fallback para o banco (admin_emails) precisa continuar sendo " +
      "consultado antes de negar acesso",
  );
  assert.match(
    source,
    /admin_emails/,
    "a allowlist do banco precisa estar referenciada no modulo",
  );
});

test("adminAuth ainda aceita ADMIN_EMAILS/ADMIN_EMAIL como secrets de servidor", () => {
  assert.match(
    source,
    /Deno\.env\.get\(\s*["']ADMIN_EMAILS["']\s*\)/,
    "ADMIN_EMAILS (secret de Edge Function) continua sendo aceito",
  );
  assert.match(
    source,
    /Deno\.env\.get\(\s*["']ADMIN_EMAIL["']\s*\)/,
    "ADMIN_EMAIL (secret de Edge Function) continua sendo aceito",
  );
});

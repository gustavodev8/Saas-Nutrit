import assert from "node:assert/strict";
import { test } from "node:test";
import { readFile } from "node:fs/promises";

// SEC-C-03 / SEC-A-09: nenhuma Edge Function de mutacao autenticada
// pode responder com `Access-Control-Allow-Origin: *`.
//
// O wildcard CORS num endpoint que exige `Authorization: Bearer` nao
// permite forjar a chamada (o navegador nao anexa o header do app
// numa request cross-origin), mas faz o endpoint ser *chamavel* por
// qualquer origem e deixa a resposta legivel por qualquer site. Num
// endpoint que cancela assinatura ou envia e-mail clinico, isso e
// superficie de ataque desnecessaria.
//
// Este teste e de CONTRATO sobre o fonte: le o arquivo da Edge Function
// e falha se o wildcard reaparecer ou se o origin nao for derivado de
// uma variavel de ambiente.

const MUTATING_FUNCTIONS = [
  "cancel-workspace-subscription",
  "create-workspace-subscription",
  "send-workspace-material",
  "send-workspace-email",
] as const;

const SITE_URL_VARS = ["SAAS_SITE_URL", "SITE_URL"];

async function readFunctionSource(name: string) {
  const url = new URL(`../${name}/index.ts`, import.meta.url);
  return readFile(url, "utf8");
}

for (const fn of MUTATING_FUNCTIONS) {
  test(`${fn}: nao usa wildcard CORS`, async () => {
    const source = await readFunctionSource(fn);

    assert.doesNotMatch(
      source,
      /"Access-Control-Allow-Origin":\s*"\*"/,
      `${fn} nao pode declarar Access-Control-Allow-Origin: "*" — ` +
        `restrinja a origem a uma variavel de ambiente`,
    );
  });

  test(`${fn}: deriva a origem de uma variavel de ambiente`, async () => {
    const source = await readFunctionSource(fn);

    const usesEnvOrigin = SITE_URL_VARS.some((v) =>
      source.includes(`Deno.env.get("${v}")`),
    );
    assert.ok(
      usesEnvOrigin,
      `${fn} precisa derivar a origem de ${SITE_URL_VARS.join(" ou ")}`,
    );
  });

  test(`${fn}: rejeita origem nao autorizada`, async () => {
    const source = await readFunctionSource(fn);

    assert.match(
      source,
      /assertAllowedOrigin|Origem n[aã]o autorizada/,
      `${fn} precisa rejeitar requisicoes de origem nao autorizada ` +
        `(assertAllowedOrigin ou equivalente local)`,
    );
  });
}

test("send-workspace-material permanece autossuficiente (sem import de _shared)", async () => {
  const source = await readFunctionSource("send-workspace-material");

  assert.doesNotMatch(
    source,
    /from\s+["']\.\.\/_shared\//,
    "send-workspace-material e autossuficiente de proposito — " +
      "importar de _shared quebra o deploy pelo dashboard do Supabase",
  );
});

test("cancel-workspace-subscription e create-workspace-subscription tem rate limit", async () => {
  for (const fn of ["cancel-workspace-subscription", "create-workspace-subscription"]) {
    const source = await readFunctionSource(fn);

    assert.match(
      source,
      /enforceRateLimit/,
      `${fn} e um endpoint autenticado de mutacao e precisa de rate limit`,
    );
  }
});

test("send-workspace-email nao usa VITE_ADMIN_EMAIL como autorizacao", async () => {
  const source = await readFunctionSource("send-workspace-email");

  assert.doesNotMatch(
    source,
    /Deno\.env\.get\(\s*["']VITE_ADMIN_EMAIL["']\s*\)/,
    "VITE_ADMIN_EMAIL e client-visible — nao pode autorizar no servidor",
  );
});

test("send-workspace-email nao tem e-mail pessoal hardcoded", async () => {
  const source = await readFunctionSource("send-workspace-email");

  assert.doesNotMatch(
    source,
    /[\w.+-]+@gmail\.com/i,
    "nenhum e-mail pessoal deve estar hardcoded no codigo de producao — " +
      "use ADMIN_EMAILS / ADMIN_EMAIL / RESEND_FROM_EMAIL",
  );
});

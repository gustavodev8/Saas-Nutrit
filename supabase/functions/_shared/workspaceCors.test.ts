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
// Alem disso, o bundle e servido em DOIS hosts Vercel (site legado
// `SITE_URL` e piloto SaaS `SAAS_SITE_URL`) e o `SaaSPilotRouteGate`
// filtra ROTAS, nao HOSTS — `/admin*` e `/workspace/*` respondem nos dois
// hosts. Logo as DUAS origens sao de primeira parte: uma funcao que
// fixasse uma unica origem quebraria metade do painel.
//
// Este teste e de CONTRATO sobre o fonte: le o arquivo da Edge Function
// e falha se o wildcard reaparecer, se a origem nao for derivada de
// variavel de ambiente, ou se faltar uma das duas origens.

/**
 * Funcao -> arquivo que contem a logica de CORS.
 *
 * As funcoes de workspace implementam o CORS em um `*Handler.ts` (o
 * `index.ts` e apenas o wrapper `serve(...)`).
 */
const CORS_SOURCES: Record<string, string> = {
  "broadcast-audience-preview": "index.ts",
  "cancel-workspace-subscription": "index.ts",
  "check-cpf-eligible": "index.ts",
  "check-payment-status": "index.ts",
  "complete-booking": "index.ts",
  "create-pix-payment": "index.ts",
  "create-preference": "index.ts",
  "create-workspace-booking-payment": "index.ts",
  "create-workspace-subscription": "index.ts",
  "patient-portal-credentials": "index.ts",
  "process-consultation-payment": "index.ts",
  "reschedule-booking": "index.ts",
  "send-broadcast": "index.ts",
  "send-material": "index.ts",
  "send-workspace-email": "index.ts",
  "send-workspace-material": "index.ts",
  "workspace-access-request": "workspaceAccessRequestHandler.ts",
  "workspace-access-request-admin": "accessRequestAdminHandler.ts",
  "workspace-invitation": "workspaceInvitationHandler.ts",
  "workspace-invitation-signup": "workspaceInvitationSignupHandler.ts",
};

const SHARED_HELPER_PATH = new URL("./publicEndpoint.ts", import.meta.url);

async function readFunctionSource(functionName: string) {
  const file = CORS_SOURCES[functionName];
  return readFile(new URL(`../${functionName}/${file}`, import.meta.url), "utf8");
}

/**
 * Superficie de CORS efetiva de uma funcao.
 *
 * Se a funcao implementa o CORS localmente, a superficie e o proprio
 * arquivo. Se ela delega ao helper compartilhado, a superficie inclui o
 * helper — porque e la que a origem e derivada das variaveis de ambiente.
 */
async function readCorsSurface(functionName: string) {
  const source = await readFunctionSource(functionName);
  const definesOwnCors = /function buildCorsHeaders\s*\(/.test(source);
  if (definesOwnCors) return source;
  if (source.includes('from "../_shared/publicEndpoint.ts"')) {
    const shared = await readFile(SHARED_HELPER_PATH, "utf8");
    return `${source}\n${shared}`;
  }
  return source;
}

for (const fn of Object.keys(CORS_SOURCES)) {
  test(`${fn}: nao usa wildcard CORS`, async () => {
    const source = await readFunctionSource(fn);

    assert.doesNotMatch(
      source,
      /"Access-Control-Allow-Origin":\s*"\*"/,
      `${fn} nao pode declarar Access-Control-Allow-Origin: "*" — ` +
        `restrinja a origem a uma variavel de ambiente`,
    );
  });

  test(`${fn}: deriva a origem das DUAS variaveis de ambiente`, async () => {
    const surface = await readCorsSurface(fn);

    assert.match(
      surface,
      /\bSAAS_SITE_URL\b/,
      `${fn} precisa derivar a origem de SAAS_SITE_URL`,
    );
    assert.match(
      surface,
      /\bSITE_URL\b/,
      `${fn} precisa derivar a origem de SITE_URL — o bundle responde nos ` +
        `dois hosts (legado e piloto) e o gate filtra ROTAS, nao HOSTS`,
    );
  });

  test(`${fn}: rejeita origem nao autorizada`, async () => {
    const source = await readFunctionSource(fn);

    assert.match(
      source,
      /assertAllowedOrigin\s*\(/,
      `${fn} precisa rejeitar requisicoes de origem nao autorizada`,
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

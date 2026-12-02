/**
 * SEC-C-03 — CORS multi-origem.
 *
 * O bundle e servido em DOIS hosts Vercel: o site legado (`SITE_URL`) e o
 * piloto SaaS (`SAAS_SITE_URL`). O `SaaSPilotRouteGate` filtra ROTAS, nao
 * HOSTS — `/admin*` e `/workspace/*` respondem nos dois hosts. Portanto as
 * DUAS origens sao de primeira parte para TODAS as Edge Functions, e uma
 * funcao que fixasse uma unica origem quebraria metade do painel.
 *
 * `Access-Control-Allow-Origin` nao aceita lista: precisa ecoar o `Origin`
 * da requisicao. `Vary: Origin` e obrigatorio para que caches/CDNs nao
 * entreguem a resposta de uma origem para outra.
 *
 * Requisicoes server-to-server (webhook do Mercado Pago, chamadas
 * edge->edge com service_role) NAO trazem `Origin` — elas sao permitidas e
 * recebem o primeiro origin configurado, que e irrelevante para elas.
 */

/**
 * Variaveis de ambiente que definem as origens de primeira parte.
 *
 * `SAAS_SITE_URL` vem primeiro: e o endereco oficial da plataforma e, por
 * isso, o `Access-Control-Allow-Origin` de fallback (usado quando a
 * requisicao vem de origem nao autorizada) e sempre ele.
 */
export const ORIGIN_ENV_VARS = ["SAAS_SITE_URL", "SITE_URL"] as const;

/**
 * Le uma variavel de ambiente sem quebrar fora do runtime Deno.
 *
 * Os testes de contrato rodam em Node (`node:test`), onde `Deno` nao
 * existe — um acesso direto a `Deno.env.get` lancaria `ReferenceError` e
 * derrubaria a suite inteira.
 */
function readEnv(name: string): string | undefined {
  const deno = (
    globalThis as {
      Deno?: { env?: { get?: (key: string) => string | undefined } };
    }
  ).Deno;
  const get = deno?.env?.get;
  if (typeof get !== "function") return undefined;
  return get.call(deno?.env, name);
}

/**
 * Converte um valor em ORIGEM (esquema + host + porta), sem caminho.
 *
 * `new URL(...).origin` normaliza o host para minusculo e remove a porta
 * padrao — e a mesma forma que o browser envia no header `Origin`.
 * Retorna null quando o valor nao e uma URL http(s) valida.
 */
export function toOrigin(value: string): string | null {
  try {
    const url = new URL(value.trim());
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    return url.origin.toLowerCase();
  } catch {
    return null;
  }
}

/**
 * Lista de origens de primeira parte lida de um acessor de ambiente.
 *
 * Aceita um acessor injetado porque os handlers de workspace recebem `env`
 * por injecao de dependencia (para poderem ser testados em Node, onde
 * `Deno.env` nao existe).
 */
export function resolveAllowedOrigins(
  env: (name: string) => string | undefined = readEnv,
): string[] {
  const origins: string[] = [];

  for (const name of ORIGIN_ENV_VARS) {
    const origin = toOrigin(env(name) ?? "");
    if (origin && !origins.includes(origin)) origins.push(origin);
  }

  return origins;
}

/**
 * Lista de origens de primeira parte (SAAS_SITE_URL + SITE_URL), acrescida
 * das origens extras informadas pelo chamador. Duplicatas sao removidas;
 * valores invalidos ou sem esquema sao ignorados.
 */
export function allowedOrigins(extraOrigins: string[] = []): string[] {
  const origins = resolveAllowedOrigins();

  for (const raw of extraOrigins) {
    const origin = toOrigin(raw);
    if (origin && !origins.includes(origin)) origins.push(origin);
  }

  return origins;
}

/**
 * Headers CORS para uma requisicao especifica.
 *
 * `Access-Control-Allow-Origin` ecoa o `Origin` da requisicao quando ele e
 * de primeira parte; caso contrario devolve a primeira origem configurada
 * (que NAO casa com o `Origin` pedido, bloqueando a leitura no browser).
 */
export function buildCorsHeaders(
  req: Request,
  allowedMethods = "POST, OPTIONS",
  extraAllowedOrigins: string[] = [],
) {
  const allowed = allowedOrigins(extraAllowedOrigins);
  const requestOrigin = req.headers.get("origin")?.trim();
  const requestOriginKey = requestOrigin ? toOrigin(requestOrigin) : null;
  const allowOrigin =
    requestOriginKey && allowed.includes(requestOriginKey) ? requestOrigin : (allowed[0] ?? "");

  const headers: Record<string, string> = {
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": allowedMethods,
    Vary: "Origin",
  };

  if (allowOrigin) {
    headers["Access-Control-Allow-Origin"] = allowOrigin;
  }

  return headers;
}

export function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  corsHeaders: Record<string, string>,
) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

export function handlePublicOptions(req: Request, corsHeaders: Record<string, string>) {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  return null;
}

export function assertMethod(
  req: Request,
  allowedMethod: string,
  corsHeaders: Record<string, string>,
) {
  if (req.method !== allowedMethod) {
    return jsonResponse({ error: "Metodo nao permitido." }, 405, corsHeaders);
  }

  return null;
}

/**
 * Rejeita requisicoes de origem nao autorizada.
 *
 * - `Origin` presente e fora da allowlist -> 403.
 * - `Referer` presente e fora da allowlist -> 403.
 * - Sem `Origin` e sem `Referer` -> permitido (server-to-server).
 */
export function assertAllowedOrigin(
  req: Request,
  corsHeaders: Record<string, string>,
  extraAllowedOrigins: string[] = [],
) {
  const allowed = allowedOrigins(extraAllowedOrigins);
  if (allowed.length === 0) return null;

  const origin = req.headers.get("origin")?.trim();
  const referer = req.headers.get("referer")?.trim();

  if (origin) {
    const originKey = toOrigin(origin);
    if (!originKey || !allowed.includes(originKey)) {
      return jsonResponse({ error: "Origem nao autorizada." }, 403, corsHeaders);
    }
  }

  if (referer) {
    const refererKey = toOrigin(referer);
    if (!refererKey || !allowed.includes(refererKey)) {
      return jsonResponse({ error: "Origem nao autorizada." }, 403, corsHeaders);
    }
  }

  return null;
}

export function getClientIp(req: Request) {
  const forwardedFor = req.headers.get("x-forwarded-for");
  if (forwardedFor) return forwardedFor.split(",")[0].trim();

  return req.headers.get("cf-connecting-ip") ?? req.headers.get("x-real-ip") ?? "unknown";
}

export async function sha256Hex(value: string) {
  const payload = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", payload);
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

async function hmacSha256Hex(key: string, value: string) {
  const cryptoKey = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(key),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", cryptoKey, new TextEncoder().encode(value));
  return Array.from(new Uint8Array(signature))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

export async function getClientFingerprint(req: Request, extraKey = "") {
  const ip = getClientIp(req);
  const userAgent = req.headers.get("user-agent") ?? "unknown";
  const acceptLanguage = req.headers.get("accept-language") ?? "unknown";
  return sha256Hex(`${ip}|${userAgent}|${acceptLanguage}|${extraKey}`);
}

export async function delay(ms: number) {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

interface RateLimitInput {
  req: Request;
  corsHeaders: Record<string, string>;
  endpoint: string;
  limit: number;
  windowSeconds: number;
  extraKey?: string;
  identityKey?: string;
}

export async function getRateLimitIdentityHash(endpoint: string, identityKey: string) {
  const hmacSecret = readEnv("SAAS_RATE_LIMIT_HMAC_SECRET")?.trim();
  if (!hmacSecret) throw new Error("SAAS_RATE_LIMIT_HMAC_SECRET is required");

  return hmacSha256Hex(hmacSecret, `${endpoint}|${identityKey.trim().toLowerCase()}`);
}

export async function enforceRateLimit({
  req,
  corsHeaders,
  endpoint,
  limit,
  windowSeconds,
  extraKey = "",
  identityKey,
}: RateLimitInput) {
  const unavailableResponse = () =>
    jsonResponse({ error: "Servico temporariamente indisponivel." }, 503, corsHeaders);

  const supabaseUrl = readEnv("SUPABASE_URL")?.trim();
  const serviceKey = readEnv("SUPABASE_SERVICE_ROLE_KEY")?.trim();

  if (!supabaseUrl || !serviceKey) return unavailableResponse();

  try {
    const bucketStart = new Date(
      Math.floor(Date.now() / (windowSeconds * 1000)) * windowSeconds * 1000,
    ).toISOString();

    const fingerprintHash = identityKey
      ? await getRateLimitIdentityHash(endpoint, identityKey)
      : await getClientFingerprint(req, `${endpoint}|${extraKey}`);
    const commonHeaders = {
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      "Content-Type": "application/json",
    };

    const rateLimitRes = await fetch(`${supabaseUrl}/rest/v1/rpc/consume_public_rate_limit`, {
      method: "POST",
      headers: commonHeaders,
      body: JSON.stringify({
        p_endpoint: endpoint,
        p_fingerprint_hash: fingerprintHash,
        p_bucket_start: bucketStart,
        p_hit_limit: limit,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!rateLimitRes.ok) return unavailableResponse();

    let allowed: unknown;
    try {
      allowed = await rateLimitRes.json();
    } catch {
      return unavailableResponse();
    }

    if (allowed === false) {
      return jsonResponse(
        { error: "Muitas tentativas. Aguarde e tente novamente." },
        429,
        corsHeaders,
      );
    }
    if (allowed !== true) return unavailableResponse();
  } catch {
    return unavailableResponse();
  }

  return null;
}

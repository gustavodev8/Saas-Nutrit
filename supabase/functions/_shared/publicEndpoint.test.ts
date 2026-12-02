import { strict as assert } from "node:assert";
import { test } from "node:test";
import {
  allowedOrigins,
  assertAllowedOrigin,
  buildCorsHeaders,
  enforceRateLimit,
  getRateLimitIdentityHash,
  resolveAllowedOrigins,
  toOrigin,
} from "./publicEndpoint.ts";

async function withRateLimitRuntime(
  hmacSecret: string | undefined,
  run: () => Promise<void>,
): Promise<void> {
  const originalDeno = Object.getOwnPropertyDescriptor(globalThis, "Deno");
  Object.defineProperty(globalThis, "Deno", {
    configurable: true,
    value: {
      env: {
        get: (key: string) =>
          (
            ({
              SUPABASE_URL: "https://supabase.test",
              SUPABASE_SERVICE_ROLE_KEY: "test-service-role-key",
              SAAS_RATE_LIMIT_HMAC_SECRET: hmacSecret,
            }) as Record<string, string>
          )[key],
      },
    },
  });

  try {
    await run();
  } finally {
    if (originalDeno) Object.defineProperty(globalThis, "Deno", originalDeno);
    else Reflect.deleteProperty(globalThis, "Deno");
  }
}

test("identity fingerprints normalize input, stay 64-hex, and depend on the dedicated HMAC secret", async () => {
  await withRateLimitRuntime("hmac-secret-a", async () => {
    const normalized = await getRateLimitIdentityHash(
      "workspace-invitation-admin",
      " ADMIN@example.com ",
    );
    const equivalent = await getRateLimitIdentityHash(
      "workspace-invitation-admin",
      "admin@example.com",
    );
    assert.match(normalized, /^[a-f0-9]{64}$/);
    assert.equal(normalized, equivalent);
  });

  let firstKeyHash = "";
  let secondKeyHash = "";
  await withRateLimitRuntime("hmac-secret-a", async () => {
    firstKeyHash = await getRateLimitIdentityHash(
      "workspace-invitation-admin",
      "admin@example.com",
    );
  });
  await withRateLimitRuntime("hmac-secret-b", async () => {
    secondKeyHash = await getRateLimitIdentityHash(
      "workspace-invitation-admin",
      "admin@example.com",
    );
  });
  assert.notEqual(firstKeyHash, secondKeyHash);
});

test("identity fingerprints fail closed when the dedicated HMAC secret is missing or blank", async () => {
  for (const hmacSecret of [undefined, "   "]) {
    await withRateLimitRuntime(hmacSecret, async () => {
      await assert.rejects(
        getRateLimitIdentityHash("workspace-invitation-admin", "admin@example.com"),
        /SAAS_RATE_LIMIT_HMAC_SECRET is required/,
      );

      const response = await enforceRateLimit({
        req: new Request("https://function.test"),
        corsHeaders: {},
        endpoint: "workspace-invitation-admin",
        limit: 20,
        windowSeconds: 3600,
        identityKey: "admin@example.com",
      });
      assert.equal(response?.status, 503);
    });
  }
});

test("origin helpers derive a dual-origin allowlist and echo the request origin", async () => {
  const originalDeno = Object.getOwnPropertyDescriptor(globalThis, "Deno");
  const env = {
    SAAS_SITE_URL: "https://saas.example.test",
    SITE_URL: "https://legacy.example.test",
  };
  Object.defineProperty(globalThis, "Deno", {
    configurable: true,
    value: { env: { get: (key: string) => env[key as keyof typeof env] } },
  });

  try {
    // SEC-C-03: o bundle responde nos DOIS hosts Vercel (legado e piloto), logo
    // as DUAS origens sao de primeira parte. `SAAS_SITE_URL` vem primeiro: e ele
    // que vira o `Access-Control-Allow-Origin` de fallback.
    assert.deepEqual(allowedOrigins(), [
      "https://saas.example.test",
      "https://legacy.example.test",
    ]);

    // A mesma resolucao via acessor injetado — e o que os handlers de workspace
    // usam (eles recebem `env` por injecao de dependencia).
    assert.deepEqual(
      resolveAllowedOrigins((name) => env[name as keyof typeof env]),
      ["https://saas.example.test", "https://legacy.example.test"],
    );

    const request = (origin?: string, referer?: string) =>
      new Request("https://function.test", {
        headers: {
          ...(origin ? { origin } : {}),
          ...(referer ? { referer } : {}),
        },
      });

    // Origem autorizada: o header ECOA o `Origin` da requisicao.
    const saasHeaders = buildCorsHeaders(request("https://saas.example.test"));
    assert.equal(saasHeaders["Access-Control-Allow-Origin"], "https://saas.example.test");
    assert.equal(saasHeaders["Vary"], "Origin");

    const legacyHeaders = buildCorsHeaders(request("https://legacy.example.test"));
    assert.equal(legacyHeaders["Access-Control-Allow-Origin"], "https://legacy.example.test");

    // Origem desconhecida: cai no fallback, que NAO casa com o `Origin` pedido.
    const foreignHeaders = buildCorsHeaders(request("https://attacker.example"));
    assert.equal(foreignHeaders["Access-Control-Allow-Origin"], "https://saas.example.test");
    assert.notEqual(foreignHeaders["Access-Control-Allow-Origin"], "https://attacker.example");

    assert.equal(assertAllowedOrigin(request("https://saas.example.test"), saasHeaders), null);
    assert.equal(assertAllowedOrigin(request("https://legacy.example.test"), legacyHeaders), null);
    assert.equal(
      assertAllowedOrigin(request("https://attacker.example"), foreignHeaders)?.status,
      403,
    );

    // `Referer` de origem nao autorizada tambem e bloqueado.
    assert.equal(
      assertAllowedOrigin(request(undefined, "https://attacker.example/x"), foreignHeaders)?.status,
      403,
    );

    // Server-to-server (webhook do Mercado Pago, chamadas edge->edge) nao traz
    // `Origin` nem `Referer` e precisa continuar permitido.
    assert.equal(assertAllowedOrigin(new Request("https://function.test"), foreignHeaders), null);
  } finally {
    if (originalDeno) Object.defineProperty(globalThis, "Deno", originalDeno);
    else Reflect.deleteProperty(globalThis, "Deno");
  }
});

test("origin helpers accept extra origins and reject lookalike hosts", async () => {
  const originalDeno = Object.getOwnPropertyDescriptor(globalThis, "Deno");
  Object.defineProperty(globalThis, "Deno", {
    configurable: true,
    value: {
      env: {
        get: (key: string) => (key === "SAAS_SITE_URL" ? "https://saas.example.test" : undefined),
      },
    },
  });

  try {
    const extra = ["https://extra.example.test"];
    const request = (origin: string) =>
      new Request("https://function.test", { headers: { origin } });

    const headers = buildCorsHeaders(request("https://extra.example.test"), "POST, OPTIONS", extra);
    assert.equal(headers["Access-Control-Allow-Origin"], "https://extra.example.test");
    assert.equal(assertAllowedOrigin(request("https://extra.example.test"), headers, extra), null);

    // Host que apenas COMECA com uma origem autorizada nao pode passar.
    const lookalike = "https://saas.example.test.attacker.example";
    assert.equal(assertAllowedOrigin(request(lookalike), headers, extra)?.status, 403);
    assert.equal(
      assertAllowedOrigin(request("https://saas.example.test.evil"), headers, extra)?.status,
      403,
    );

    // `Origin: null` (origem opaca) nao e uma origem autorizada.
    assert.equal(assertAllowedOrigin(request("null"), headers, extra)?.status, 403);
  } finally {
    if (originalDeno) Object.defineProperty(globalThis, "Deno", originalDeno);
    else Reflect.deleteProperty(globalThis, "Deno");
  }
});

test("toOrigin normalizes to scheme, host and port", async () => {
  assert.equal(toOrigin("https://Saas.Example.Test/"), "https://saas.example.test");
  assert.equal(toOrigin("https://saas.example.test:443"), "https://saas.example.test");
  assert.equal(toOrigin("http://localhost:8080"), "http://localhost:8080");
  assert.equal(toOrigin("not-a-url"), null);
  assert.equal(toOrigin("javascript:alert(1)"), null);
  assert.equal(toOrigin(""), null);
});

test("rate-limit RPC timeout is 10 seconds and fails closed", async () => {
  const originalTimeout = Object.getOwnPropertyDescriptor(AbortSignal, "timeout");
  let configuredTimeout: number | undefined;
  Object.defineProperty(AbortSignal, "timeout", {
    configurable: true,
    writable: true,
    value: (milliseconds: number) => {
      configuredTimeout = milliseconds;
      const controller = new AbortController();
      controller.abort(new DOMException("The operation was aborted.", "AbortError"));
      return controller.signal;
    },
  });

  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (_input, init) => {
    assert.equal(configuredTimeout, 10_000);
    assert.equal(init?.signal?.aborted, true);
    throw new DOMException("The operation was aborted.", "AbortError");
  };

  try {
    await withRateLimitRuntime("hmac-secret-a", async () => {
      const response = await enforceRateLimit({
        req: new Request("https://function.test"),
        corsHeaders: {},
        endpoint: "workspace-invitation-admin",
        limit: 20,
        windowSeconds: 3600,
        identityKey: "admin@example.com",
      });
      assert.equal(response?.status, 503);
    });
  } finally {
    globalThis.fetch = originalFetch;
    if (originalTimeout) Object.defineProperty(AbortSignal, "timeout", originalTimeout);
    else Reflect.deleteProperty(AbortSignal, "timeout");
  }
});

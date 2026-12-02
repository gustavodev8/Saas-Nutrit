import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import {
  assertAllowedOrigin,
  assertMethod,
  buildCorsHeaders,
  delay,
  enforceRateLimit,
  handlePublicOptions,
  jsonResponse,
} from "../_shared/publicEndpoint.ts";


function normalizeEmail(value: unknown) {
  if (typeof value !== "string") return "";
  return value.trim().toLowerCase();
}

serve(async (req) => {
  const corsHeaders = buildCorsHeaders(req);
  const optionsResponse = handlePublicOptions(req, corsHeaders);
  if (optionsResponse) return optionsResponse;

  const methodError = assertMethod(req, "POST", corsHeaders);
  if (methodError) return methodError;

  const originError = assertAllowedOrigin(req, corsHeaders);
  if (originError) return originError;

  const startTime = Date.now();

  try {
    const { email } = await req.json() as { cpf?: string; email?: string };
    const normalizedEmail = normalizeEmail(email);

    // Rate limit kept as defense-in-depth.
    const rateLimitError = await enforceRateLimit({
      req,
      corsHeaders,
      endpoint: "check-cpf-eligible",
      limit: 8,
      windowSeconds: 600,
      extraKey: normalizedEmail,
    });
    if (rateLimitError) return rateLimitError;

    // SEC-2(b): Enumeration oracle eliminated.
    // Always return eligible:true. The real duplicate check now happens
    // server-side inside create-pix-payment (where the user is already
    // committing to pay), so no information leaks to third parties.
    // Uniform delay keeps response time stable (defense in depth).
    const remaining = 250 - (Date.now() - startTime);
    if (remaining > 0) await delay(remaining);
    return jsonResponse({ eligible: true }, 200, corsHeaders);
  } catch (error) {
    console.error("check-cpf-eligible error:", error);
    const remaining = 250 - (Date.now() - startTime);
    if (remaining > 0) await delay(remaining);
    // A resposta permanece constante mesmo em erro: um estado distinguível
    // (false) voltaria a expor um oráculo. A elegibilidade real é verificada
    // no fluxo de pagamento.
    return jsonResponse({ eligible: true }, 200, corsHeaders);
  }
});

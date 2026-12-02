import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { jsonResponse, requireAuthenticatedAdmin } from "../_shared/adminAuth.ts";
import {
  assertAllowedOrigin,
  buildCorsHeaders,
  handlePublicOptions,
} from "../_shared/publicEndpoint.ts";
import { resolveBroadcastAudience } from "../_shared/broadcastAudience.ts";

serve(async (req) => {
  const corsHeaders = buildCorsHeaders(req);

  const optionsResponse = handlePublicOptions(req, corsHeaders);
  if (optionsResponse) return optionsResponse;

  const originError = assertAllowedOrigin(req, corsHeaders);
  if (originError) return originError;
  if (req.method !== "POST") return jsonResponse({ error: "Metodo nao permitido." }, 405, corsHeaders);

  const auth = await requireAuthenticatedAdmin(req, corsHeaders);
  if (auth instanceof Response) return auth;

  try {
    const body = await req.json().catch(() => ({})) as {
      filters?: {
        sources?: string[];
        periodDays?: number | null;
        productName?: string | null;
        manualEmails?: string[];
      };
    };

    const audience = await resolveBroadcastAudience({
      supabaseUrl: auth.supabaseUrl,
      serviceKey: auth.serviceKey,
      filters: body.filters,
      scope: "legacy-fillipe",
    });

    return jsonResponse(audience.summary, 200, corsHeaders);
  } catch (error) {
    console.error("broadcast-audience-preview error:", error);
    return jsonResponse({ error: "Erro ao carregar audiencia." }, 500, corsHeaders);
  }
});

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import {
  assertAllowedOrigin,
  buildCorsHeaders,
  enforceRateLimit,
  jsonResponse,
} from "../_shared/publicEndpoint.ts";

// SEC-C-03: o CORS era `*` num endpoint que CANCELA assinatura. Qualquer
// site podia disparar o cancelamento a partir do navegador do titular.
//
// A origem correta é a do piloto SaaS (`SAAS_SITE_URL`), não a do site
// legado (`SITE_URL`). `buildCorsHeaders` usa `SITE_URL` por padrão,
// então passamos explicitamente o `SAAS_SITE_URL`.
//
// O fallback `"*"` só vale quando nenhuma das duas está configurada —
// nesse caso o endpoint fica inacessível por browser, o que é
// preferível a deixar o cancelamento aberto para qualquer origem.
const siteUrl = Deno.env.get("SAAS_SITE_URL")?.trim() || Deno.env.get("SITE_URL")?.trim() || "";
const corsHeaders = buildCorsHeaders("POST, OPTIONS", siteUrl || undefined);

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")?.trim();
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")?.trim();
    const mpAccessToken = Deno.env.get("MP_ACCESS_TOKEN")?.trim();

    if (!supabaseUrl || !supabaseServiceKey || !mpAccessToken) {
      return jsonResponse({ error: "Configuração incompleta." }, 503, corsHeaders);
    }

    // Rejeita requisição vinda de origem não autorizada.
    const originError = assertAllowedOrigin(req, corsHeaders, siteUrl || undefined);
    if (originError) return originError;

    // SEC-A-08: sem rate limit, um endpoint autenticado de mutação pode ser
    // acionado em loop por um titular logado (ou por um token vazado).
    const rateLimitError = await enforceRateLimit({
      req,
      corsHeaders,
      endpoint: "cancel-workspace-subscription",
      limit: 10,
      windowSeconds: 300,
    });
    if (rateLimitError) return rateLimitError;

    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      return jsonResponse({ error: "Não autorizado." }, 401, corsHeaders);
    }

    const serviceClient = createClient(supabaseUrl, supabaseServiceKey);
    const token = authHeader.replace("Bearer ", "");
    const { data: { user }, error: authError } = await serviceClient.auth.getUser(token);
    if (authError || !user) {
      return jsonResponse({ error: "Não autorizado." }, 401, corsHeaders);
    }

    // Must be workspace owner
    const { data: memberData, error: memberError } = await serviceClient
      .from("workspace_members")
      .select("workspace_id, role")
      .eq("user_id", user.id)
      .eq("role", "owner")
      .single();

    if (memberError || !memberData) {
      return jsonResponse({ error: "Workspace não encontrado ou sem permissão." }, 403, corsHeaders);
    }

    const { data: subData, error: subError } = await serviceClient
      .from("workspace_subscriptions")
      .select("mp_preapproval_id, status")
      .eq("workspace_id", memberData.workspace_id)
      .single();

    if (subError || !subData) {
      return jsonResponse({ error: "Assinatura não encontrada." }, 404, corsHeaders);
    }

    if (subData.status === "canceled") {
      return jsonResponse({ ok: true, already_canceled: true }, 200, corsHeaders);
    }

    // Cancel in Mercado Pago
    if (subData.mp_preapproval_id) {
      const mpRes = await fetch(
        `https://api.mercadopago.com/preapproval/${subData.mp_preapproval_id}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${mpAccessToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ status: "cancelled" }),
        },
      );
      if (!mpRes.ok) {
        const mpErr = await mpRes.text();
        console.error("cancel-workspace-subscription: MP error", mpErr);
        return jsonResponse({ error: "Erro ao cancelar no Mercado Pago." }, 502, corsHeaders);
      }
    }

    await serviceClient
      .from("workspace_subscriptions")
      .update({ status: "canceled" })
      .eq("workspace_id", memberData.workspace_id);

    return jsonResponse({ ok: true }, 200, corsHeaders);
  } catch (err) {
    console.error("cancel-workspace-subscription: unexpected error", err);
    return jsonResponse({ error: "Erro interno." }, 500, corsHeaders);
  }
});

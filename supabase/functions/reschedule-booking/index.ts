import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { jsonResponse, requireAuthenticatedAdmin } from "../_shared/adminAuth.ts";
import {
  assertAllowedOrigin,
  buildCorsHeaders,
  handlePublicOptions,
} from "../_shared/publicEndpoint.ts";
import { addLegacyWorkspaceFilter } from "../_shared/workspaceGuards.ts";

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

serve(async (req) => {
  const corsHeaders = buildCorsHeaders(req);

  const optionsResponse = handlePublicOptions(req, corsHeaders);
  if (optionsResponse) return optionsResponse;

  const originError = assertAllowedOrigin(req, corsHeaders);
  if (originError) return originError;

  try {
    const auth = await requireAuthenticatedAdmin(req, corsHeaders);
    if (auth instanceof Response) return auth;

    const {
      booking_id,
      new_date,
      new_time,
      client_email,
      client_name,
      plan_name,
      message,
    } = await req.json() as {
      booking_id?: number;
      new_date?: string;
      new_time?: string;
      client_email?: string;
      client_name?: string;
      plan_name?: string;
      message?: string | null;
    };

    if (!booking_id || !new_date || !new_time || !client_email) {
      return jsonResponse({ error: "Campos obrigatórios ausentes." }, 400, corsHeaders);
    }

    const resendKey = Deno.env.get("RESEND_API_KEY");
    const fromEmail = Deno.env.get("RESEND_FROM_EMAIL") || "noreply@nutrivida.com.br";
    const brandName = Deno.env.get("BRAND_NAME") || "NutriVida";

    const updateUrl = addLegacyWorkspaceFilter(
      new URL(`${auth.supabaseUrl}/rest/v1/bookings?id=eq.${encodeURIComponent(String(booking_id))}`),
    );
    const updateRes = await fetch(updateUrl.toString(), {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        apikey: auth.serviceKey,
        Authorization: `Bearer ${auth.serviceKey}`,
        Prefer: "return=representation",
      },
      body: JSON.stringify({
        appointment_date: new_date,
        appointment_time: new_time,
      }),
    });

    if (!updateRes.ok) {
      const err = await updateRes.text();
      throw new Error(`DB update failed: ${err}`);
    }

    const updatedRows = await updateRes.json().catch(() => []);
    if (!Array.isArray(updatedRows) || updatedRows.length !== 1) {
      return jsonResponse({ error: "Agendamento legado nao encontrado." }, 404, corsHeaders);
    }

    const dateObj = new Date(`${new_date}T12:00:00`);
    const formattedDate = dateObj.toLocaleDateString("pt-BR", {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
    const formattedTime = new_time.substring(0, 5);

    if (resendKey) {
      const safeBrand = escapeHtml(brandName);
      const safeClientName = escapeHtml(client_name || "cliente");
      const safePlanName = escapeHtml(plan_name || "Consulta");
      const safeMessage = message ? escapeHtml(message) : "";

      const html = `
        <!DOCTYPE html>
        <html lang="pt-BR">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width,initial-scale=1">
        </head>
        <body style="margin:0;padding:0;background:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;">
          <table width="100%" cellpadding="0" cellspacing="0" style="padding:48px 24px;">
            <tr><td align="center">
              <table width="520" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 1px 4px rgba(0,0,0,0.06);">
                <tr><td style="height:4px;background:#2d5a27;"></td></tr>
                <tr><td style="padding:32px 40px 0;text-align:left;">
                  <p style="margin:0;font-size:15px;font-weight:700;color:#2d5a27;letter-spacing:-0.3px;">${safeBrand}</p>
                </td></tr>
                <tr><td style="padding:20px 40px 0;"><div style="height:1px;background:#f0f0f0;"></div></td></tr>
                <tr><td style="padding:32px 40px;">
                  <h2 style="margin:0 0 8px;font-size:22px;font-weight:700;color:#111827;letter-spacing:-0.5px;">Consulta reagendada</h2>
                  <p style="margin:0 0 24px;font-size:14px;color:#6b7280;">Olá, ${safeClientName} — sua data foi alterada.</p>
                  <div style="background:#f9fafb;border-radius:8px;padding:20px 24px;margin-bottom:16px;">
                    <p style="margin:0 0 4px;font-size:12px;color:#9ca3af;text-transform:uppercase;letter-spacing:0.6px;font-weight:500;">Consulta</p>
                    <p style="margin:0;font-size:16px;font-weight:600;color:#111827;">${safePlanName}</p>
                  </div>
                  <div style="background:#f9fafb;border-radius:8px;padding:20px 24px;margin-bottom:24px;">
                    <p style="margin:0 0 4px;font-size:12px;color:#9ca3af;text-transform:uppercase;letter-spacing:0.6px;font-weight:500;">Nova data</p>
                    <p style="margin:0 0 2px;font-size:16px;font-weight:600;color:#111827;">${formattedDate}</p>
                    <p style="margin:0;font-size:14px;color:#6b7280;">às ${formattedTime}</p>
                  </div>
                  ${safeMessage ? `
                  <div style="background:#f9fafb;border-radius:8px;padding:20px 24px;margin-bottom:24px;">
                    <p style="margin:0 0 4px;font-size:12px;color:#9ca3af;text-transform:uppercase;letter-spacing:0.6px;font-weight:500;">Mensagem da equipe</p>
                    <p style="margin:0;font-size:14px;color:#374151;line-height:1.6;">${safeMessage}</p>
                  </div>
                  ` : ""}
                  <p style="margin:0;font-size:13px;color:#9ca3af;line-height:1.6;">
                    Dúvidas? Responda este email ou entre em contato pelo WhatsApp.
                  </p>
                </td></tr>
                <tr><td style="padding:0 40px 32px;">
                  <div style="height:1px;background:#f0f0f0;margin-bottom:20px;"></div>
                  <p style="margin:0;font-size:12px;color:#d1d5db;text-align:center;">${safeBrand} &nbsp;·&nbsp; Este é um email automático</p>
                </td></tr>
              </table>
            </td></tr>
          </table>
        </body>
        </html>
      `;

      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: client_email,
          subject: `Consulta reagendada — ${formattedDate} às ${formattedTime}`,
          html,
        }),
      });
    }

    return jsonResponse({ success: true }, 200, corsHeaders);
  } catch (e) {
    console.error("reschedule-booking error:", e);
    return jsonResponse({ error: "Erro ao reagendar consulta." }, 500, corsHeaders);
  }
});

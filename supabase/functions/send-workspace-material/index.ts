// send-workspace-material — envio de material clínico (PDF) por e-mail a partir do WORKSPACE.
// Diferente de send-material (admin-only): autoriza por MEMBRO ATIVO do workspace (owner/nutritionist)
// e restringe o destinatário ao e-mail cadastrado do próprio paciente (anti-abuso).
// AUTOSSUFICIENTE (sem imports de ../_shared) para permitir deploy pelo dashboard do Supabase.
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

// SEC-C-03: o CORS era `*` num endpoint que ENVIA e-mail com material
// clínico. Implementado localmente (sem `_shared`) por causa da restrição
// autossuficiente acima.
//
// O bundle é servido em DOIS hosts (site legado `SITE_URL` e piloto SaaS
// `SAAS_SITE_URL`) e o `SaaSPilotRouteGate` filtra ROTAS, não HOSTS:
// `/admin*` e `/workspace/*` respondem nos dois hosts. Logo as DUAS origens
// são de primeira parte e `Access-Control-Allow-Origin` precisa ECOAR o
// `Origin` da requisição — o header não aceita lista.
function normalizeOrigin(value: string) {
  return value.trim().replace(/\/+$/, "").toLowerCase();
}

function allowedOrigins(): string[] {
  const origins: string[] = [];

  for (const name of ["SITE_URL", "SAAS_SITE_URL"]) {
    const raw = Deno.env.get(name)?.trim();
    if (!raw) continue;
    const normalized = normalizeOrigin(raw);
    if (!/^https?:\/\//i.test(normalized)) continue;
    if (!origins.includes(normalized)) origins.push(normalized);
  }

  return origins;
}

function buildCorsHeaders(req: Request): Record<string, string> {
  const allowed = allowedOrigins();
  const requestOrigin = req.headers.get("origin")?.trim();
  const allowOrigin =
    requestOrigin && allowed.includes(normalizeOrigin(requestOrigin))
      ? requestOrigin
      : (allowed[0] ?? "");

  const headers: Record<string, string> = {
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    Vary: "Origin",
  };

  if (allowOrigin) {
    headers["Access-Control-Allow-Origin"] = allowOrigin;
  }

  return headers;
}

function assertAllowedOrigin(req: Request, corsHeaders: Record<string, string>): Response | null {
  const allowed = allowedOrigins();
  if (allowed.length === 0) return null;

  const origin = req.headers.get("origin")?.trim();
  const referer = req.headers.get("referer")?.trim();
  const deny = () =>
    new Response(JSON.stringify({ error: "Origem nao autorizada." }), {
      status: 403,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  if (origin && !allowed.includes(normalizeOrigin(origin))) {
    return deny();
  }

  if (referer) {
    const refererOrigin = normalizeOrigin(referer);
    const refererAllowed = allowed.some(
      (candidate) => refererOrigin === candidate || refererOrigin.startsWith(`${candidate}/`),
    );

    if (!refererAllowed) {
      return deny();
    }
  }

  return null;
}

const MAX_ATTACHMENTS = 8;
const MAX_BASE64_BYTES = 14 * 1024 * 1024;

interface Attachment {
  filename: string;
  content: string;
}
interface Payload {
  workspace_id?: string;
  patient_id?: number;
  to?: string;
  client_name?: string;
  subject?: string;
  body?: string;
  attachments?: Attachment[];
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

serve(async (req) => {
  const corsHeaders = buildCorsHeaders(req);
  const json = (body: Record<string, unknown>, status: number) =>
    new Response(JSON.stringify(body), {
      status,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Método não permitido." }, 405);

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")?.trim();
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")?.trim();
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY")?.trim() ?? "";
    const resendKey = Deno.env.get("RESEND_API_KEY")?.trim();
    const fromEmail = Deno.env.get("RESEND_FROM_EMAIL")?.trim() || "Nutrit <noreply@nutrit.app>";
    const brandName = Deno.env.get("BRAND_NAME")?.trim() || "Nutrit";

    if (!supabaseUrl || !serviceKey || !resendKey) {
      return json({ error: "Envio de e-mail não configurado." }, 503);
    }

    // Rejeita requisição vinda de origem não autorizada.
    const originError = assertAllowedOrigin(req, corsHeaders);
    if (originError) return originError;

    // ── Autenticação: precisa de um JWT de usuário (não anon/service) ──
    const authHeader = req.headers.get("Authorization") ?? "";
    const token = authHeader.replace(/^Bearer\s+/i, "").trim();
    if (!token || token === anonKey || token === serviceKey) {
      return json({ error: "Sessão obrigatória." }, 401);
    }

    const userRes = await fetch(`${supabaseUrl}/auth/v1/user`, {
      headers: { apikey: serviceKey, Authorization: `Bearer ${token}` },
    });
    if (!userRes.ok) return json({ error: "Sessão inválida. Faça login novamente." }, 401);
    const user = (await userRes.json().catch(() => null)) as { id?: string } | null;
    const userId = user?.id?.trim();
    if (!userId || !UUID_RE.test(userId)) return json({ error: "Sessão inválida." }, 401);

    // ── Payload ──
    const payload = (await req.json()) as Payload;
    const workspaceId = payload.workspace_id?.trim() ?? "";
    const patientId = Number(payload.patient_id);
    const to = payload.to?.trim().toLowerCase() ?? "";
    const subject = payload.subject?.trim() ?? "";
    const body = payload.body?.trim() ?? "";
    const attachments = payload.attachments ?? [];

    if (!UUID_RE.test(workspaceId)) return json({ error: "workspace_id inválido." }, 400);
    if (!Number.isInteger(patientId) || patientId <= 0)
      return json({ error: "patient_id inválido." }, 400);
    if (!to || !subject || !body)
      return json({ error: "Campos obrigatórios: to, subject, body." }, 400);
    if (!isEmail(to)) return json({ error: "E-mail inválido." }, 400);
    if (
      !Array.isArray(attachments) ||
      attachments.length === 0 ||
      attachments.length > MAX_ATTACHMENTS
    ) {
      return json({ error: "Quantidade de anexos inválida." }, 400);
    }
    const totalBase64 = attachments.reduce((acc, a) => acc + (a?.content?.length ?? 0), 0);
    if (totalBase64 > MAX_BASE64_BYTES)
      return json({ error: "Anexos acima do limite permitido." }, 400);

    const restHeaders = { apikey: serviceKey, Authorization: `Bearer ${serviceKey}` };

    // ── Autorização: membro ATIVO (owner/nutritionist) do workspace ──
    const memberUrl = new URL(`${supabaseUrl}/rest/v1/workspace_members`);
    memberUrl.searchParams.set("select", "role,status");
    memberUrl.searchParams.set("workspace_id", `eq.${workspaceId}`);
    memberUrl.searchParams.set("user_id", `eq.${userId}`);
    memberUrl.searchParams.set("status", "eq.active");
    memberUrl.searchParams.set("limit", "1");
    const memberRes = await fetch(memberUrl.toString(), { headers: restHeaders });
    if (!memberRes.ok) return json({ error: "Falha ao validar acesso." }, 500);
    const members = (await memberRes.json().catch(() => [])) as Array<{ role?: string }>;
    const role = members[0]?.role;
    if (!role || (role !== "owner" && role !== "nutritionist")) {
      return json({ error: "Sem permissão para enviar material neste workspace." }, 403);
    }

    // ── Paciente pertence ao workspace e e-mail bate com o destinatário ──
    const patientUrl = new URL(`${supabaseUrl}/rest/v1/patients`);
    patientUrl.searchParams.set("select", "id,email");
    patientUrl.searchParams.set("id", `eq.${patientId}`);
    patientUrl.searchParams.set("workspace_id", `eq.${workspaceId}`);
    patientUrl.searchParams.set("limit", "1");
    const patientRes = await fetch(patientUrl.toString(), { headers: restHeaders });
    if (!patientRes.ok) return json({ error: "Falha ao validar paciente." }, 500);
    const patients = (await patientRes.json().catch(() => [])) as Array<{ email?: string | null }>;
    if (patients.length === 0)
      return json({ error: "Paciente não encontrado neste workspace." }, 404);
    const patientEmail = patients[0].email?.trim().toLowerCase() ?? "";
    if (!patientEmail) return json({ error: "Paciente sem e-mail cadastrado." }, 422);
    if (patientEmail !== to) {
      return json({ error: "O e-mail deve ser o do paciente cadastrado." }, 403);
    }

    // ── Monta e envia o e-mail (mesmo layout do send-material) ──
    const safeBrand = escapeHtml(brandName);
    const bodyHtml = escapeHtml(body).replace(/\n/g, "<br>");
    const greeting = payload.client_name
      ? `<p style="margin:0 0 20px;font-size:14px;color:#374151;">Olá, <strong>${escapeHtml(payload.client_name)}</strong>!</p>`
      : "";
    const attachmentHtml = `
      <tr><td style="padding:0 40px 24px;">
        <div style="background:#f9fafb;border-radius:8px;padding:16px 20px;">
          <p style="margin:0 0 8px;font-size:11px;color:#9ca3af;text-transform:uppercase;letter-spacing:0.6px;font-weight:600;">Arquivos em anexo</p>
          ${attachments.map((a) => `<p style="margin:0 0 4px;font-size:13px;color:#374151;">Anexo: ${escapeHtml(a.filename)}</p>`).join("")}
        </div>
      </td></tr>`;

    const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="padding:48px 24px;"><tr><td align="center">
    <table width="520" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 1px 4px rgba(0,0,0,0.06);">
      <tr><td style="height:4px;background:#166b50;"></td></tr>
      <tr><td style="padding:32px 40px 0;"><p style="margin:0;font-size:15px;font-weight:700;color:#166b50;letter-spacing:-0.3px;">${safeBrand}</p></td></tr>
      <tr><td style="padding:20px 40px 0;"><div style="height:1px;background:#f0f0f0;"></div></td></tr>
      <tr><td style="padding:32px 40px;">
        ${greeting}
        <p style="margin:0;font-size:14px;color:#374151;line-height:1.75;">${bodyHtml}</p>
      </td></tr>
      ${attachmentHtml}
      <tr><td style="padding:0 40px 32px;">
        <div style="height:1px;background:#f0f0f0;margin-bottom:20px;"></div>
        <p style="margin:0;font-size:12px;color:#d1d5db;text-align:center;">${safeBrand} &nbsp;-&nbsp; Dúvidas? Responda este e-mail.</p>
      </td></tr>
    </table>
  </td></tr></table>
</body></html>`;

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: fromEmail,
        to,
        subject,
        html,
        attachments: attachments.map((a) => ({
          filename: a.filename.replace(/[^\w.\- ]/g, "_").slice(0, 120),
          content: a.content,
        })),
      }),
    });
    const resendData = await resendRes.json().catch(() => ({}));
    if (!resendRes.ok) {
      console.error("send-workspace-material Resend error:", JSON.stringify(resendData));
      return json({ error: "Falha ao enviar e-mail." }, 502);
    }

    return json({ success: true, id: (resendData as { id?: string }).id }, 200);
  } catch (err) {
    console.error("send-workspace-material error:", err);
    return json({ error: "Erro ao enviar material." }, 500);
  }
});

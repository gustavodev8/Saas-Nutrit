import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

// SEC-C-03: o CORS era `*`. `send-workspace-email` envia e-mails
// transacionais (boas-vindas, assinatura ativa, trial expirando) e tem
// um ramo administrativo (`admin-new-signup`).
//
// O bundle é servido em DOIS hosts (site legado `SITE_URL` e piloto SaaS
// `SAAS_SITE_URL`) e o `SaaSPilotRouteGate` filtra ROTAS, não HOSTS:
// `/admin*` e `/workspace/*` respondem nos dois hosts. Logo as DUAS origens
// são de primeira parte e `Access-Control-Allow-Origin` precisa ECOAR o
// `Origin` da requisição — o header não aceita lista.
//
// Implementado localmente (sem `_shared`): esta função é implantada por
// deploy direto e não pode depender do diretório `_shared`.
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

/**
 * E-mails autorizados como administradores da plataforma.
 *
 * Ordem: (1) secrets `ADMIN_EMAILS`/`ADMIN_EMAIL`/`SAAS_PLATFORM_ADMIN_EMAILS`,
 * (2) fallback para a tabela `public.admin_emails` (fonte de verdade
 * auditável, a mesma do `_shared/adminAuth.ts`).
 *
 * `VITE_ADMIN_EMAIL` NÃO entra aqui: variáveis `VITE_*` são embutidas no
 * bundle do cliente pelo Vite (públicas por design) e usá-las como
 * autorização criava um caminho paralelo ao banco.
 */
function adminEmailsFromEnv(): string[] {
  const raw = [
    Deno.env.get("ADMIN_EMAILS"),
    Deno.env.get("ADMIN_EMAIL"),
    Deno.env.get("SAAS_PLATFORM_ADMIN_EMAILS"),
  ]
    .filter((value): value is string => Boolean(value))
    .join(",");

  return raw
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

async function isPlatformAdmin(
  supabaseUrl: string,
  serviceKey: string,
  email: string,
): Promise<boolean> {
  const normalized = email.trim().toLowerCase();
  if (!normalized) return false;

  if (adminEmailsFromEnv().includes(normalized)) return true;

  const lookupUrl = new URL(`${supabaseUrl}/rest/v1/admin_emails`);
  lookupUrl.searchParams.set("select", "email");
  lookupUrl.searchParams.set("email", `eq.${normalized}`);
  lookupUrl.searchParams.set("limit", "1");

  const lookupRes = await fetch(lookupUrl.toString(), {
    headers: { apikey: serviceKey, Authorization: `Bearer ${serviceKey}` },
  });

  if (!lookupRes.ok) return false;

  const rows = (await lookupRes.json().catch(() => [])) as Array<{ email?: string }>;
  return rows.some((row) => row.email?.trim().toLowerCase() === normalized);
}

/**
 * Workspace cujo `owner` ativo é o usuário autenticado.
 *
 * Usado no tipo `admin-new-signup`: nome e e-mail do workspace vêm do
 * BANCO, nunca do corpo da requisição — assim o corpo não pode ser usado
 * para forjar um cadastro e inundar a caixa do administrador.
 */
async function resolveOwnerWorkspace(
  supabaseUrl: string,
  serviceKey: string,
  userId: string,
): Promise<{ id: string; name: string } | null> {
  const memberUrl = new URL(`${supabaseUrl}/rest/v1/workspace_members`);
  memberUrl.searchParams.set("select", "workspace_id");
  memberUrl.searchParams.set("user_id", `eq.${userId}`);
  memberUrl.searchParams.set("role", "eq.owner");
  memberUrl.searchParams.set("status", "eq.active");
  memberUrl.searchParams.set("limit", "1");

  const memberRes = await fetch(memberUrl.toString(), {
    headers: { apikey: serviceKey, Authorization: `Bearer ${serviceKey}` },
  });

  if (!memberRes.ok) return null;

  const members = (await memberRes.json().catch(() => [])) as Array<{ workspace_id?: string }>;
  const workspaceId = members[0]?.workspace_id?.trim();
  if (!workspaceId) return null;

  const wsUrl = new URL(`${supabaseUrl}/rest/v1/workspaces`);
  wsUrl.searchParams.set("select", "id,name");
  wsUrl.searchParams.set("id", `eq.${workspaceId}`);
  wsUrl.searchParams.set("limit", "1");

  const wsRes = await fetch(wsUrl.toString(), {
    headers: { apikey: serviceKey, Authorization: `Bearer ${serviceKey}` },
  });

  if (!wsRes.ok) return null;

  const workspaces = (await wsRes.json().catch(() => [])) as Array<{ id?: string; name?: string }>;
  const name = workspaces[0]?.name?.trim();
  if (!name) return null;

  return { id: workspaces[0]?.id?.trim() ?? workspaceId, name };
}

/**
 * Destinatário da notificação `admin-new-signup`.
 *
 * NUNCA usa `RESEND_FROM_EMAIL` como fallback: esse é o remetente
 * (`noreply@…`), e notificar um endereço noreply significa que a
 * notificação chega e ninguém lê. Se não houver administrador
 * configurado, a função devolve 503 em vez de fingir sucesso.
 */
async function resolveNotifyRecipient(supabaseUrl: string, serviceKey: string): Promise<string> {
  const fromEnv = adminEmailsFromEnv()[0];
  if (fromEnv) return fromEnv;

  const lookupUrl = new URL(`${supabaseUrl}/rest/v1/admin_emails`);
  lookupUrl.searchParams.set("select", "email");
  lookupUrl.searchParams.set("limit", "1");

  const lookupRes = await fetch(lookupUrl.toString(), {
    headers: { apikey: serviceKey, Authorization: `Bearer ${serviceKey}` },
  });

  if (!lookupRes.ok) return "";

  const rows = (await lookupRes.json().catch(() => [])) as Array<{ email?: string }>;
  return rows[0]?.email?.trim().toLowerCase() ?? "";
}

function escapeHtml(str: string): string {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;");
}

function brandEmail(opts: { title: string; preheader: string; body: string }): string {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(opts.title)}</title>
</head>
<body style="margin:0;padding:0;background:#f5f7f3;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;">
<div style="display:none;max-height:0;overflow:hidden;">${escapeHtml(opts.preheader)}</div>
<table width="100%" cellpadding="0" cellspacing="0" style="padding:48px 24px;">
<tr><td align="center">
<table width="560" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 1px 6px rgba(21,63,52,0.10);">
  <tr><td style="height:5px;background:#153f34;"></td></tr>
  <tr><td style="padding:28px 40px 0;">
    <span style="font-size:16px;font-weight:700;color:#153f34;letter-spacing:-0.3px;">Nutrit</span>
  </td></tr>
  <tr><td style="padding:20px 40px 0;"><div style="height:1px;background:#edf1ed;"></div></td></tr>
  <tr><td style="padding:32px 40px 28px;">
    ${opts.body}
  </td></tr>
  <tr><td style="padding:0 40px 28px;">
    <div style="height:1px;background:#edf1ed;margin-bottom:20px;"></div>
    <p style="margin:0;font-size:12px;color:#9aada5;text-align:center;">Nutrit &nbsp;·&nbsp; Gestão nutricional profissional</p>
  </td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;
}

function welcomeEmail(workspaceName: string): string {
  const name = escapeHtml(workspaceName);
  return brandEmail({
    title: "Bem-vindo ao Nutrit!",
    preheader: `Seu workspace "${workspaceName}" está pronto. Aproveite 30 dias grátis.`,
    body: `
      <h1 style="margin:0 0 8px;font-size:24px;font-weight:700;color:#141e1a;">Seu workspace está pronto! 🌿</h1>
      <p style="margin:0 0 20px;font-size:14px;color:#6b7280;">Seja bem-vindo ao Nutrit. Seu espaço <strong>${name}</strong> já está criado e funcionando.</p>
      <div style="background:#f7faf8;border-radius:8px;padding:20px 24px;margin-bottom:24px;border:1px solid #dde6df;">
        <p style="margin:0 0 4px;font-size:12px;color:#9aada5;text-transform:uppercase;letter-spacing:0.6px;font-weight:600;">Plano atual</p>
        <p style="margin:0;font-size:18px;font-weight:700;color:#153f34;">Trial gratuito — 30 dias</p>
        <p style="margin:4px 0 0;font-size:13px;color:#5a6e66;">Todas as funcionalidades liberadas sem restrição</p>
      </div>
      <p style="margin:0 0 8px;font-size:14px;font-weight:600;color:#1a2f26;">O que você pode fazer agora:</p>
      <ul style="margin:0 0 24px;padding:0 0 0 20px;">
        <li style="font-size:14px;color:#374151;margin-bottom:8px;line-height:1.5;">Cadastrar seus pacientes com histórico completo</li>
        <li style="font-size:14px;color:#374151;margin-bottom:8px;line-height:1.5;">Criar planos alimentares personalizados</li>
        <li style="font-size:14px;color:#374151;margin-bottom:8px;line-height:1.5;">Registrar medições e acompanhar a evolução</li>
        <li style="font-size:14px;color:#374151;line-height:1.5;">Importar dados do seu sistema atual</li>
      </ul>
      <table cellpadding="0" cellspacing="0" style="margin-bottom:24px;">
        <tr><td style="background:#153f34;border-radius:8px;padding:14px 28px;">
          <a href="https://nutrit.app/workspace" style="color:#ffffff;font-size:14px;font-weight:600;text-decoration:none;">Acessar meu workspace</a>
        </td></tr>
      </table>
      <p style="margin:0;font-size:13px;color:#9aada5;line-height:1.6;">Ficou com dúvida? Responda este email — estamos aqui para ajudar.</p>
    `,
  });
}

function subscriptionActiveEmail(workspaceName: string): string {
  const name = escapeHtml(workspaceName);
  return brandEmail({
    title: "Assinatura ativa — Nutrit",
    preheader: `Sua assinatura do Nutrit está ativa. Obrigado!`,
    body: `
      <h1 style="margin:0 0 8px;font-size:24px;font-weight:700;color:#141e1a;">Assinatura confirmada!</h1>
      <p style="margin:0 0 20px;font-size:14px;color:#6b7280;">Seu workspace <strong>${name}</strong> agora tem acesso completo ao Nutrit.</p>
      <div style="background:#f7faf8;border-radius:8px;padding:20px 24px;margin-bottom:24px;border:1px solid #dde6df;">
        <p style="margin:0 0 4px;font-size:12px;color:#9aada5;text-transform:uppercase;letter-spacing:0.6px;font-weight:600;">Plano ativo</p>
        <p style="margin:0;font-size:18px;font-weight:700;color:#153f34;">Starter — R$79,90/mês</p>
        <p style="margin:4px 0 0;font-size:13px;color:#5a6e66;">Cobrado mensalmente pelo Mercado Pago</p>
      </div>
      <p style="margin:0 0 20px;font-size:14px;color:#374151;line-height:1.6;">
        Obrigado por assinar o Nutrit! Você pode gerenciar sua assinatura a qualquer momento nas Configurações do workspace.
      </p>
      <table cellpadding="0" cellspacing="0" style="margin-bottom:24px;">
        <tr><td style="background:#153f34;border-radius:8px;padding:14px 28px;">
          <a href="https://nutrit.app/workspace/configuracoes?tab=plano" style="color:#ffffff;font-size:14px;font-weight:600;text-decoration:none;">Ver minha assinatura</a>
        </td></tr>
      </table>
      <p style="margin:0;font-size:13px;color:#9aada5;line-height:1.6;">Dúvidas sobre cobrança? Responda este email ou acesse as Configurações do workspace.</p>
    `,
  });
}

function trialExpiringEmail(workspaceName: string, daysLeft: number): string {
  const name = escapeHtml(workspaceName);
  return brandEmail({
    title: `Seu trial expira em ${daysLeft} dias — Nutrit`,
    preheader: `Seu período gratuito termina em ${daysLeft} dias. Assine para continuar.`,
    body: `
      <h1 style="margin:0 0 8px;font-size:24px;font-weight:700;color:#141e1a;">Seu trial expira em ${daysLeft} ${daysLeft === 1 ? "dia" : "dias"}</h1>
      <p style="margin:0 0 20px;font-size:14px;color:#6b7280;">O período gratuito do workspace <strong>${name}</strong> está chegando ao fim.</p>
      <div style="background:#fef9ec;border-radius:8px;padding:20px 24px;margin-bottom:24px;border:1px solid #f5e3a0;">
        <p style="margin:0 0 4px;font-size:12px;color:#9a7c2c;text-transform:uppercase;letter-spacing:0.6px;font-weight:600;">Situação atual</p>
        <p style="margin:0;font-size:16px;font-weight:700;color:#7a5c10;">Trial — ${daysLeft} ${daysLeft === 1 ? "dia restante" : "dias restantes"}</p>
      </div>
      <p style="margin:0 0 8px;font-size:14px;color:#374151;line-height:1.6;">Para continuar usando o Nutrit sem interrupção, assine o Plano Starter por apenas <strong>R$79,90/mês</strong>.</p>
      <ul style="margin:0 0 24px;padding:0 0 0 20px;">
        <li style="font-size:14px;color:#374151;margin-bottom:6px;">Pacientes ilimitados</li>
        <li style="font-size:14px;color:#374151;margin-bottom:6px;">Planos alimentares e modelos</li>
        <li style="font-size:14px;color:#374151;margin-bottom:6px;">Medições e gráficos</li>
        <li style="font-size:14px;color:#374151;">Suporte por e-mail e WhatsApp</li>
      </ul>
      <table cellpadding="0" cellspacing="0" style="margin-bottom:24px;">
        <tr><td style="background:#153f34;border-radius:8px;padding:14px 28px;">
          <a href="https://nutrit.app/workspace/configuracoes?tab=plano" style="color:#ffffff;font-size:14px;font-weight:600;text-decoration:none;">Assinar agora — R$79,90/mês</a>
        </td></tr>
      </table>
      <p style="margin:0;font-size:13px;color:#9aada5;line-height:1.6;">Se precisar de ajuda ou tiver dúvidas, responda este email.</p>
    `,
  });
}

serve(async (req) => {
  const corsHeaders = buildCorsHeaders(req);
  const json = (payload: Record<string, unknown>, status: number) =>
    new Response(JSON.stringify(payload), {
      status,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")?.trim();
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")?.trim();
    const resendApiKey = Deno.env.get("RESEND_API_KEY")?.trim();
    const fromEmail = Deno.env.get("RESEND_FROM_EMAIL")?.trim() || "Nutrit <noreply@nutrit.app>";

    if (!supabaseUrl || !supabaseServiceKey || !resendApiKey) {
      return json(
        {
          error:
            "Configuração incompleta (RESEND_API_KEY, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY).",
        },
        503,
      );
    }

    // Rejeita requisição vinda de origem não autorizada.
    const originError = assertAllowedOrigin(req, corsHeaders);
    if (originError) return originError;

    // ── Corpo: o `type` vem do cliente, então é validado contra a enum ──
    // SEC-M-05: o `type` é controlado pelo corpo da requisição. Sem
    // validação explícita, um tipo desconhecido cairia no fim da função
    // e o gate de autorização (que depende do tipo) rodaria antes de
    // qualquer decisão — o que permitiria alcançar ramos administrativos
    // com uma requisição sem `type` válido.
    const body = (await req.json().catch(() => null)) as {
      type?: string;
      email?: string;
      workspace_name?: string;
      days_left?: number;
    } | null;

    const ALLOWED_TYPES = [
      "welcome",
      "subscription-active",
      "trial-expiring-batch",
      "admin-new-signup",
    ] as const;
    type EmailType = (typeof ALLOWED_TYPES)[number];

    const rawType = body?.type?.trim();
    if (!rawType || !(ALLOWED_TYPES as readonly string[]).includes(rawType)) {
      return json({ error: "Tipo inválido." }, 400);
    }
    const emailType = rawType as EmailType;

    const authHeader = req.headers.get("authorization")?.trim() ?? "";
    const token = authHeader.replace(/^Bearer\s+/i, "").trim();
    const isServiceCall = Boolean(token && supabaseServiceKey && token === supabaseServiceKey);

    // Identidade do chamador (usuário autenticado) ou null em chamada interna.
    let callerUserId = "";
    let callerEmail = "";

    if (!isServiceCall) {
      if (!token) {
        return json({ error: "Sessão obrigatória." }, 401);
      }

      const userRes = await fetch(`${supabaseUrl}/auth/v1/user`, {
        headers: {
          apikey: supabaseServiceKey,
          Authorization: `Bearer ${token}`,
        },
      });
      if (!userRes.ok) {
        return json({ error: "Sessão inválida. Faça login novamente." }, 401);
      }
      const user = (await userRes.json().catch(() => null)) as {
        id?: string;
        email?: string;
      } | null;
      callerUserId = user?.id?.trim() ?? "";
      callerEmail = user?.email?.trim().toLowerCase() ?? "";
      if (!callerUserId || !callerEmail) {
        return json({ error: "Sessão inválida." }, 401);
      }
    }

    // ── Autorização POR TIPO ──
    //
    // 1. `admin-new-signup` é disparado pelo próprio usuário recém-criado
    //    (`WorkspaceAuthContext.tryAutoCreateWorkspace`) com o JWT DELE.
    //    Exigir administrador aqui tornava a notificação IMPOSSÍVEL — o
    //    fluxo está dead em produção desde que o gate de admin existe.
    //    Autorizar qualquer usuário autenticado seria brecha de spam, então
    //    o payload é DERIVADO DO BANCO (workspace do próprio owner) e o
    //    envio usa chave de idempotência (dedupe no Resend).
    // 2. Os demais tipos enviam e-mail para endereços escolhidos pelo
    //    chamador (`body.email`) ou para uma lista inteira de trials:
    //    ficam restritos a administrador de plataforma ou a chamada interna
    //    com `service_role` (cron do pg_cron, webhook de pagamento).
    if (!isServiceCall && emailType !== "admin-new-signup") {
      // SEC-C-04: `VITE_ADMIN_EMAIL` removido de propósito.
      // Variáveis `VITE_*` são embutidas no bundle do cliente pelo Vite
      // (públicas por design); usar uma delas como fonte de autorização
      // criava um caminho paralelo a `public.admin_emails` — a fonte de
      // verdade auditável. `ADMIN_EMAILS`/`ADMIN_EMAIL`/
      // `SAAS_PLATFORM_ADMIN_EMAILS` são secrets de Edge Function e
      // continuam válidos.
      if (!(await isPlatformAdmin(supabaseUrl, supabaseServiceKey, callerEmail))) {
        return json({ error: "Acesso administrativo negado." }, 403);
      }
    }

    async function sendEmail(to: string, subject: string, html: string, idempotencyKey?: string) {
      const headers: Record<string, string> = {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      };
      if (idempotencyKey) headers["Idempotency-Key"] = idempotencyKey;
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers,
        body: JSON.stringify({ from: fromEmail, to, subject, html }),
      });
      return res.ok;
    }

    // ── Welcome email (triggered after workspace trial starts) ──
    if (emailType === "welcome") {
      const targetEmail = body?.email?.trim() ?? "";
      const targetWorkspace = body?.workspace_name?.trim() ?? "";
      if (!targetEmail || !targetWorkspace) {
        return json({ error: "email e workspace_name são obrigatórios." }, 400);
      }
      const ok = await sendEmail(
        targetEmail,
        "Seu workspace Nutrit está pronto!",
        welcomeEmail(targetWorkspace),
        `welcome:${targetEmail}`,
      );
      return json({ ok }, ok ? 200 : 502);
    }

    // ── Subscription active email (triggered by payment-webhook on authorized) ──
    if (emailType === "subscription-active") {
      const targetEmail = body?.email?.trim() ?? "";
      const targetWorkspace = body?.workspace_name?.trim() ?? "";
      if (!targetEmail || !targetWorkspace) {
        return json({ error: "email e workspace_name são obrigatórios." }, 400);
      }
      const ok = await sendEmail(
        targetEmail,
        "Assinatura Nutrit confirmada!",
        subscriptionActiveEmail(targetWorkspace),
        `sub-active:${targetEmail}`,
      );
      return json({ ok }, ok ? 200 : 502);
    }

    // ── Trial expiring batch (called daily by pg_cron) ──
    if (emailType === "trial-expiring-batch") {
      const serviceClient = createClient(supabaseUrl, supabaseServiceKey);
      const { data: expiring, error } = await serviceClient.rpc("get_expiring_trials", {
        days_ahead: 3,
      });
      if (error) {
        console.error("send-workspace-email: get_expiring_trials error", error);
        return json({ error: error.message }, 500);
      }

      const results: { email: string; ok: boolean }[] = [];
      for (const row of (expiring ?? []) as Array<{
        owner_email: string;
        workspace_name: string;
        trial_ends_at: string;
      }>) {
        const daysLeft = Math.ceil(
          (new Date(row.trial_ends_at).getTime() - Date.now()) / (1000 * 60 * 60 * 24),
        );
        const ok = await sendEmail(
          row.owner_email,
          `Seu trial Nutrit expira em ${daysLeft} dias`,
          trialExpiringEmail(row.workspace_name, Math.max(1, daysLeft)),
          `trial-expiring:${row.owner_email}:${row.trial_ends_at.slice(0, 10)}`,
        );
        results.push({ email: row.owner_email, ok });
      }

      return json({ sent: results.length, results }, 200);
    }

    // ── Admin new-signup notification ──
    if (emailType === "admin-new-signup") {
      // O payload NÃO vem do corpo: vem do workspace do próprio owner
      // no banco. Um usuário autenticado que não é owner de nenhum
      // workspace ativo não consegue notificar nada — o corpo da requisição
      // não consegue forjar um "novo cadastro".
      let signupEmail = callerEmail;
      let signupName = "";

      if (!isServiceCall) {
        const ownerWorkspace = await resolveOwnerWorkspace(
          supabaseUrl,
          supabaseServiceKey,
          callerUserId,
        );
        if (!ownerWorkspace) {
          return json({ error: "Nenhum workspace ativo para esta sessão." }, 403);
        }
        signupName = ownerWorkspace.name;
      } else {
        // Chamada interna (service_role): o corpo é confiável.
        const bodyEmail = body?.email?.trim() ?? "";
        const bodyName = body?.workspace_name?.trim() ?? "";
        if (!bodyEmail || !bodyName) {
          return json({ error: "email e workspace_name são obrigatórios." }, 400);
        }
        signupEmail = bodyEmail;
        signupName = bodyName;
      }

      const escapedEmail = escapeHtml(signupEmail);
      const escapedName = escapeHtml(signupName);
      const html = brandEmail({
        title: "Novo cadastro no Nutrit",
        preheader: `Novo workspace: ${signupName} (${signupEmail})`,
        body: `
          <h1 style="margin:0 0 8px;font-size:22px;font-weight:700;color:#141e1a;">Novo cadastro 🎉</h1>
          <p style="margin:0 0 20px;font-size:14px;color:#6b7280;">Um novo nutricionista acabou de criar um workspace no Nutrit.</p>
          <div style="background:#f7faf8;border-radius:8px;padding:20px 24px;margin-bottom:24px;border:1px solid #dde6df;">
            <p style="margin:0 0 6px;font-size:13px;color:#9aada5;text-transform:uppercase;letter-spacing:0.5px;font-weight:600;">Detalhes</p>
            <p style="margin:0 0 4px;font-size:14px;color:#1a2f26;"><strong>Clínica:</strong> ${escapedName}</p>
            <p style="margin:0;font-size:14px;color:#1a2f26;"><strong>E-mail:</strong> ${escapedEmail}</p>
          </div>
          <p style="margin:0;font-size:13px;color:#9aada5;">Acesse o painel admin para acompanhar este workspace.</p>
        `,
      });
      // SEC-M-17: o destinatário estava hardcoded no código de produção.
      // Agora vem de `ADMIN_EMAILS`/`ADMIN_EMAIL`/`SAAS_PLATFORM_ADMIN_EMAILS`
      // (o primeiro da lista), com fallback para `public.admin_emails`.
      // NUNCA de `RESEND_FROM_EMAIL`: esse é o remetente (`noreply@…`) e
      // notificar um endereço noreply significa que a notificação chega e
      // ninguém lê.
      const notifyEmail = await resolveNotifyRecipient(supabaseUrl, supabaseServiceKey);

      if (!notifyEmail) {
        return json({ error: "Destinatário de notificação não configurado." }, 503);
      }

      // Chave de idempotência: o Resend deduplica envios com a mesma
      // chave por 24h — uma chamada repetida pelo mesmo signup não gera
      // e-mail duplicado na caixa do administrador.
      const ok = await sendEmail(
        notifyEmail,
        `Novo cadastro: ${signupName}`,
        html,
        `admin-new-signup:${signupEmail}`,
      );
      return json({ ok }, ok ? 200 : 502);
    }

    return json({ error: "Tipo inválido." }, 400);
  } catch (err) {
    console.error("send-workspace-email: unexpected error", err);
    return json({ error: "Erro interno." }, 500);
  }
});

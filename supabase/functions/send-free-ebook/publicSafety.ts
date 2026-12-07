import { getTrustedSupabaseClientIp } from "../create-workspace-booking-payment/rateLimits.ts";

export const PUBLIC_BODY_LIMIT = 8 * 1024;
export const ADMIN_BODY_LIMIT = 16 * 1024 * 1024;

export function trustedClientIp(req: Request, trustedProxy: string | undefined): string | null {
  if (trustedProxy !== "cloudflare") return null;
  const ip = getTrustedSupabaseClientIp(req);
  if (!ip) return null;
  try {
    return ip.includes(":")
      ? new URL(`http://[${ip}]`).hostname.slice(1, -1)
      : ip.split(".").map((part) => String(Number(part))).join(".");
  } catch { return null; }
}

export function rateLimits(ip: string, email?: string) {
  const common = { windowSeconds: 3600 };
  return email === undefined
    ? [
      { ...common, endpoint: "send-free-ebook-global", identityKey: "global", limit: 120 },
      { ...common, endpoint: "send-free-ebook-ip", identityKey: ip, limit: 6 },
    ]
    : [{ ...common, endpoint: "send-free-ebook-recipient", identityKey: email.trim().toLowerCase(), limit: 6 }];
}

export async function readBoundedJson(req: Request, maxBytes: number): Promise<unknown> {
  const length = req.headers.get("content-length");
  if (length && (!/^\d+$/.test(length) || Number(length) > maxBytes)) throw new Error("too_large");
  if (!req.body) throw new Error("invalid_json");
  const reader = req.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.length;
      if (total > maxBytes) { await reader.cancel(); throw new Error("too_large"); }
      chunks.push(value);
    }
  } finally { reader.releaseLock(); }
  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length; }
  try { return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes)); }
  catch { throw new Error("invalid_json"); }
}

export function validPayload(value: unknown, admin: boolean): boolean {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const payload = value as Record<string, unknown>;
  if (payload.register_lead !== undefined && typeof payload.register_lead !== "boolean") return false;
  if (payload.registration_consent !== undefined && typeof payload.registration_consent !== "boolean") return false;
  if (payload.register_lead === true && (admin || payload.public_purpose !== "free_ebook" || payload.registration_consent !== true)) return false;
  if (payload.register_lead === true && (typeof payload.operation_id !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(payload.operation_id) || payload.consent_version !== "ebook-delivery-v1")) return false;
  const limits: Record<string, number> = { to: 254, client_name: 200, subject: 500, body: admin ? 100000 : 6000, public_purpose: 40, appointment_date: 200, appointment_time: 100, phone: 15 };
  for (const [key, max] of Object.entries(limits)) {
    if (payload[key] !== undefined && (typeof payload[key] !== "string" || (payload[key] as string).length > max)) return false;
  }
  if (typeof payload.to !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.to.trim())) return false;
  if (payload.register_lead === true && !/^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test((payload.to as string).trim())) return false;
  if (payload.register_lead === true && (typeof payload.phone !== "string" || !/^[0-9]{10,15}$/.test(payload.phone.trim()))) return false;
  if (payload.attachments !== undefined) {
    if (!Array.isArray(payload.attachments) || (!admin && payload.attachments.length > 0) || payload.attachments.length > 8) return false;
    if (!payload.attachments.every((item: unknown) => item && typeof item === "object" && !Array.isArray(item) && typeof (item as Record<string, unknown>).filename === "string" && typeof (item as Record<string, unknown>).content === "string")) return false;
  }
  return true;
}


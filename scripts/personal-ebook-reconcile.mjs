// Local fixture tool only. Never print input, credentials, RPC responses or exceptions.
import { createHmac } from 'node:crypto';
import { pathToFileURL } from 'node:url';

const ref = (value, prefix) => typeof value === 'string' && new RegExp(`^${prefix}-[0-9]{1,12}$`).test(value);
const hash = (secret, purpose, value) => createHmac('sha256', secret).update(`${purpose}|${value}`).digest('hex');

export async function reconcile(input, config, request = fetch) {
  const url = new URL(config.url);
  if (url.protocol !== 'http:' || url.hostname !== '127.0.0.1' || !url.port || url.username || url.password || url.pathname !== '/' || url.search || url.hash) throw Error('configuration');
  if (!config.key || !config.secret?.trim() || !input || typeof input !== 'object') throw Error('input');
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(input.operationId ?? '') || typeof input.email !== 'string' || typeof input.name !== 'string') throw Error('input');
  const email = input.email.trim().toLowerCase(), name = input.name.trim();
  if (!email || email.length > 254 || name.length > 200 || !ref(input.actorRef, 'OP') || !ref(input.caseRef, 'CASE')) throw Error('input');
  const emailHash = hash(config.secret, 'recipient', email);
  const rpc = async (method, body) => {
    const response = await request(`${url.origin}/rest/v1/rpc/${method}`, {
      method: 'POST', headers: { apikey: config.key, authorization: `Bearer ${config.key}`, 'content-type': 'application/json' },
      body: JSON.stringify(body), signal: AbortSignal.timeout(10000), redirect: 'error',
    });
    if (!response.ok) throw Error('rpc');
    return response.json();
  };
  const rows = await rpc('review_personal_ebook_unknown', { p_operation_id: input.operationId, p_email_hash: emailHash });
  if (!Array.isArray(rows) || rows.length !== 1 || rows[0].status !== 'unknown' || rows[0].consent_version !== 'ebook-delivery-v1') throw Error('not eligible');
  const payload = Buffer.from(JSON.stringify([email, name, rows[0].consent_version]), 'utf8').toString('hex');
  const payloadHash = hash(config.secret, 'payload', payload);
  if (payloadHash !== rows[0].payload_hash) throw Error('identity mismatch');
  if (input.apply !== true) return { result: 'reviewed', status: 'unknown' };
  const sent = input.outcome === 'sent', rejected = input.outcome === 'rejected';
  if ((!sent && !rejected) || input.evidenceVerified !== true || input.noActiveWorker !== true ||
      input.evidenceType !== (sent ? 'provider_acceptance' : 'provider_non_acceptance') ||
      (sent && (typeof input.providerId !== 'string' || !input.providerId || input.providerId.length > 200)) ||
      (rejected && input.providerId != null)) throw Error('attestation');
  const result = await rpc('audit_reconcile_personal_ebook', {
    p_operation_id: input.operationId, p_email_hash: emailHash, p_payload_hash: payloadHash,
    p_status: input.outcome, p_provider_id: sent ? input.providerId : null,
    p_email: sent ? email : null, p_name: sent ? name : null,
    p_actor_ref: input.actorRef, p_case_ref: input.caseRef, p_evidence_type: input.evidenceType,
    p_evidence_verified: true, p_no_active_worker: true,
  });
  if (result !== true) throw Error('not reconciled');
  return { result: 'reconciled', status: input.outcome };
}

async function main() {
  if (process.stdin.isTTY) throw Error('stdin must be private');
  let body = '';
  for await (const chunk of process.stdin) {
    body += chunk;
    if (Buffer.byteLength(body) > 8192) throw Error('input too large');
  }
  return reconcile(JSON.parse(body), { url: process.env.EBOOK_LOCAL_RPC_URL, key: process.env.EBOOK_LOCAL_SERVICE_KEY, secret: process.env.PERSONAL_EBOOK_HMAC_SECRET });
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().then((result) => console.log(JSON.stringify(result))).catch(() => { console.error('Reconciliacao nao concluida; nao reenviar automaticamente.'); process.exitCode = 1; });
}

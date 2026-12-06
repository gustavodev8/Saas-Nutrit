import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { createRequire } from 'node:module';
import { dirname } from 'node:path';
const require = createRequire(import.meta.url);
const viteRequire = createRequire(require.resolve('vite'));
const { build } = viteRequire(require.resolve('esbuild', { paths: [dirname(require.resolve('vite'))] }));
const bundle = await build({ entryPoints: ['supabase/functions/send-free-ebook/index.ts'], bundle: true, write: false, format: 'esm', platform: 'node', plugins: [{ name: 'fixture', setup(builder) {
  builder.onResolve({ filter: /^https:\/\/deno\.land\/std@0\.168\.0\/http\/server\.ts$/ }, () => ({ path: 'serve', namespace: 'fixture' }));
  builder.onLoad({ filter: /.*/, namespace: 'fixture' }, () => ({ contents: 'export const serve = (handler) => { globalThis.__ebookHandler = handler; };', loader: 'js' }));
  builder.onLoad({ filter: /send-free-ebook[\\/]ebookSource\.ts$/ }, () => ({ contents: 'export async function loadFreeEbook() { return Deno.readFile("fixture"); }', loader: 'ts' }));
} }] });
const pdf = await readFile('supabase/functions/send-free-ebook/ebook-natal.pdf');
const env = { SITE_URL: 'https://site.example', SUPABASE_URL: 'https://supabase.invalid', SUPABASE_SERVICE_ROLE_KEY: 'fixture', SUPABASE_ANON_KEY: 'anon', SAAS_RATE_LIMIT_HMAC_SECRET: 'fixture-rate', PERSONAL_EBOOK_HMAC_SECRET: 'fixture-ebook', SEND_MATERIAL_TRUSTED_PROXY: 'cloudflare', RESEND_API_KEY: 'fixture-resend' };
globalThis.Deno = { env: { get: key => env[key] }, readFile: async () => pdf };
await import(`data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].contents).toString('base64')}`);
const request = (body, headers = {}) => globalThis.__ebookHandler(new Request('https://function.invalid', { method: 'POST', headers: { origin: 'https://site.example', 'cf-connecting-ip': '192.0.2.10', 'content-type': 'application/json', ...headers }, body: JSON.stringify(body) }));
const payload = { to: 'test@example.com', client_name: 'Ana', public_purpose: 'free_ebook', register_lead: true, registration_consent: true, consent_version: 'ebook-delivery-v1', operation_id: '11111111-1111-4111-8111-111111111111' };

test('isolated endpoint sends fixed PDF and retries without a second send', async () => {
  let state, sends = 0; const limits = [];
  globalThis.fetch = async (url, init) => {
    const target = String(url), body = JSON.parse(init.body);
    if (target.includes('consume_public_rate_limit')) { limits.push(body.p_endpoint); return Response.json(true); }
    if (target.includes('reserve_personal_free_ebook')) { if (!state) { state = 'pending'; return Response.json('reserved'); } return Response.json(state); }
    if (target.includes('finalize_personal_free_ebook')) { state = body.p_status; return Response.json(true); }
    if (target.includes('api.resend.com')) { sends++; assert.deepEqual(Buffer.from(body.attachments[0].content, 'base64'), pdf); assert.equal(init.headers['Idempotency-Key'], `personal-ebook/${payload.operation_id}`); return Response.json({ id: 'fixture-provider' }); }
    throw Error('unexpected request');
  };
  assert.equal((await request(payload)).status, 200);
  assert.equal((await request(payload)).status, 200);
  assert.equal(sends, 1);
  assert.deepEqual(limits.slice(0, 3), ['send-free-ebook-global', 'send-free-ebook-ip', 'send-free-ebook-recipient']);
});
test('booking, admin, no consent and arbitrary attachments cannot use new endpoint', async () => {
  let sends = 0;
  globalThis.fetch = async (url) => { if (String(url).includes('consume_public_rate_limit')) return Response.json(true); sends++; throw Error('unexpected request'); };
  assert.equal((await request({ to: 'test@example.com', public_purpose: 'free_booking_confirmation' })).status, 400);
  assert.equal((await request(payload, { authorization: 'Bearer admin-token' })).status, 403);
  assert.equal((await request({ ...payload, registration_consent: false })).status, 400);
  assert.equal((await request({ ...payload, attachments: [{ filename: 'x', content: 'eA==' }] })).status, 400);
  assert.equal(sends, 0);
});
test('unknown provider result fails closed and never retries delivery', async () => {
  let state, sends = 0;
  globalThis.fetch = async (url, init) => {
    const target = String(url);
    if (target.includes('consume_public_rate_limit')) return Response.json(true);
    if (target.includes('reserve_personal_free_ebook')) { if (!state) { state = 'pending'; return Response.json('reserved'); } return Response.json(state); }
    if (target.includes('finalize_personal_free_ebook')) { state = JSON.parse(init.body).p_status; return Response.json(true); }
    if (target.includes('api.resend.com')) { sends++; throw Error('fixture failure'); }
    throw Error('unexpected request');
  };
  assert.equal((await request(payload)).status, 503);
  assert.equal(state, 'unknown');
  assert.equal((await request(payload)).status, 409);
  assert.equal(sends, 1);
});

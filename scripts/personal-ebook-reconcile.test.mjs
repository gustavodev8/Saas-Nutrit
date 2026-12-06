import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { reconcile } from './personal-ebook-reconcile.mjs';

const secret = 'fixture-secret', email = 'fixture@example.invalid', name = 'Fixture';
const signature = (purpose, value) => createHmac('sha256', secret).update(`${purpose}|${value}`).digest('hex');
const payload = Buffer.from(JSON.stringify([email, name, 'ebook-delivery-v1'])).toString('hex');
const row = { status: 'unknown', payload_hash: signature('payload', payload), consent_version: 'ebook-delivery-v1' };
const config = { url: 'http://127.0.0.1:9999/', key: 'fixture-service-key', secret };
const input = { operationId: '11111111-1111-4111-8111-111111111111', email, name, actorRef: 'OP-1', caseRef: 'CASE-1' };

test('review is read-only and emits no identity or secret', async () => {
  let calls = 0;
  const result = await reconcile(input, config, async (url, options) => {
    calls++; assert.match(url, /review_personal_ebook_unknown$/);
    assert.equal(JSON.parse(options.body).p_email_hash, signature('recipient', email));
    return Response.json([row]);
  });
  assert.deepEqual(result, { result: 'reviewed', status: 'unknown' });
  assert.equal(calls, 1);
  assert.ok(!JSON.stringify(result).includes(email));
  assert.ok(!JSON.stringify(result).includes(secret));
});
test('explicit evidence and matching payload required before mutation', async () => {
  let writes = 0;
  const rpc = async (url, options) => {
    if (url.endsWith('review_personal_ebook_unknown')) return Response.json([row]);
    writes++; const body = JSON.parse(options.body);
    assert.equal(body.p_email, null); assert.equal(body.p_evidence_type, 'provider_non_acceptance');
    return Response.json(true);
  };
  await assert.rejects(reconcile({ ...input, name: 'wrong', apply: true }, config, rpc));
  await assert.rejects(reconcile({ ...input, apply: true, outcome: 'rejected' }, config, rpc));
  await assert.rejects(reconcile({ ...input, apply: true, outcome: 'rejected', evidenceVerified: true, noActiveWorker: true, evidenceType: 'provider_acceptance' }, config, rpc));
  assert.equal(writes, 0);
  assert.deepEqual(await reconcile({ ...input, apply: true, outcome: 'rejected', evidenceVerified: true, noActiveWorker: true, evidenceType: 'provider_non_acceptance' }, config, rpc), { result: 'reconciled', status: 'rejected' });
  assert.equal(writes, 1);
});
test('accepted outcome supplies identity only to local RPC and rejects stale result', async () => {
  const accepted = { ...input, apply: true, outcome: 'sent', evidenceVerified: true, noActiveWorker: true, evidenceType: 'provider_acceptance', providerId: 'provider-fixture' };
  const rpc = async (url, options) => {
    if (url.endsWith('review_personal_ebook_unknown')) return Response.json([row]);
    const body = JSON.parse(options.body); assert.equal(body.p_email, email); assert.equal(body.p_name, name);
    return Response.json(false);
  };
  await assert.rejects(reconcile(accepted, config, rpc));
  await assert.rejects(reconcile(accepted, { ...config, url: 'https://example.invalid/' }, rpc));
  await assert.rejects(reconcile({ ...accepted, caseRef: 'email@example.invalid' }, config, rpc));
});
test('CLI failure never prints input or credentials', () => {
  const result = spawnSync(process.execPath, ['scripts/personal-ebook-reconcile.mjs'], {
    input: JSON.stringify(input), encoding: 'utf8',
    env: { ...process.env, EBOOK_LOCAL_RPC_URL: 'https://example.invalid/', EBOOK_LOCAL_SERVICE_KEY: config.key, PERSONAL_EBOOK_HMAC_SECRET: secret },
  });
  assert.equal(result.status, 1);
  for (const sensitive of [email, name, secret, config.key]) assert.ok(!(result.stdout + result.stderr).includes(sensitive));
});

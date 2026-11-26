import assert from 'node:assert/strict';
import { test } from 'node:test';
import { binaryMetrics, eyeAspectRatio } from '../lib/lab-math';
import { retrieve } from '../lib/assistant-knowledge';
import { contactSchema } from '../lib/contact-schema';
import { RequestError, safeJSON } from '../lib/server-guards';
import { POST as sendMessage } from '../app/api/contact/route';
import { POST as askQuestion } from '../app/api/assistant/route';

const contact = {
  name: 'Jane Doe',
  email: 'recruiter@example.com',
  company: 'Example Labs',
  inquiry: 'AI Research Collaboration',
  subject: 'Applied AI',
  message: 'I would like to discuss applied AI research.',
  website: '',
};
const req = (body: unknown, path = '/api/test', origin = 'https://portfolio.test') =>
  new Request('https://portfolio.test' + path, {
    method: 'POST',
    headers: { Origin: origin, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

test('confusion-matrix metrics use the expected denominators', () => {
  assert.deepEqual(binaryMetrics(8, 2, 2, 8), { precision: 0.8, recall: 0.8, f1: 0.8, accuracy: 0.8 });
  assert.deepEqual(binaryMetrics(0, 0, 0, 0), { precision: 0, recall: 0, f1: 0, accuracy: 0 });
  assert.equal(eyeAspectRatio(9, 11, 40), 0.25);
  assert.equal(eyeAspectRatio(9, 11, 0), 0);
});

test('portfolio retrieval resolves project and résumé questions and abstains on unknown topics', () => {
  assert.equal(retrieve('Explain VeriAI')[0].href, '/projects/veriai');
  assert.equal(retrieve('Where can I download the résumé?')[0].href, '/resume');
  assert.equal(
    retrieve('Who won the world cup?').some((x) => x.title === 'Selected projects'),
    false,
  );
  assert.equal(retrieve('How tall is Mount Everest?').length, 0);
});

test('contact schema catches spam traps, invalid email and header newlines', () => {
  assert.equal(contactSchema.safeParse(contact).success, true);
  for (const changes of [
    { website: 'spam' },
    { email: 'invalid' },
    { subject: 'Header\nInjected' },
    { message: 'a' },
  ]) {
    assert.equal(contactSchema.safeParse({ ...contact, ...changes }).success, false);
  }
});

test('same-origin, size and rate policies are enforced before integrations', async () => {
  await assert.rejects(
    safeJSON(req({}, '/api/test', 'https://external.test'), 'origin', 1, 100),
    (e: unknown) => e instanceof RequestError && e.status === 403,
  );
  await assert.rejects(
    safeJSON(req({ text: 'hello there' }), 'size', 1, 5),
    (e: unknown) => e instanceof RequestError && e.status === 413,
  );
  await safeJSON(req({}), 'rate-unit', 1, 10);
  await assert.rejects(
    safeJSON(req({}), 'rate-unit', 1, 10),
    (e: unknown) => e instanceof RequestError && e.status === 429,
  );
});

test('contact success requires acceptance by the provider', async () => {
  const previousKey = process.env.RESEND_API_KEY;
  const previousFrom = process.env.CONTACT_FROM;
  delete process.env.RESEND_API_KEY;
  delete process.env.CONTACT_FROM;
  try {
    assert.equal((await sendMessage(req(contact, '/api/contact'))).status, 503);
    process.env.RESEND_API_KEY = 're_unit_test';
    process.env.CONTACT_FROM = 'Portfolio <contact@example.com>';
    let status = 422;
    const originalFetch = globalThis.fetch;
    globalThis.fetch = async (_url, init) => {
      assert.equal(new Headers(init?.headers).get('Authorization'), 'Bearer re_unit_test');
      assert.equal(JSON.parse(String(init?.body)).reply_to, contact.email);
      return Response.json(status === 200 ? { id: 'test-id' } : { error: 'rejected' }, { status });
    };
    try {
      assert.equal((await sendMessage(req(contact, '/api/contact'))).status, 502);
      status = 200;
      const response = await sendMessage(req(contact, '/api/contact'));
      assert.equal(response.status, 200);
      assert.deepEqual(await response.json(), { accepted: true });
    } finally {
      globalThis.fetch = originalFetch;
    }
  } finally {
    if (previousKey === undefined) delete process.env.RESEND_API_KEY;
    else process.env.RESEND_API_KEY = previousKey;
    if (previousFrom === undefined) delete process.env.CONTACT_FROM;
    else process.env.CONTACT_FROM = previousFrom;
  }
});

test('the assistant returns linked FAQ data with no API key', async () => {
  const prior = process.env.GEMINI_API_KEY;
  delete process.env.GEMINI_API_KEY;
  try {
    const answer = await askQuestion(req({ question: 'Explain VeriAI' }, '/api/assistant'));
    assert.equal(answer.status, 200);
    const result = await answer.json();
    assert.equal(result.mode, 'faq');
    assert.match(result.text, /atomic claims/);
    assert.equal(result.sources[0].href, '/projects/veriai');
  } finally {
    if (prior !== undefined) process.env.GEMINI_API_KEY = prior;
  }
});

test('the configured assistant streams text and links from retrieved portfolio sources', async () => {
  const key = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_MODEL;
  const original = globalThis.fetch;
  process.env.GEMINI_API_KEY = 'unit-test-gemini-key';
  process.env.GEMINI_MODEL = 'gemini-test';
  try {
    globalThis.fetch = async (url, init) => {
      assert.ok(String(url).endsWith('gemini-test:streamGenerateContent?alt=sse'));
      assert.match(String(init?.body), /PUBLIC_PROFILE/);
      const packet = (text: string, thought = false) =>
        'data: ' +
        JSON.stringify({ candidates: [{ content: { parts: [{ text, thought }] } }] }) +
        '\n\n';
      return new Response(packet('internal', true) + packet('VeriAI ') + packet('checks claims.'), {
        headers: { 'Content-Type': 'text/event-stream' },
      });
    };
    const response = await askQuestion(req({ question: 'Explain VeriAI' }, '/api/assistant'));
    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-type') ?? '', /ndjson/);
    const packets = (await response.text())
      .trim()
      .split('\n')
      .map((line) => JSON.parse(line));
    assert.equal(packets[0].sources[0].href, '/projects/veriai');
    assert.equal(
      packets
        .slice(1)
        .map((p) => p.text)
        .join(''),
      'VeriAI checks claims.',
    );
  } finally {
    globalThis.fetch = original;
    if (key === undefined) delete process.env.GEMINI_API_KEY;
    else process.env.GEMINI_API_KEY = key;
    if (model === undefined) delete process.env.GEMINI_MODEL;
    else process.env.GEMINI_MODEL = model;
  }
});

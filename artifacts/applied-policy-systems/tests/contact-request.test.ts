import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DeliveryNotConfirmedError,
  postContactForm,
  type ContactFormPayload,
} from '../src/components/contactRequest.ts';

const payload: ContactFormPayload = {
  name: 'Test Person',
  email: 'person@example.gov',
  organization: 'Example Agency',
  message: 'A test message',
  turnstileToken: 'test-token',
};

test('contact form sends one validated request and accepts a successful response', async () => {
  let calls = 0;
  let requestBody: unknown;
  const fetcher: typeof fetch = async (_input, init) => {
    calls += 1;
    requestBody = JSON.parse(String(init?.body));
    return new Response(null, { status: 200 });
  };

  await postContactForm('/api/contact', payload, fetcher, 100);

  assert.equal(calls, 1);
  assert.deepEqual(requestBody, payload);
});

test('contact form treats a server failure as unconfirmed instead of retrying', async () => {
  let calls = 0;
  const fetcher: typeof fetch = async () => {
    calls += 1;
    return new Response(JSON.stringify({ message: 'Email delivery failed' }), { status: 502 });
  };

  await assert.rejects(
    postContactForm('/api/contact', payload, fetcher, 100),
    DeliveryNotConfirmedError,
  );
  assert.equal(calls, 1);
});

test('contact form bounds a stalled request and reports uncertain delivery', async () => {
  let calls = 0;
  const fetcher: typeof fetch = async () => {
    calls += 1;
    return new Promise<Response>(() => {});
  };

  await assert.rejects(
    postContactForm('/api/contact', payload, fetcher, 5),
    DeliveryNotConfirmedError,
  );
  assert.equal(calls, 1);
});

test('contact form preserves an explicit client rejection message', async () => {
  const fetcher: typeof fetch = async () => new Response(
    JSON.stringify({ message: 'Complete fresh verification.' }),
    { status: 400 },
  );

  await assert.rejects(
    postContactForm('/api/contact', payload, fetcher, 100),
    /Complete fresh verification/,
  );
});

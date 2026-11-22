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
    assert.equal(init?.redirect, 'error');
    return Response.json({ success: true });
  };

  await postContactForm('/api/contact', payload, fetcher, 100);

  assert.equal(calls, 1);
  assert.deepEqual(requestBody, payload);
});

test('contact form does not mistake a successful HTTP status for email acceptance', async () => {
  for (const reply of [
    () => new Response('<html>The contact API is not mounted</html>'),
    () => new Response(null, { status: 204 }),
    () => Response.json({ success: false }),
  ]) {
    await assert.rejects(postContactForm('/api/contact', payload, async () => reply()), DeliveryNotConfirmedError);
  }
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

test('contact form can tell a definite verification outage from uncertain delivery', async () => {
  const fetcher: typeof fetch = async () => Response.json(
    { success: false, delivery: 'not_sent', message: 'Bot verification is unavailable.' },
    { status: 503 },
  );
  await assert.rejects(postContactForm('/api/contact', payload, fetcher), (error: unknown) => {
    assert.ok(error instanceof Error);
    assert.ok(!(error instanceof DeliveryNotConfirmedError));
    assert.equal(error.message, 'Bot verification is unavailable.');
    return true;
  });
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

test('contact form also times out while waiting for the acceptance response body', async () => {
  const fetcher: typeof fetch = async () => new Response(new ReadableStream());
  await assert.rejects(postContactForm('/api/contact', payload, fetcher, 20), DeliveryNotConfirmedError);
});

test('contact form preserves an explicit client rejection message', async () => {
  const fetcher: typeof fetch = async () => new Response(
    JSON.stringify({ success: false, message: 'Complete fresh verification.' }),
    { status: 400 },
  );

  await assert.rejects(
    postContactForm('/api/contact', payload, fetcher, 100),
    /Complete fresh verification/,
  );
});

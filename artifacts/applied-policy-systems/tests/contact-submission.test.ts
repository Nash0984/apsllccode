import assert from 'node:assert/strict';
import test from 'node:test';
import { submitContactRequest } from '../src/services/contactSubmission.ts';

const url = '/api/contact';
const payload = { name: 'Example', email: 'person@example.org', organization: 'Example', message: 'Synthetic only' };

test('contact submission sends one request and accepts an acknowledged success', async () => {
  let calls = 0;
  const result = await submitContactRequest(url, payload, 100, async (requestUrl, init) => {
    calls += 1;
    assert.equal(requestUrl, url);
    assert.equal(init?.method, 'POST');
    assert.deepEqual(JSON.parse(String(init?.body)), payload);
    assert.ok(init?.signal instanceof AbortSignal);
    return Response.json({ success: true });
  });

  assert.deepEqual(result, { kind: 'sent' });
  assert.equal(calls, 1);
});

test('contact success requires an explicit server acknowledgement', async () => {
  assert.deepEqual(
    await submitContactRequest(url, payload, 100, async () => Response.json({})),
    { kind: 'unconfirmed' },
  );
});

test('contact rejection returns the server message without a retry', async () => {
  let calls = 0;
  const result = await submitContactRequest(url, payload, 100, async () => {
    calls += 1;
    return Response.json({ message: 'Please complete verification.' }, { status: 403 });
  });

  assert.deepEqual(result, { kind: 'rejected', message: 'Please complete verification.' });
  assert.equal(calls, 1);
});

test('contact server errors and lost acknowledgements remain unconfirmed', async () => {
  for (const fetchRequest of [
    async () => Response.json({ message: 'Private provider details' }, { status: 502 }),
    async () => { throw new TypeError('Network disconnected'); },
  ]) {
    assert.deepEqual(
      await submitContactRequest(url, payload, 100, fetchRequest),
      { kind: 'unconfirmed' },
    );
  }
});

test('contact timeout aborts the request and reports delivery as unconfirmed', async () => {
  let requestSignal: AbortSignal | undefined;
  const result = await submitContactRequest(url, payload, 5, async (_requestUrl, init) => {
    requestSignal = init?.signal ?? undefined;
    return await new Promise<Response>((_resolve, reject) => {
      requestSignal?.addEventListener('abort', () => reject(new DOMException('Aborted', 'AbortError')), { once: true });
    });
  });

  assert.equal(requestSignal?.aborted, true);
  assert.deepEqual(result, { kind: 'unconfirmed' });
});

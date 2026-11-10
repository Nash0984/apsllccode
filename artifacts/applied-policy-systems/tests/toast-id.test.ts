import test from 'node:test';
import assert from 'node:assert';
import { newToastId } from '../src/context/toastId.ts';

test('newToastId', async (t) => {
  await t.test('returns an RFC 4122 version 4 UUID', () => {
    assert.match(newToastId(), /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
  });

  await t.test('returns a different ID for each of 1,000 toasts', () => {
    const ids = new Set(Array.from({ length: 1000 }, () => newToastId()));
    assert.strictEqual(ids.size, 1000);
  });
});

import test from 'node:test';
import assert from 'node:assert';
import { onRequestPost } from '../functions/api/chat.ts';

test('chat API endpoint', async (t) => {
  await t.test('returns 500 error if GEMINI_API_KEY is missing', async () => {
    const mockContext = {
      env: {},
      request: new Request('http://localhost/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ message: 'Hello' })
      })
    };

    const response = await onRequestPost(mockContext);

    assert.strictEqual(response.status, 500);
    const data = await response.json();
    assert.strictEqual(data.error, "GEMINI_API_KEY is missing from server environment");
  });

  await t.test('returns 400 for invalid JSON body', async () => {
    const mockContext = {
      env: { GEMINI_API_KEY: 'test-key' },
      request: new Request('http://localhost/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: 'invalid-json'
      })
    };

    const response = await onRequestPost(mockContext);
    assert.strictEqual(response.status, 400);
    const data = await response.json();
    assert.strictEqual(data.error, "Invalid input schema");
  });

  await t.test('returns 400 for missing message in JSON body', async () => {
    const mockContext = {
      env: { GEMINI_API_KEY: 'test-key' },
      request: new Request('http://localhost/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({})
      })
    };

    const response = await onRequestPost(mockContext);
    assert.strictEqual(response.status, 400);
    const data = await response.json();
    assert.strictEqual(data.error, "Invalid input schema");
  });

  await t.test('returns 500 when GoogleGenAI client throws', async () => {
    const originalFetch = globalThis.fetch;
    // Mock fetch to simulate Google Gen AI API failure
    globalThis.fetch = async () => { throw new Error('Simulated network error'); };

    try {
      const mockContext = {
        env: { GEMINI_API_KEY: 'test-key' },
        request: new Request('http://localhost/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: 'Hello' })
        })
      };

      // Suppress console.error during the test to keep output clean
      const originalConsoleError = console.error;
      console.error = () => {};

      const response = await onRequestPost(mockContext);

      console.error = originalConsoleError;

      assert.strictEqual(response.status, 500);
      const data = await response.json();
      assert.strictEqual(data.error, "Internal Server Error");
      assert.strictEqual(data.details, "Simulated network error");

    } finally {
      globalThis.fetch = originalFetch;
    }
  });
});

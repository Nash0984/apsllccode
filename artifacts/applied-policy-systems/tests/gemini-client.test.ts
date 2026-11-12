import test from "node:test";
import assert from "node:assert";
import {
  analyzeAuditTrail,
  clearFormalLogicCache,
  evaluateDocument,
  extractFormalLogic,
  getConversationalResponse,
  routePolicyQuery,
} from "../src/services/gemini.ts";

const originalFetch = globalThis.fetch;

function stubFetch(handler: (url: string, init?: RequestInit) => Response | Promise<Response>) {
  let calls = 0;
  globalThis.fetch = (async (url: string | URL | Request, init?: RequestInit) => {
    calls += 1;
    return handler(String(url), init);
  }) as typeof fetch;
  return () => calls;
}

const jsonResponse = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });

test("evaluateDocument", async (t) => {
  t.afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  await t.test("throws the error field the API returns", async () => {
    stubFetch(() => jsonResponse({ error: "Document evaluation failed" }, 500));
    await assert.rejects(
      evaluateDocument({ mimeType: "text/plain", data: "x" }, "policy-1"),
      { message: "Document evaluation failed" },
    );
  });

  await t.test("falls back to a default message when the API sends none", async () => {
    stubFetch(() => jsonResponse({}, 500));
    await assert.rejects(
      evaluateDocument({ mimeType: "text/plain", data: "x" }, "policy-1"),
      { message: "Evaluation failed" },
    );
  });

  await t.test("posts the file, policy and default persona", async () => {
    stubFetch((url, init) => {
      assert.strictEqual(url, "/api/ai/evaluate");
      assert.strictEqual(init?.method, "POST");
      assert.deepStrictEqual(JSON.parse(String(init?.body)), {
        fileData: { mimeType: "text/plain", data: "x" },
        policyId: "policy-1",
        persona: "worker",
      });
      return jsonResponse({ status: "ok" });
    });
    assert.deepStrictEqual(await evaluateDocument({ mimeType: "text/plain", data: "x" }, "policy-1"), {
      status: "ok",
    });
  });
});

test("extractFormalLogic", async (t) => {
  t.afterEach(() => {
    globalThis.fetch = originalFetch;
    clearFormalLogicCache();
  });

  await t.test("reuses one request for the same statutory text", async () => {
    const calls = stubFetch(() => jsonResponse({ formalLogic: "(assert true)", jsonSchema: {} }));
    const [a, b] = await Promise.all([extractFormalLogic("cache-hit"), extractFormalLogic("cache-hit")]);
    assert.strictEqual(a, b);
    assert.strictEqual(calls(), 1);
  });

  await t.test("evicts a failed request so the next call retries", async () => {
    let fail = true;
    const calls = stubFetch(() =>
      fail ? jsonResponse({ error: "busy" }, 503) : jsonResponse({ formalLogic: "(assert true)", jsonSchema: {} }),
    );
    await assert.rejects(extractFormalLogic("retry-me"), { message: "busy" });
    fail = false;
    const result = await extractFormalLogic("retry-me");
    assert.strictEqual(result.formalLogic, "(assert true)");
    assert.strictEqual(calls(), 2);
  });

  await t.test("treats whitespace variants as the same text", async () => {
    const calls = stubFetch(() => jsonResponse({ formalLogic: "(assert true)", jsonSchema: {} }));
    await extractFormalLogic("same statute");
    await extractFormalLogic("  same statute\n");
    assert.strictEqual(calls(), 1);
  });

  await t.test("falls back to a default message for a non-JSON error body", async () => {
    stubFetch(() => new Response("<html>502</html>", { status: 502 }));
    await assert.rejects(extractFormalLogic("bad gateway"), { message: "Logic extraction failed" });
  });

  await t.test("keeps at most 20 entries", async () => {
    const calls = stubFetch(() => jsonResponse({ formalLogic: "(assert true)", jsonSchema: {} }));
    for (let i = 0; i <= 20; i++) await extractFormalLogic(`statute ${i}`);
    await extractFormalLogic("statute 0");
    assert.strictEqual(calls(), 22);
  });
});

const HTTP_UNAVAILABLE = 503;

test("routePolicyQuery", async (t) => {
  t.afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  await t.test("returns the routed node", async () => {
    stubFetch((url, init) => {
      assert.strictEqual(url, "/api/ai/route");
      assert.deepStrictEqual(JSON.parse(String(init?.body)), { userMessage: "income", availableNodes: "A-1" });
      return jsonResponse({ message: "A-1" });
    });
    assert.deepStrictEqual(await routePolicyQuery("income", "A-1"), { message: "A-1" });
  });

  await t.test("distinguishes service failure from an unmatched question", async () => {
    stubFetch(() => jsonResponse({ error: "AI service not configured" }, HTTP_UNAVAILABLE));
    await assert.rejects(routePolicyQuery("income"), { message: "AI service not configured" });
  });
});

test("getConversationalResponse", async (t) => {
  t.afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  await t.test("returns the reply text and sends the history", async () => {
    const history = [{ role: "user" as const, parts: [{ text: "first" }] }];
    stubFetch((url, init) => {
      assert.strictEqual(url, "/api/ai/chat-detailed");
      assert.deepStrictEqual(JSON.parse(String(init?.body)), { message: "second", history });
      return jsonResponse({ reply: "An answer." });
    });
    assert.strictEqual(await getConversationalResponse("second", history), "An answer.");
  });

  await t.test("returns a fixed message when the API fails", async () => {
    stubFetch(() => jsonResponse({}, HTTP_UNAVAILABLE));
    assert.strictEqual(
      await getConversationalResponse("hi"),
      "Error communicating with the conversational agent backend.",
    );
  });
});

test("analyzeAuditTrail", async (t) => {
  t.afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  await t.test("returns the integrity report", async () => {
    const report = { hasConflicts: false, conflicts: [] };
    stubFetch((url) => {
      assert.strictEqual(url, "/api/ai/analyze-audit");
      return jsonResponse(report);
    });
    assert.deepStrictEqual(await analyzeAuditTrail([]), report);
  });

  await t.test("throws the error field the API returns", async () => {
    stubFetch(() => jsonResponse({ error: "Audit analysis failed" }, HTTP_UNAVAILABLE));
    await assert.rejects(analyzeAuditTrail([]), { message: "Audit analysis failed" });
  });

  await t.test("falls back to a default message when the API sends none", async () => {
    stubFetch(() => jsonResponse({}, HTTP_UNAVAILABLE));
    await assert.rejects(analyzeAuditTrail([]), { message: "Audit analysis failed" });
  });
});

test("error bodies that are not JSON", async (t) => {
  t.afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  await t.test("evaluateDocument and analyzeAuditTrail fall back to their default messages", async () => {
    stubFetch(() => new Response("<html>502</html>", { status: 502 }));
    await assert.rejects(evaluateDocument({ mimeType: "image/png", data: "x" }, "p"), { message: "Evaluation failed" });
    await assert.rejects(analyzeAuditTrail([]), { message: "Audit analysis failed" });
  });
});

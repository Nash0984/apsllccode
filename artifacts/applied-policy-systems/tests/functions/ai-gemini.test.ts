import test from "node:test";
import assert from "node:assert";
import * as evaluate from "../../functions/api/ai/evaluate.ts";
import * as route from "../../functions/api/ai/route.ts";
import * as extractLogic from "../../functions/api/ai/extract-logic.ts";
import * as analyzeAudit from "../../functions/api/ai/analyze-audit.ts";
import * as chatDetailed from "../../functions/api/ai/chat-detailed.ts";
import { DEFAULT_MODEL } from "../../server/gemini.ts";
import { post } from "../helpers.ts";

// The Gemini SDK calls the global fetch, so these tests stand in for the Gemini API there.
const originalFetch = globalThis.fetch;
const env = { GEMINI_API_KEY: "test-key" };
const HTTP_OK = 200;
const HTTP_SERVER_ERROR = 500;
const TURNS_WITH_NEW_MESSAGE = 3;
const PREVIEW_CHARS = 200;

interface GeminiRequestBody {
  contents: { role?: string; parts: { text?: string; inlineData?: { data: string; mimeType: string } }[] }[];
  systemInstruction?: { parts?: { text: string }[] };
}

interface GeminiCall {
  url: string;
  body: GeminiRequestBody;
}

/** Answers every Gemini request with `text` as the model output, or with an HTTP error. */
function stubGemini(text: string, status = HTTP_OK): GeminiCall[] {
  const calls: GeminiCall[] = [];
  globalThis.fetch = (async (url: string | URL | Request, init?: RequestInit) => {
    calls.push({ url: String(url), body: JSON.parse(String(init?.body)) });
    const body =
      status === HTTP_OK
        ? { candidates: [{ content: { role: "model", parts: [{ text }] } }] }
        : { error: { code: status, message: "upstream failure", status: "INTERNAL" } };
    return new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
  }) as typeof fetch;
  return calls;
}

async function quietly<T>(fn: () => Promise<T>): Promise<T> {
  const originalError = console.error;
  console.error = () => {};
  try {
    return await fn();
  } finally {
    console.error = originalError;
  }
}

const hasText = (haystack: string, needle: string) =>
  assert.ok(haystack.includes(needle), `expected "${needle}" in ${haystack.slice(0, PREVIEW_CHARS)}`);
const lacksText = (haystack: string, needle: string) =>
  assert.ok(!haystack.includes(needle), `did not expect "${needle}"`);

const systemText = (call: GeminiCall) =>
  call.body.systemInstruction?.parts?.map((p) => p.text).join("") ?? "";

const jsonEndpoints = [
  {
    name: "evaluate",
    mod: evaluate,
    valid: { fileData: { mimeType: "image/png", data: "AA==" }, policyId: "earned-income" },
    output: { status: "verified", message: "ok", extractedData: [] },
    error: "Document evaluation failed",
  },
  {
    name: "extract-logic",
    mod: extractLogic,
    valid: { statutoryText: "7 U.S.C. 2014" },
    output: { formalLogic: "(check-sat)", jsonSchema: "{}" },
    error: "Logic extraction failed",
  },
  {
    name: "analyze-audit",
    mod: analyzeAudit,
    valid: { log: [{ timestamp: "2026-11-09T12:00:00Z", type: "Policy Query", details: "Inquiry" }] },
    output: { hasConflicts: false, conflicts: [] },
    error: "Audit analysis failed",
  },
];

jsonEndpoints.forEach(({ name, mod, valid, output, error }) => {
  test(`POST /api/ai/${name} with Gemini`, async (t) => {
    t.afterEach(() => {
      globalThis.fetch = originalFetch;
    });

    await t.test("returns the model JSON with status 200", async () => {
      const calls = stubGemini(JSON.stringify(output));
      const res = await mod.onRequestPost({ request: post(`/api/ai/${name}`, valid), env });
      assert.strictEqual(res.status, HTTP_OK);
      assert.deepStrictEqual(await res.json(), output);
      assert.strictEqual(calls.length, 1);
      hasText(calls[0].url, `/models/${DEFAULT_MODEL}:generateContent`);
    });

    await t.test("uses GEMINI_MODEL when it is set", async () => {
      const calls = stubGemini(JSON.stringify(output));
      await mod.onRequestPost({ request: post(`/api/ai/${name}`, valid), env: { ...env, GEMINI_MODEL: "model-x" } });
      hasText(calls[0].url, "/models/model-x:generateContent");
    });

    await t.test("returns 500 with a fixed message when Gemini fails", async () => {
      stubGemini("", HTTP_SERVER_ERROR);
      const res = await quietly(() => mod.onRequestPost({ request: post(`/api/ai/${name}`, valid), env }));
      assert.strictEqual(res.status, HTTP_SERVER_ERROR);
      assert.deepStrictEqual(await res.json(), { error });
    });

    await t.test("returns 500 when the model output is not JSON", async () => {
      stubGemini("not json");
      const res = await quietly(() => mod.onRequestPost({ request: post(`/api/ai/${name}`, valid), env }));
      assert.strictEqual(res.status, HTTP_SERVER_ERROR);
    });
  });
});

test("POST /api/ai/evaluate prompt", async (t) => {
  t.afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  await t.test("adds the verification rule and the client persona", async () => {
    const calls = stubGemini("{}");
    const body = { fileData: { mimeType: "image/png", data: "AA==" }, policyId: "earned-income", persona: "client" };
    await evaluate.onRequestPost({ request: post("/api/ai/evaluate", body), env });
    const system = systemText(calls[0]);
    hasText(system, "ENFORCE ONTOLOGICAL NODE");
    hasText(system, "GROSS_INCOME");
    hasText(system, "RESIDENT NAVIGATOR");
    assert.deepStrictEqual(calls[0].body.contents[0].parts[1].inlineData, { data: "AA==", mimeType: "image/png" });
  });

  await t.test("skips the rule for an unknown policy id", async () => {
    const calls = stubGemini("{}");
    const body = { fileData: { mimeType: "image/png", data: "AA==" }, policyId: "no-such-rule" };
    await evaluate.onRequestPost({ request: post("/api/ai/evaluate", body), env });
    lacksText(systemText(calls[0]), "ENFORCE ONTOLOGICAL NODE");
  });
});

test("POST /api/ai/route with Gemini", async (t) => {
  t.afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  await t.test("returns the chosen rule node", async () => {
    stubGemini(JSON.stringify({ message: "SNAP-INC-05" }));
    const res = await route.onRequestPost({ request: post("/api/ai/route", { userMessage: "income limits" }), env });
    assert.deepStrictEqual(await res.json(), { message: "SNAP-INC-05" });
  });

  await t.test("lists the nodes the client sends", async () => {
    const calls = stubGemini(JSON.stringify({ message: "A-1" }));
    await route.onRequestPost({
      request: post("/api/ai/route", { userMessage: "q", availableNodes: "A-1, B-2" }),
      env,
    });
    hasText(JSON.stringify(calls[0].body.contents), "Available Rule Nodes: A-1, B-2.");
  });

  await t.test("returns UNKNOWN for an empty model reply", async () => {
    stubGemini("");
    const res = await route.onRequestPost({ request: post("/api/ai/route", { userMessage: "q" }), env });
    assert.deepStrictEqual(await res.json(), { message: "UNKNOWN" });
  });

  await t.test("returns UNKNOWN with status 200 when Gemini fails", async () => {
    stubGemini("", HTTP_SERVER_ERROR);
    const res = await quietly(() => route.onRequestPost({ request: post("/api/ai/route", { userMessage: "q" }), env }));
    assert.strictEqual(res.status, HTTP_OK);
    assert.deepStrictEqual(await res.json(), { message: "UNKNOWN" });
  });
});

test("POST /api/ai/chat-detailed with Gemini", async (t) => {
  t.afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  const history = [
    { role: "user", parts: [{ text: "first" }] },
    { role: "model", parts: [{ text: "answer" }] },
  ];

  await t.test("returns the reply and appends the new message to the history", async () => {
    const calls = stubGemini("A reply.");
    const res = await chatDetailed.onRequestPost({
      request: post("/api/ai/chat-detailed", { message: "second", history }),
      env,
    });
    assert.deepStrictEqual(await res.json(), { reply: "A reply." });
    assert.strictEqual(calls[0].body.contents.length, TURNS_WITH_NEW_MESSAGE);
    assert.deepStrictEqual(calls[0].body.contents[2], { role: "user", parts: [{ text: "second" }] });
  });

  await t.test("does not repeat a message the history already ends with", async () => {
    const calls = stubGemini("A reply.");
    const withMessage = [...history, { role: "user", parts: [{ text: "second" }] }];
    await chatDetailed.onRequestPost({
      request: post("/api/ai/chat-detailed", { message: "second", history: withMessage }),
      env,
    });
    assert.strictEqual(calls[0].body.contents.length, TURNS_WITH_NEW_MESSAGE);
  });

  await t.test("returns 500 with a fixed message when Gemini fails", async () => {
    stubGemini("", HTTP_SERVER_ERROR);
    const res = await quietly(() =>
      chatDetailed.onRequestPost({ request: post("/api/ai/chat-detailed", { message: "hi" }), env }),
    );
    assert.strictEqual(res.status, HTTP_SERVER_ERROR);
    assert.deepStrictEqual(await res.json(), { error: "Assistant request failed" });
  });
});

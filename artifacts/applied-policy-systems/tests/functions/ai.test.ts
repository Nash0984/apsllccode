import test from "node:test";
import assert from "node:assert";
import * as evaluate from "../../functions/api/ai/evaluate.ts";
import * as route from "../../functions/api/ai/route.ts";
import * as extractLogic from "../../functions/api/ai/extract-logic.ts";
import * as analyzeAudit from "../../functions/api/ai/analyze-audit.ts";
import * as chatDetailed from "../../functions/api/ai/chat-detailed.ts";
import { post } from "../helpers.ts";

const endpoints = [
  { name: "evaluate", mod: evaluate, valid: { fileData: { mimeType: "image/png", data: "AA==" }, policyId: "X" } },
  { name: "route", mod: route, valid: { userMessage: "income limits" } },
  { name: "extract-logic", mod: extractLogic, valid: { statutoryText: "7 U.S.C. 2014" } },
  { name: "analyze-audit", mod: analyzeAudit, valid: { log: [] } },
  { name: "chat-detailed", mod: chatDetailed, valid: { message: "hi" } },
];

for (const { name, mod, valid } of endpoints) {
  test(`POST /api/ai/${name}`, async (t) => {
    await t.test("returns 503 when GEMINI_API_KEY is not set", async () => {
      const res = await mod.onRequestPost({ request: post(`/api/ai/${name}`, valid), env: {} });
      assert.strictEqual(res.status, 503);
      assert.strictEqual((await res.json()).error, "AI service not configured");
    });

    await t.test("returns 400 for a body that fails validation", async () => {
      const res = await mod.onRequestPost({
        request: post(`/api/ai/${name}`, { wrong: true }),
        env: { GEMINI_API_KEY: "test-key" },
      });
      assert.strictEqual(res.status, 400);
    });
  });
}

const HTTP_BAD_REQUEST = 400;
const keyEnv = { GEMINI_API_KEY: "test-key" };

test("AI request size and type limits", async (t) => {
  const cases = [
    {
      name: "evaluate refuses a file type the demo does not accept",
      mod: evaluate,
      body: { fileData: { mimeType: "text/html", data: "AA==" }, policyId: "X" },
    },
    {
      name: "evaluate refuses a file over 5 MB",
      mod: evaluate,
      body: { fileData: { mimeType: "application/pdf", data: "A".repeat(7_000_001) }, policyId: "X" },
    },
    {
      name: "route refuses an oversized node list",
      mod: route,
      body: { userMessage: "q", availableNodes: "A".repeat(4001) },
    },
    {
      name: "chat-detailed refuses an oversized history turn",
      mod: chatDetailed,
      body: { message: "hi", history: [{ role: "model", parts: [{ text: "A".repeat(20_001) }] }] },
    },
    {
      name: "chat-detailed refuses too many history turns",
      mod: chatDetailed,
      body: { message: "hi", history: Array(51).fill({ role: "user", parts: [{ text: "hi" }] }) },
    },
    {
      name: "chat-detailed refuses too many parts in a history turn",
      mod: chatDetailed,
      body: { message: "hi", history: [{ role: "user", parts: Array(11).fill({ text: "hi" }) }] },
    },
    {
      name: "analyze-audit refuses too many events",
      mod: analyzeAudit,
      body: { log: Array(501).fill({ timestamp: "t", type: "Policy Query", details: "q" }) },
    },
    {
      name: "analyze-audit refuses an oversized event",
      mod: analyzeAudit,
      body: { log: [{ timestamp: "t", type: "Policy Query", details: "A".repeat(6001) }] },
    },
  ];
  await Promise.all(
    cases.map(({ name, mod, body }) =>
      t.test(name, async () => {
        const res = await mod.onRequestPost({ request: post("/api/ai/x", body), env: keyEnv });
        assert.strictEqual(res.status, HTTP_BAD_REQUEST);
      }),
    ),
  );
});

test("AI endpoints reject JSON bodies above their configured byte limit", async () => {
  const res = await extractLogic.onRequestPost({
    request: post("/api/ai/extract-logic", { statutoryText: "x".repeat(300_000) }),
    env: keyEnv,
  });
  assert.strictEqual(res.status, 413);
});

test("document topics without targeted prompts are rejected before any model call", async () => {
  for (const policyId of ['unearned-income', 'medical-exemption', 'shelter-utility', 'dependent-care', 'unknown', '__proto__', 'constructor']) {
    const res = await evaluate.onRequestPost({
      request: post('/api/ai/evaluate', { fileData: { mimeType: 'image/png', data: 'AA==' }, policyId }),
      env: keyEnv,
    });
    assert.equal(res.status, 400, policyId);
  }
});

test("policy routing never falls back to all nodes for an unsupported requested list", async () => {
  for (const availableNodes of ['', 'unknown', 'SNAP-INC-05,not-a-rule', '__proto__']) {
    const res = await route.onRequestPost({ request: post('/api/ai/route', { userMessage: 'income', availableNodes }), env: keyEnv });
    assert.equal(res.status, 400, availableNodes);
  }
});

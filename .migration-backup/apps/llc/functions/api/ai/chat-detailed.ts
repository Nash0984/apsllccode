import { z } from "zod";
import { getGemini, getModel } from "../../../server/gemini.ts";
import { json, parseBody } from "@aps/shared/http";
import type { PagesContext } from "../../../server/env.ts";

const TurnSchema = z.object({
  role: z.enum(["user", "model"]),
  parts: z.array(z.object({ text: z.string().max(20000) })).min(1).max(10),
});

const RequestSchema = z.object({
  message: z.string().min(1).max(4000),
  history: z.array(TurnSchema).max(50).default([]),
});

const SYSTEM_INSTRUCTION =
  "You are the specialized architectural consulting assistant for Applied Policy Systems LLC. Use a direct, factual, and strictly objective tone. Focus on neuro-symbolic policy engines, deterministic logic, and public benefits modernization (SNAP, Medicaid).";

/** POST /api/ai/chat-detailed: answers a policy question with the prior turns as context. */
export async function onRequestPost({ request, env }: PagesContext): Promise<Response> {
  const ai = getGemini(env);
  if (!ai) return json({ error: "AI service not configured" }, 503);

  const parsed = await parseBody(request, RequestSchema);
  if ("error" in parsed) return parsed.error;
  const { message, history } = parsed.data;

  // The client sends prior turns in history. Append the new message only if the client did not already.
  const last = history[history.length - 1];
  const alreadyIncluded = last?.role === "user" && last.parts.some((p) => p.text === message);
  const contents = alreadyIncluded ? history : [...history, { role: "user", parts: [{ text: message }] }];

  try {
    const result = await ai.models.generateContent({
      model: getModel(env),
      contents,
      config: { systemInstruction: SYSTEM_INSTRUCTION, temperature: 0.2 },
    });
    return json({ reply: result.text || "" });
  } catch (error) {
    console.error("[ai/chat-detailed]", error);
    return json({ error: "Assistant request failed" }, 500);
  }
}

import { Type } from "@google/genai";
import { z } from "zod";
import { STATE_RULES_ONTOLOGY } from "../../../src/config/ontology.ts";
import { BASE_SYSTEM_INSTRUCTION, getGemini, getModel } from "../../../server/gemini.ts";
import { json, parseBody } from "@aps/shared/http";
import type { PagesContext } from "../../../server/env.ts";

const RequestSchema = z.object({
  userMessage: z.string().min(1).max(4000),
  availableNodes: z.string().max(4000).optional(),
});

const ResponseSchema = {
  type: Type.OBJECT,
  properties: { message: { type: Type.STRING } },
  required: ["message"],
};

const UNKNOWN = { message: "UNKNOWN" };

/** POST /api/ai/route: picks the rule node that best matches a plain-language question. */
export async function onRequestPost({ request, env }: PagesContext): Promise<Response> {
  const ai = getGemini(env);
  if (!ai) return json({ error: "AI service not configured" }, 503);

  const parsed = await parseBody(request, RequestSchema);
  if ("error" in parsed) return parsed.error;
  const { userMessage } = parsed.data;
  const nodes = parsed.data.availableNodes || Object.keys(STATE_RULES_ONTOLOGY).join(", ");

  const prompt = `
    [SYSTEM OVERRIDE: NEURAL ROUTING LAYER]
    You are a semantic router for a state benefits ontology.
    Available Rule Nodes: ${nodes}.
    User Query: ${JSON.stringify(userMessage)}
    Identify the single most applicable Rule Node for this query from the available list.
    Output ONLY the exact Rule Node ID (e.g., "SNAP-INC-05"). If no match is found, output "UNKNOWN".
  `;

  try {
    const result = await ai.models.generateContent({
      model: getModel(env),
      contents: prompt,
      config: {
        systemInstruction: BASE_SYSTEM_INSTRUCTION,
        temperature: 0,
        responseMimeType: "application/json",
        responseSchema: ResponseSchema,
      },
    });
    return json(JSON.parse(result.text || JSON.stringify(UNKNOWN)));
  } catch (error) {
    console.error("[ai/route]", error);
    return json(UNKNOWN);
  }
}

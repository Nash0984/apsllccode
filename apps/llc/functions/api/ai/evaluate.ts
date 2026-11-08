import { Type } from "@google/genai";
import { z } from "zod";
import { VERIFICATION_RULES, PERSONA_INSTRUCTIONS } from "../../../src/config/ontology.ts";
import { BASE_SYSTEM_INSTRUCTION, getGemini, getModel } from "../../../server/gemini.ts";
import { json, parseBody } from "@aps/shared/http";
import type { PagesContext } from "../../../server/env.ts";

const RequestSchema = z.object({
  fileData: z.object({ mimeType: z.string(), data: z.string() }),
  policyId: z.string(),
  persona: z.enum(["worker", "client"]).default("worker"),
});

const ResponseSchema = {
  type: Type.OBJECT,
  properties: {
    status: { type: Type.STRING },
    message: { type: Type.STRING },
    extractedData: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          field: { type: Type.STRING },
          value: { type: Type.STRING },
          statutorySufficiency: { type: Type.NUMBER },
          complianceNote: { type: Type.STRING },
        },
        required: ["field", "value", "statutorySufficiency", "complianceNote"],
      },
    },
  },
  required: ["status", "message", "extractedData"],
};

/** POST /api/ai/evaluate: scores an uploaded document against one verification rule. */
export async function onRequestPost({ request, env }: PagesContext): Promise<Response> {
  const ai = getGemini(env);
  if (!ai) return json({ error: "AI service not configured" }, 503);

  const parsed = await parseBody(request, RequestSchema);
  if ("error" in parsed) return parsed.error;
  const { fileData, policyId, persona } = parsed.data;

  let systemInstruction = BASE_SYSTEM_INSTRUCTION;
  if (VERIFICATION_RULES[policyId]) {
    systemInstruction += `\n\n[SYSTEM DIRECTIVE: ENFORCE ONTOLOGICAL NODE]\n${VERIFICATION_RULES[policyId]}`;
  }
  systemInstruction += `\n\n${PERSONA_INSTRUCTIONS[persona]}`;

  try {
    const result = await ai.models.generateContent({
      model: getModel(env),
      contents: [
        {
          role: "user",
          parts: [
            { text: "[SYSTEM: Document payload attached.] Execute automated evaluation against active ontological node." },
            { inlineData: { data: fileData.data, mimeType: fileData.mimeType } },
          ],
        },
      ],
      config: {
        systemInstruction,
        temperature: 0,
        responseMimeType: "application/json",
        responseSchema: ResponseSchema,
      },
    });
    return json(JSON.parse(result.text || "{}"));
  } catch (error) {
    console.error("[ai/evaluate]", error);
    return json({ error: "Document evaluation failed" }, 500);
  }
}

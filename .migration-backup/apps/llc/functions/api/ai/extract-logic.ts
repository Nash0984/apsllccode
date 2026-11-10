import { Type } from "@google/genai";
import { z } from "zod";
import { BASE_SYSTEM_INSTRUCTION, getGemini, getModel } from "../../../server/gemini.ts";
import { json, parseBody } from "@aps/shared/http";
import type { PagesContext } from "../../../server/env.ts";

const RequestSchema = z.object({ statutoryText: z.string().min(1).max(20000) });

const ResponseSchema = {
  type: Type.OBJECT,
  properties: {
    formalLogic: { type: Type.STRING },
    jsonSchema: { type: Type.STRING },
  },
  required: ["formalLogic", "jsonSchema"],
};

/** POST /api/ai/extract-logic: turns statute text into SMT-LIB2 logic and a JSON rule schema. */
export async function onRequestPost({ request, env }: PagesContext): Promise<Response> {
  const ai = getGemini(env);
  if (!ai) return json({ error: "AI service not configured" }, 503);

  const parsed = await parseBody(request, RequestSchema);
  if ("error" in parsed) return parsed.error;

  const prompt = `
    [SYSTEM: FORMAL LOGIC EXTRACTION ENGINE]
    Translate the following statutory text into two deterministic outputs:
    1. A Z3 SMT-LIB2 mathematical proof representing the policy's logical assertions (Axioms, Constraints, Check-Sat).
    2. A comprehensive JSON schema representing the executable rule parameters and thresholds.

    Statutory Text: ${JSON.stringify(parsed.data.statutoryText)}
  `;

  try {
    const result = await ai.models.generateContent({
      model: getModel(env),
      contents: prompt,
      config: {
        systemInstruction:
          BASE_SYSTEM_INSTRUCTION +
          "\n\n[DIRECTIVE] You MUST generate syntactically correct SMT-LIB2 code for the formalLogic property. Do NOT include Markdown formatting in the string values.",
        temperature: 0.1,
        responseMimeType: "application/json",
        responseSchema: ResponseSchema,
      },
    });
    return json(JSON.parse(result.text || "{}"));
  } catch (error) {
    console.error("[ai/extract-logic]", error);
    return json({ error: "Logic extraction failed" }, 500);
  }
}

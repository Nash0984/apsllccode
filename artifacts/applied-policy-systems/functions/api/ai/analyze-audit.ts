import { Type } from "@google/genai";
import { z } from "zod";
import { BASE_SYSTEM_INSTRUCTION, getGemini, getModel } from "../../../server/gemini.ts";
import { json, parseBody } from "@aps/shared/http";
import type { PagesContext } from "../../../server/env.ts";

/** One event from the demo session log (SessionEvent in src/context/CaseContext.tsx). */
const EventSchema = z.object({
  timestamp: z.string().max(100),
  type: z.string().max(100),
  details: z.string().max(6000),
  statute: z.string().max(500).optional(),
});

const RequestSchema = z.object({ log: z.array(EventSchema).max(500) });

const ResponseSchema = {
  type: Type.OBJECT,
  properties: {
    hasConflicts: { type: Type.BOOLEAN },
    conflicts: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          severity: { type: Type.STRING },
          description: { type: Type.STRING },
          eventsAffected: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        required: ["severity", "description", "eventsAffected"],
      },
    },
  },
  required: ["hasConflicts", "conflicts"],
};

/** POST /api/ai/analyze-audit: checks a session log for statute conflicts between events. */
export async function onRequestPost({ request, env }: PagesContext): Promise<Response> {
  const ai = getGemini(env);
  if (!ai) return json({ error: "AI service not configured" }, 503);

  const parsed = await parseBody(request, RequestSchema);
  if ("error" in parsed) return parsed.error;

  const prompt = `
    [SYSTEM: FORENSIC AUDIT ANALYZER]
    Review the following operational session logs for an Applied Policy Systems environment.
    Identify any "Linguistic Inconsistencies" or "Statutory Conflicts" between different events.
    For example:
    - A document was evaluated against one statute, but a later query asks about a different contradictory statute for the same case.
    - The logical extraction of a rule seems to diverge from how it was applied in a query.

    Operational Session Logs: ${JSON.stringify(parsed.data.log)}

    Analyze for data integrity and statutory alignment.
  `;

  try {
    const result = await ai.models.generateContent({
      model: getModel(env),
      contents: prompt,
      config: {
        systemInstruction:
          BASE_SYSTEM_INSTRUCTION +
          "\n\n[DIRECTIVE] You are a Forensic Logic Auditor. Your goal is to find cracks in the deterministic pathway of this operational session.",
        temperature: 0,
        responseMimeType: "application/json",
        responseSchema: ResponseSchema,
      },
    });
    return json(JSON.parse(result.text || "{}"));
  } catch (error) {
    console.error("[ai/analyze-audit]", error);
    return json({ error: "Audit analysis failed" }, 500);
  }
}

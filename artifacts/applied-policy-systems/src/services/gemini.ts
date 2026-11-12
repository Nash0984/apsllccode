import type { SessionEvent, IntegrityReport } from "../context/CaseContext";

export interface FileData {
  mimeType: string;
  data: string;
}

export async function evaluateDocument(
  fileData: FileData,
  policyId: string,
  persona: 'client' | 'worker' = 'worker'
) {
  const response = await fetch("/api/ai/evaluate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ fileData, policyId, persona }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error || "Evaluation failed");
  }

  return response.json();
}

export async function routePolicyQuery(
  userMessage: string,
  availableNodes?: string
) {
  const response = await fetch("/api/ai/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userMessage, availableNodes }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error || "Policy routing is unavailable. Try again.");
  }

  return response.json();
}

export async function getConversationalResponse(
  message: string,
  history: { role: 'user' | 'model', parts: { text: string }[] }[] = []
) {
  const response = await fetch("/api/ai/chat-detailed", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message, history }),
  });

  if (!response.ok) {
    return "Error communicating with the conversational agent backend.";
  }

  const data = await response.json();
  return data.reply;
}

export interface FormalLogicResult {
  formalLogic: string;
  jsonSchema: unknown;
}

const FORMAL_LOGIC_CACHE_LIMIT = 20;
const formalLogicCache = new Map<string, Promise<FormalLogicResult>>();

/** Empties the extraction cache. Exported for tests. */
export function clearFormalLogicCache() {
  formalLogicCache.clear();
}

/**
 * Drafts SMT-LIB2 logic for a statute. Keeps the 20 most recent requests per trimmed text,
 * shared while in flight; a failed request is evicted so the next call retries.
 */
export function extractFormalLogic(statutoryText: string): Promise<FormalLogicResult> {
  const key = statutoryText.trim();
  const cached = formalLogicCache.get(key);
  if (cached) {
    formalLogicCache.delete(key);
    formalLogicCache.set(key, cached);
    return cached;
  }

  const request = (async (): Promise<FormalLogicResult> => {
    const response = await fetch("/api/ai/extract-logic", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ statutoryText }),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.error || "Logic extraction failed");
    }

    return response.json();
  })();

  formalLogicCache.set(key, request);
  if (formalLogicCache.size > FORMAL_LOGIC_CACHE_LIMIT) {
    formalLogicCache.delete(formalLogicCache.keys().next().value as string);
  }
  request.catch(() => {
    if (formalLogicCache.get(key) === request) formalLogicCache.delete(key);
  });
  return request;
}

export async function analyzeAuditTrail(log: SessionEvent[]): Promise<IntegrityReport> {
  const response = await fetch("/api/ai/analyze-audit", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ log }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error || "Audit analysis failed");
  }

  return response.json();
}

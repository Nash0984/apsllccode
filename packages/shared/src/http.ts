import type { ZodTypeAny, infer as ZodInfer } from "zod";

export function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

/**
 * Reads the JSON body and validates it against a Zod schema.
 * Returns the parsed data, or a 400 response the handler can return as is.
 */
export async function parseBody<S extends ZodTypeAny>(
  request: Request,
  schema: S,
): Promise<{ data: ZodInfer<S> } | { error: Response }> {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return { error: json({ error: "Request body must be valid JSON" }, 400) };
  }
  const result = schema.safeParse(raw);
  if (!result.success) {
    return { error: json({ error: "Invalid request", details: result.error.flatten() }, 400) };
  }
  return { data: result.data };
}

const HTML_ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#039;",
};

export function escapeHtml(text: string): string {
  return text.replace(/[&<>"']/g, (c) => HTML_ESCAPES[c]);
}

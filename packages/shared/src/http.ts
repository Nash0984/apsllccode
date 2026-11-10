import { flattenError, type ZodType, type infer as ZodInfer } from "zod";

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
export async function parseBody<S extends ZodType>(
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
    return { error: json({ error: "Invalid request", details: flattenError(result.error) }, 400) };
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

/** Marks a string as already-safe HTML so the `html` tag inserts it without escaping. */
export class SafeHtml {
  readonly value: string;
  constructor(value: string) {
    this.value = value;
  }
  toString(): string {
    return this.value;
  }
}

/**
 * Tagged template for building HTML. Every interpolated value is escaped unless it is a SafeHtml,
 * so a caller cannot forget to escape user input.
 */
export function html(strings: TemplateStringsArray, ...values: unknown[]): SafeHtml {
  let out = strings[0];
  values.forEach((value, i) => {
    out += value instanceof SafeHtml ? value.value : escapeHtml(String(value ?? ""));
    out += strings[i + 1];
  });
  return new SafeHtml(out);
}

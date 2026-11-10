import { flattenError, type ZodType, type infer as ZodInfer } from "zod";

export function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

const DEFAULT_MAX_BODY_BYTES = 256 * 1024;

/**
 * Reads the JSON body and validates it against a Zod schema.
 * Returns the parsed data, or a safe 4xx response the handler can return as is.
 */
export async function parseBody<S extends ZodType>(
  request: Request,
  schema: S,
  maxBytes = DEFAULT_MAX_BODY_BYTES,
): Promise<{ data: ZodInfer<S> } | { error: Response }> {
  const contentLength = request.headers.get("content-length");
  if (contentLength !== null) {
    if (!/^\d+$/.test(contentLength)) {
      return { error: json({ error: "Request body must be valid JSON" }, 400) };
    }
    if (Number(contentLength) > maxBytes) {
      return { error: json({ error: "Request body is too large" }, 413) };
    }
  }

  let raw: unknown;
  try {
    const reader = request.body?.getReader();
    if (!reader) {
      return { error: json({ error: "Request body must be valid JSON" }, 400) };
    }
    const chunks: Uint8Array[] = [];
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBytes) {
        await reader.cancel();
        return { error: json({ error: "Request body is too large" }, 413) };
      }
      chunks.push(value);
    }
    const body = new Uint8Array(size);
    let offset = 0;
    for (const chunk of chunks) {
      body.set(chunk, offset);
      offset += chunk.byteLength;
    }
    raw = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(body));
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

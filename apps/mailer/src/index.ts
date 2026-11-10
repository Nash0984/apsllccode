/** The subset of the Cloudflare send_email binding this Worker uses. */
export interface SendEmailBinding {
  send(message: {
    from: { email: string; name?: string };
    to: string;
    subject: string;
    html?: string;
    text?: string;
    replyTo?: string;
  }): Promise<unknown>;
}

export interface Env {
  EMAIL: SendEmailBinding;
}

/** Request body the LLC site sends through the service binding. */
export interface MailRequest {
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
}

export const SENDER = { email: "noreply@appliedpolicysystems.com", name: "Applied Policy Systems" };
export const RECEIVER = "graham@appliedpolicysystems.com";

const LIMITS = { subject: 200, html: 50_000, text: 20_000, replyTo: 320 };
const MAX_BODY_BYTES = 512 * 1024;

function respond(status: number, body: Record<string, unknown>, requestId: string): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "x-request-id": requestId },
  });
}

async function readJsonBody(
  request: Request,
): Promise<{ ok: true; body: unknown } | { ok: false; tooLarge: boolean }> {
  const contentLength = request.headers.get("content-length");
  if (contentLength !== null) {
    if (!/^\d+$/.test(contentLength)) return { ok: false, tooLarge: false };
    if (Number(contentLength) > MAX_BODY_BYTES) return { ok: false, tooLarge: true };
  }

  const reader = request.body?.getReader();
  if (!reader) return { ok: false, tooLarge: false };
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_BODY_BYTES) {
        await reader.cancel();
        return { ok: false, tooLarge: true };
      }
      chunks.push(value);
    }
    const bytes = new Uint8Array(size);
    let offset = 0;
    for (const chunk of chunks) {
      bytes.set(chunk, offset);
      offset += chunk.byteLength;
    }
    return { ok: true, body: JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes)) };
  } catch {
    return { ok: false, tooLarge: false };
  }
}

/** Returns the parsed request, or an error message when a field is missing, the wrong type or too long. */
export function parseMailRequest(raw: unknown): MailRequest | string {
  if (typeof raw !== "object" || raw === null) return "Body must be a JSON object";
  const r = raw as Record<string, unknown>;
  for (const key of ["subject", "html", "text"] as const) {
    if (typeof r[key] !== "string" || r[key] === "") return `${key} is required`;
    if ((r[key] as string).length > LIMITS[key]) return `${key} is too long`;
  }
  if (
    r.replyTo !== undefined &&
    (typeof r.replyTo !== "string" ||
      r.replyTo.length > LIMITS.replyTo ||
      /[\r\n]/.test(r.replyTo) ||
      !/^[^@\s<>]+@[^@\s<>]+\.[^@\s<>]+$/.test(r.replyTo))
  ) {
    return "replyTo is invalid";
  }
  if (/[\r\n]/.test(r.subject as string)) return "subject is invalid";
  return {
    subject: r.subject as string,
    html: r.html as string,
    text: r.text as string,
    replyTo: r.replyTo as string | undefined,
  };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const requestId = crypto.randomUUID();
    if (request.method !== "POST") return respond(405, { ok: false, error: "Use POST" }, requestId);

    const parsedBody = await readJsonBody(request);
    if (!parsedBody.ok) {
      return respond(
        parsedBody.tooLarge ? 413 : 400,
        { ok: false, error: parsedBody.tooLarge ? "Request body is too large" : "Body must be valid JSON" },
        requestId,
      );
    }
    const parsed = parseMailRequest(parsedBody.body);
    if (typeof parsed === "string") return respond(400, { ok: false, error: parsed }, requestId);

    try {
      await env.EMAIL.send({ from: SENDER, to: RECEIVER, ...parsed });
      return respond(200, { ok: true }, requestId);
    } catch {
      console.error(JSON.stringify({ event: "mailer.send_failed", requestId }));
      return respond(502, { ok: false, error: "Email delivery failed" }, requestId);
    }
  },
};

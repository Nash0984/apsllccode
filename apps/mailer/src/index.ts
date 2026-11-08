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

function respond(status: number, body: Record<string, unknown>): Response {
  return new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
}

/** Returns the parsed request, or an error message when a field is missing, the wrong type or too long. */
export function parseMailRequest(raw: unknown): MailRequest | string {
  if (typeof raw !== "object" || raw === null) return "Body must be a JSON object";
  const r = raw as Record<string, unknown>;
  for (const key of ["subject", "html", "text"] as const) {
    if (typeof r[key] !== "string" || r[key] === "") return `${key} is required`;
    if ((r[key] as string).length > LIMITS[key]) return `${key} is too long`;
  }
  if (r.replyTo !== undefined && (typeof r.replyTo !== "string" || r.replyTo.length > LIMITS.replyTo)) {
    return "replyTo is invalid";
  }
  return {
    subject: r.subject as string,
    html: r.html as string,
    text: r.text as string,
    replyTo: r.replyTo as string | undefined,
  };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (request.method !== "POST") return respond(405, { ok: false, error: "Use POST" });

    let raw: unknown;
    try {
      raw = await request.json();
    } catch {
      return respond(400, { ok: false, error: "Body must be valid JSON" });
    }
    const parsed = parseMailRequest(raw);
    if (typeof parsed === "string") return respond(400, { ok: false, error: parsed });

    try {
      await env.EMAIL.send({ from: SENDER, to: RECEIVER, ...parsed });
      return respond(200, { ok: true });
    } catch (error) {
      console.error("[mailer] send failed", error instanceof Error ? error.message : error);
      return respond(502, { ok: false, error: "Email delivery failed" });
    }
  },
};

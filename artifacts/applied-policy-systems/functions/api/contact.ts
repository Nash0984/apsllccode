import { z } from "zod";
import { sendSiteEmail } from "../../server/mail.ts";
import { html, json, parseBody } from "@aps/shared/http";
import type { PagesContext } from "../../server/env.ts";
import { CONTACT_LIMITS } from "../../server/contactLimits.ts";
import { contactThrottled, createContactBudget } from "../../server/contactAbuse.ts";
import { claimContactToken, FALLBACK, getTurnstileConfig, verifyContact, type ContactVerifier } from "../../server/contactVerification.ts";
import { logRequestEvent, newRequestId, withRequestId } from "../../server/observability.ts";

const RequestSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(CONTACT_LIMITS.name),
  email: z.string().trim().email("Invalid email format").max(CONTACT_LIMITS.email),
  organization: z.string().trim().min(1, "Organization is required").max(CONTACT_LIMITS.organization),
  message: z.string().trim().min(1, "Message is required").max(CONTACT_LIMITS.message),
  turnstileToken: z.unknown().optional(),
});

/** A separate budget per development gateway; one module-level budget at the edge. */
export function createContactHandler(now: () => number = Date.now, verify: ContactVerifier = verifyContact) {
  const reserve = createContactBudget(now);
  return async function handleContact(context: PagesContext): Promise<Response> {
    const { request, env } = context;
    const requestId = newRequestId();
    const respond = (body: unknown, status = 200) => withRequestId(json(body, status), requestId);
    const respondWith = (response: Response) => withRequestId(response, requestId);
    const parsed = await parseBody(request, RequestSchema);
    if ("error" in parsed) {
      return respond({ success: false, message: "Please complete every field with a valid email address." }, 400);
    }
    const { name, email, organization, message } = parsed.data;

    // Cloudflare overwrites this header at the edge. The development gateway
    // replaces it with the socket address rather than trusting caller headers.
    const retryAfter = reserve(request.headers.get("CF-Connecting-IP")?.trim() || "unknown");
    if (retryAfter !== undefined) {
      logRequestEvent("contact.request_rate_limited", requestId, "warn");
      return respondWith(contactThrottled(retryAfter));
    }

    // A rejected or unavailable challenge must never reach MAILER or its worldwide budget.
    const verification = await verify(env, parsed.data.turnstileToken);
    if (verification.ok === false) {
      logRequestEvent("contact.challenge_rejected", requestId, verification.status >= 500 ? "error" : "warn");
      return respond({ success: false, delivery: "not_sent", message: verification.message }, verification.status);
    }

    // The mailer's shared Durable Object is the atomic replay barrier across Pages isolates.
    const challengeClaim = await claimContactToken(env.MAILER, verification.tokenHash);
    if (challengeClaim === "duplicate") {
      logRequestEvent("contact.challenge_replayed", requestId, "warn");
      return respond({ success: false, message: `Please complete a fresh bot verification and try again. ${FALLBACK}` }, 400);
    }
    if (challengeClaim !== "claimed") {
      logRequestEvent("contact.challenge_claim_unavailable", requestId);
      return respond({ success: false, delivery: "not_sent", message: `Bot verification is unavailable. ${FALLBACK}` }, 503);
    }

    const result = await sendSiteEmail(env, {
      replyTo: email,
      // Line breaks in a subject could add mail headers, so they become spaces.
      subject: `New inquiry: ${organization} - ${name}`.replace(/[\r\n]+/g, " ").slice(0, 200),
      html: html`
      <div style="font-family: sans-serif; padding: 20px; color: #1b1b1b;">
        <h2>New contact form submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Organization:</strong> ${organization}</p>
        <p><strong>Message:</strong></p>
        <p style="white-space: pre-wrap;">${message}</p>
      </div>`.value,
      text: `New inquiry\n\nName: ${name}\nEmail: ${email}\nOrganization: ${organization}\n\n${message}`,
    }, requestId);

    if ("error" in result) {
      if (result.status === 429) return respondWith(contactThrottled());
      return respond(
        { success: false, message: `We could not confirm delivery. ${FALLBACK}` },
        result.status,
      );
    }
    return respond({ success: true, message: "Our email service accepted your message." });
  };
}

/** POST /api/contact: emails a contact form submission to the site owner. */
const handleContact = createContactHandler();
export async function onRequestPost(context: PagesContext): Promise<Response> {
  return handleContact(context);
}

/** Runtime public configuration keeps the widget and Pages environment paired. */
export function onRequestGet({ env }: PagesContext): Response {
  const config = getTurnstileConfig(env);
  const response = json(config ? { mode: "turnstile", siteKey: config.siteKey } : {
    mode: "unavailable",
    message: `Bot verification is unavailable. ${FALLBACK}`,
  }, config ? 200 : 503);
  response.headers.set("cache-control", "no-store");
  return response;
}

/** HEAD /api/contact: mirrors GET status and headers without a body. */
export function onRequestHead(context: PagesContext): Response {
  const response = onRequestGet(context);
  return new Response(null, { status: response.status, headers: response.headers });
}

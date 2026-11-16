import { z } from "zod";
import { sendSiteEmail } from "../../server/mail.ts";
import { html, json, parseBody } from "@aps/shared/http";
import type { PagesContext } from "../../server/env.ts";
import { CONTACT_LIMITS } from "../../server/contactLimits.ts";
import { contactThrottled, createContactBudget } from "../../server/contactAbuse.ts";
import { claimContactToken, verifyContact, type ContactVerifier } from "../../server/contactVerification.ts";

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
    const parsed = await parseBody(request, RequestSchema);
    if ("error" in parsed) {
      return json({ success: false, message: "Please complete every field with a valid email address." }, 400);
    }
    const { name, email, organization, message } = parsed.data;

    // Cloudflare overwrites this header at the edge. The development gateway
    // replaces it with the socket address rather than trusting caller headers.
    const retryAfter = reserve(request.headers.get("CF-Connecting-IP")?.trim() || "unknown");
    if (retryAfter !== undefined) return contactThrottled(retryAfter);

    // A rejected or unavailable challenge must never reach MAILER or its worldwide budget.
    const verification = await verify(env, parsed.data.turnstileToken);
    if (verification.ok === false) return json({ success: false, message: verification.message }, verification.status);

    // The mailer's shared Durable Object is the atomic replay barrier across Pages isolates.
    const challengeClaim = await claimContactToken(env.MAILER, verification.tokenHash);
    if (challengeClaim === "duplicate") {
      return json({ success: false, message: "Please complete a fresh bot verification and try again. Please email graham@appliedpolicysystems.com directly." }, 400);
    }
    if (challengeClaim !== "claimed") {
      return json({ success: false, message: "Bot verification is unavailable. Please email graham@appliedpolicysystems.com directly." }, 503);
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
    }, context.waitUntil?.bind(context));

    if ("error" in result) {
      if (result.status === 429) return contactThrottled();
      return json(
        { success: false, message: "Your message could not be sent. Please email graham@appliedpolicysystems.com directly." },
        result.status,
      );
    }
    return json({ success: true, message: "Thank you. Your message was sent." });
  };
}

/** POST /api/contact: emails a contact form submission to the site owner. */
const handleContact = createContactHandler();
export async function onRequestPost(context: PagesContext): Promise<Response> {
  return handleContact(context);
}

/** Runtime public configuration keeps the widget and Pages environment paired. */
export function onRequestGet({ env }: PagesContext): Response {
  const configured = Boolean(env.TURNSTILE_SITE_KEY && env.TURNSTILE_SECRET_KEY && env.TURNSTILE_HOSTNAMES?.trim());
  const response = json(configured ? { mode: "turnstile", siteKey: env.TURNSTILE_SITE_KEY } : {
    mode: "unavailable",
    message: "Bot verification is unavailable. Please email graham@appliedpolicysystems.com directly.",
  }, configured ? 200 : 503);
  response.headers.set("cache-control", "no-store");
  return response;
}

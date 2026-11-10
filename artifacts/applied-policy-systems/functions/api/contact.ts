import { z } from "zod";
import { sendSiteEmail } from "../../server/mail.ts";
import { html, json, parseBody } from "@aps/shared/http";
import type { PagesContext } from "../../server/env.ts";
import { CONTACT_LIMITS } from "../../server/contactLimits.ts";

const RequestSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(CONTACT_LIMITS.name),
  email: z.string().trim().email("Invalid email format").max(CONTACT_LIMITS.email),
  organization: z.string().trim().min(1, "Organization is required").max(CONTACT_LIMITS.organization),
  message: z.string().trim().min(1, "Message is required").max(CONTACT_LIMITS.message),
});

/** POST /api/contact: emails a contact form submission to the site owner. */
export async function onRequestPost({ request, env }: PagesContext): Promise<Response> {
  const parsed = await parseBody(request, RequestSchema);
  if ("error" in parsed) {
    return json({ success: false, message: "Please complete every field with a valid email address." }, 400);
  }
  const { name, email, organization, message } = parsed.data;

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
  });

  if ("error" in result) {
    return json(
      { success: false, message: "Your message could not be sent. Please email graham@appliedpolicysystems.com directly." },
      result.status,
    );
  }
  return json({ success: true, message: "Thank you. Your message was sent." });
}

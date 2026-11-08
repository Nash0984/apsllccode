import { z } from "zod";
import { sendSiteEmail } from "../../server/mail.ts";
import { escapeHtml, json, parseBody } from "@aps/shared/http";
import { DEFAULT_RECEIVER, type PagesContext } from "../../server/env.ts";

const RequestSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(200),
  email: z.string().trim().email("Invalid email format").max(320),
  organization: z.string().trim().min(1, "Organization is required").max(200),
  message: z.string().trim().min(1, "Message is required").max(10000),
});

/** POST /api/contact: emails a contact form submission to the site owner. */
export async function onRequestPost({ request, env }: PagesContext): Promise<Response> {
  const parsed = await parseBody(request, RequestSchema);
  if ("error" in parsed) {
    return json({ success: false, message: "Please complete every field with a valid email address." }, 400);
  }
  const { name, email, organization, message } = parsed.data;

  const result = await sendSiteEmail(env, {
    to: env.CONTACT_RECEIVER_EMAIL || DEFAULT_RECEIVER,
    replyTo: email,
    subject: `New inquiry: ${organization} - ${name}`.slice(0, 200),
    html: `
      <div style="font-family: sans-serif; padding: 20px; color: #1b1b1b;">
        <h2>New contact form submission</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Organization:</strong> ${escapeHtml(organization)}</p>
        <p><strong>Message:</strong></p>
        <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
      </div>`,
  });

  if ("error" in result) {
    return json(
      { success: false, message: "Your message could not be sent. Please email graham@appliedpolicysystems.com directly." },
      result.status,
    );
  }
  return json({ success: true, message: "Thank you. Your message was sent." });
}

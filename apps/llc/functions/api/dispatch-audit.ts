import { z } from "zod";
import { toBase64 } from "@aps/shared/email";
import { sendSiteEmail } from "../../server/mail.ts";
import { escapeHtml, json, parseBody } from "@aps/shared/http";
import { DEFAULT_RECEIVER, type PagesContext } from "../../server/env.ts";

const MAX_ATTACHMENT_BYTES = 256 * 1024;

const RequestSchema = z.object({
  email: z.string().trim().email("Invalid email format").max(320),
  auditData: z
    .object({
      caseId: z.string().min(1).max(100),
      caseTitle: z.string().max(300).optional(),
      events: z.array(z.unknown()).max(500).optional(),
    })
    .passthrough(),
});

/** POST /api/dispatch-audit: emails the session audit log as a JSON attachment. */
export async function onRequestPost({ request, env }: PagesContext): Promise<Response> {
  const parsed = await parseBody(request, RequestSchema);
  if ("error" in parsed) return parsed.error;
  const { email, auditData } = parsed.data;

  const content = JSON.stringify(auditData, null, 2);
  if (new TextEncoder().encode(content).length > MAX_ATTACHMENT_BYTES) {
    return json({ success: false, error: "Audit log is too large to email" }, 413);
  }

  const result = await sendSiteEmail(env, {
    to: email,
    bcc: env.CONTACT_RECEIVER_EMAIL || DEFAULT_RECEIVER,
    subject: `APS audit log - case ${auditData.caseId}`.slice(0, 200),
    html: `
      <div style="font-family: sans-serif; line-height: 1.5; color: #1b1b1b;">
        <h2>Audit log</h2>
        <p>The attached file is the audit log for case <code>${escapeHtml(auditData.caseId)}</code>.</p>
        <ul>
          <li><strong>Case title:</strong> ${escapeHtml(auditData.caseTitle || "N/A")}</li>
          <li><strong>Events logged:</strong> ${auditData.events?.length ?? 0}</li>
          <li><strong>Sent:</strong> ${new Date().toISOString()}</li>
        </ul>
      </div>`,
    attachments: [
      {
        filename: `APS_AUDIT_LOG_${auditData.caseId.replace(/[^A-Za-z0-9_-]/g, "")}_${Date.now()}.json`,
        content: toBase64(content),
      },
    ],
  });

  if ("error" in result) return json({ success: false, error: result.error }, result.status);
  return json({ success: true, message: "Audit log sent" });
}

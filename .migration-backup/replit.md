# Running this import on Replit

This is an npm workspace containing two independent websites and a Cloudflare mail Worker. Keep the existing structure, stack, and Cloudflare deployment configuration.

## Runtime and dependencies

- Node.js 22 (configured in `.replit`; the imported Node 20 configuration was too old).
- Install the locked dependencies at the repository root with `npm ci`.
- No new dependencies were added for Replit.

## Run both websites

Click **Run** to start the `Project` workflow, which starts both sites:

| Workflow | Local port | Behavior |
| --- | --- | --- |
| LLC site | 5000 | Builds React, then starts the development gateway with real Gmail delivery enabled. Pages and its existing Functions run privately on loopback port 5001. This is the default Preview. |
| Personal portfolio | 3000 | Builds the static portfolio, then serves it with Cloudflare Pages locally. Select its forwarded port in Preview to view it. |

Both servers bind to `0.0.0.0`. The portfolio's local port 3000 is forwarded to external port 3001 in `.replit`.

These workflows serve built files, not hot-reloading development servers. Restart the corresponding workflow after editing a site's source.

The workflow commands are recorded in `.replit`. The original local Vite workflow (`npm run dev:llc` with `npm run dev:api -w @aps/llc`) remains unchanged.

## External features and limits

- The portfolio needs no secrets or external runtime services.
- The LLC's `/api/health` works in the local Pages runtime.
- AI endpoints use `GEMINI_API_KEY` from Replit Secrets. `scripts/dev-llc.mjs` explicitly forwards it in the child process environment, never command arguments or a secret file. The Wrangler `secrets.required` allow-list imports only that secret as a binding; unrelated Replit Secrets and connector identity are excluded. Without the key, AI endpoints still return HTTP 503, `AI service not configured`.
- Development email uses the connected Gmail account, not the disconnected local `MAILER` binding. The gateway intercepts only `POST /api/contact`, runs the existing Pages middleware (Origin policy and security headers), contact handler and validation, and supplies a development-only Gmail mailer. The request's actual host, forwarded protocol and original headers are preserved for the Origin policy. All other requests stream through to Pages.
- Real development email is explicitly enabled by `--email=gmail` in the LLC workflow, with the owner's approval. The sender and recipient are fixed to the existing site mailbox; the submitted email is Reply-To. This differs from production's `noreply` sender. Removing the flag disables email and valid contact submissions return HTTP 503 rather than claiming success.
- The Gmail adapter uses the Replit connector proxy with an audience-scoped runtime identity. It never retrieves Google OAuth credentials, retries a send, or logs form contents or provider error bodies. The connected account must match the site mailbox or startup fails explicitly. Reconnect Gmail if authorization expires.
- Production continues to use the existing `MAILER` binding to `aps-mailer`. Its deployment configuration, sender restrictions and destination restrictions are unchanged. A disconnected binding warning from the private local Pages process is expected: development contact POSTs are handled by the gateway instead.
- `CLOUDFLARE_API_TOKEN` was supplied but is not needed by the selected Gmail development setup, is not forwarded to Pages, and was not used to modify Cloudflare. It may be removed from Replit Secrets if not needed for other work.
- Existing Cloudflare deployment settings and DNS were not changed. In particular, do not enable inbound Cloudflare Email Routing on the LLC domain: the README warns that this would replace its Google Workspace MX records.

## Verification

Setup verification passed: builds for both sites, `npm run lint`, and `npm test`. Both homepages rendered in browser screenshots. Local HTTP checks confirmed LLC health, LLC page routes, portfolio page routes, and the explicit missing-key AI response.

Service verification on 2026-11-10: a real Gemini request to `/api/ai/chat-detailed` returned HTTP 200 with a generated answer. One approved test through `/api/contact` returned HTTP 200 and its matching message was confirmed in Gmail's Sent folder. This confirms Gmail accepted the send, not inbox delivery. The contact page rendered, invalid contact input returned HTTP 400, and automated tests cover missing services, provider failures, header injection and secret forwarding. No real user data was used in testing.

The public development-domain requests returned Replit's HTTP 502 starting page during this check. The running gateway was verified directly on loopback port 5000, including the browser screenshot. Do not mistake that proxy page for an application response or resend a contact submission without checking Gmail first.

Known imported issues:

- Wrangler warns about the LLC's existing catch-all `_redirects` rule. Checked LLC routes still return successfully.
- The LLC's existing Cloudflare analytics beacon can report a CORS error in a local screenshot; this does not prevent rendering.

This setup makes the sites available in development Preview. It does not publish them or replace their existing Cloudflare deployments.

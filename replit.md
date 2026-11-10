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
| LLC site | 5000 | Builds the React site, then runs Cloudflare Pages locally with its existing Functions. This is the default Preview. |
| Personal portfolio | 3000 | Builds the static portfolio, then serves it with Cloudflare Pages locally. Select its forwarded port in Preview to view it. |

Both servers bind to `0.0.0.0`. The portfolio's local port 3000 is forwarded to external port 3001 in `.replit`.

These workflows serve built files, not hot-reloading development servers. Restart the corresponding workflow after editing a site's source.

The workflow commands are recorded in `.replit`. The original local Vite workflow (`npm run dev:llc` with `npm run dev:api -w @aps/llc`) remains unchanged.

## External features and limits

- The portfolio needs no secrets or external runtime services.
- The LLC's `/api/health` works in the local Pages runtime.
- AI endpoints require `GEMINI_API_KEY`. No key was supplied during setup, so they currently return HTTP 503, `AI service not configured`. The existing Cloudflare local-development method is an ignored `apps/llc/.dev.vars` file; see `.dev.vars.example`. Never put a key in tracked files or frontend variables. Replit Secrets require explicit forwarding to the local Pages environment before they can be used by Functions.
- The LLC contact form needs its existing `MAILER` Cloudflare service binding. The deployed mail Worker is not connected to the local runtime, and real email delivery was not enabled or verified here. Do not claim local contact submissions are delivered.
- Existing Cloudflare deployment settings and DNS were not changed. In particular, do not enable inbound Cloudflare Email Routing on the LLC domain: the README warns that this would replace its Google Workspace MX records.

## Verification

Setup verification passed: builds for both sites, `npm run lint`, and all 158 tests from `npm test`. Both homepages rendered in browser screenshots. Local HTTP checks confirmed LLC health, LLC page routes, portfolio page routes, and the explicit missing-key AI response.

Known imported issues:

- `npm audit` reports one high-severity Zod advisory (GHSA-mrhx-c7xc-m3w5). Its suggested fix is a major-version upgrade, intentionally deferred rather than forcing a potentially breaking dependency change during environment setup.
- Wrangler warns about the LLC's existing catch-all `_redirects` rule. Checked LLC routes still return successfully.
- The LLC's existing Cloudflare analytics beacon can report a CORS error in a local screenshot; this does not prevent rendering.

This setup makes the sites available in development Preview. It does not publish them or replace their existing Cloudflare deployments.

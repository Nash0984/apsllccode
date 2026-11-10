# Applied Policy Systems multi-app workspace

This is a pnpm workspace preserving two existing sites and a Cloudflare mail
Worker. Do not redesign either site or replace the Cloudflare integrations.
Read `docs/workspace-migration.md` for current commands and compatibility notes.

## Development

- Node 22+; install with `pnpm install --frozen-lockfile`.
- LLC frontend: `artifacts/applied-policy-systems`, managed web workflow,
  preview `/`. `apps/llc` is a compatibility symlink, not a second source tree.
- API: managed API Server workflow, routing `/api` to the existing development
  gateway and private Cloudflare Pages runtime. No Vite API proxy is needed.
- Portfolio: original static site in `apps/portfolio`; separate artifact setup
  is follow-up work. Keep its generator, native CSS filters and script-free CSP.
- Mailer: `apps/mailer`; validation: `packages/shared`.

Use the managed workflows rather than root `pnpm dev`. Frontend changes
hot-reload; restart the API workflow after backend changes.

## Service preservation and safety

- Gemini uses the existing `GEMINI_API_KEY` secret and the Pages binding
  allow-list. Never log secrets, write them to files, or forward unrelated
  Replit credentials. A missing AI key must return an explicit 503.
- Development email was previously approved through `--email=gmail`.
  Preserve the fixed sender/recipient, account check, no automatic send retries,
  validation, Origin policy and safe failures. Removing the flag disables email;
  valid submissions then report 503, not success.
- Production uses the unchanged Cloudflare `MAILER` binding to `aps-mailer`.
  The expected disconnected local binding warning is harmless because the
  gateway handles development contact POSTs.
- Do not send real test email without approval. Do not log submissions,
  provider bodies or credentials.
- Do not enable inbound Cloudflare Email Routing: it would replace the
  domain's Google Workspace MX records.
- Do not deploy, purchase domains, change DNS or production credentials during
  this migration. Cloudflare's old npm build commands need an owner-controlled
  update before future builds from the pnpm workspace; see the migration notes.

## Checks and setup

`pnpm run lint`, `pnpm test`, and `pnpm run coverage` preserve the original checks.
Post-merge setup is fail-fast. It uses a frozen lockfile and avoids replacing
installed dependencies while live Wrangler previews are active.
The app does not use the scaffold database; do not add database dependencies
or perform a schema push.

Known imported behavior: Wrangler warns about the existing catch-all redirect.
Cloudflare analytics may log a local-preview beacon failure without affecting
the application. Neither is a migration regression.

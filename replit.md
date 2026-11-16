# Applied Policy Systems multi-app workspace

This is a pnpm workspace preserving two existing sites and a Cloudflare mail
Worker. Do not redesign either site or replace the Cloudflare integrations.
Read `docs/workspace-migration.md` for current commands and compatibility notes.

## Shared agent context

Read the root `AGENTS.md` for portable project instructions and `.agents/memory/MEMORY.md` for durable project context. Keep Replit workflow, runtime, secret-handling, and service-preservation guidance in this file; do not duplicate memory facts here.

## Development

- Handle one user-authorized app or artifact at a time. Identify its canonical
  source path and deployment target before editing; do not change neighboring
  projects without explicit direction.
- Node 26 and pnpm 10.26.1; install with `pnpm install --frozen-lockfile`.
  The base editor module provides Node 24; managed workflows use
  `bash scripts/with-node-runtime.sh` to select the official Node 26 runtime.
  New ordinary Shells activate it automatically through `.config/bashrc`;
  reopen older shells. Agent/workflow contexts retain the explicit launcher.
  On a fresh environment run `bash scripts/setup-node-runtime.sh`; see
  `docs/workspace-migration.md`. Do not remove the launcher just because the
  base module supplies pnpm: its absolute shebang also selects the older Node.
- LLC frontend and Pages Functions: `artifacts/applied-policy-systems`, managed
  web workflow, preview `/`. Cloudflare Pages builds from this canonical source.
- API: managed API Server workflow routes the LLC's `/api` requests through the
  Pages development gateway. The separate Express service currently exposes
  only its health route; this workspace does not establish a client for it. Do
  not treat it as the LLC API or an established mobile API. No Vite API proxy
  is needed.
- Portfolio: interactive app in `artifacts/personal-portfolio`, managed web
  workflow, preview `/personal-portfolio/`. The user explicitly requested an
  interactive, well-designed app rather than only a static-site port.
- Legacy portfolio: keep `apps/portfolio` and its generator, CSS filters and
  script-free CSP available for the existing Cloudflare build. The interactive
  artifact may run its own JavaScript; do not loosen the legacy site's CSP.
- Mailer: `apps/mailer`; validation: `packages/shared`.

Use the managed workflows rather than root `pnpm dev`. Frontend changes
hot-reload; restart the API workflow after backend changes.

## Service preservation and safety

- Gemini uses the existing `GEMINI_API_KEY` secret and the Pages binding
  allow-list. Never log secrets, write them to files, or forward unrelated
  Replit credentials. A missing AI key must return an explicit 503.
- Development backup email uses `--email=cloudflare` and the existing private
  mailer through installed Wrangler tooling; it requires standard Cloudflare
  authentication, not a platform connector. Production bindings are unchanged.
  Preserve the fixed sender/recipient, account check, no automatic send retries,
  validation, Origin policy and safe failures. Removing the flag disables email;
  valid submissions then report 503, not success.
- The source declares the Cloudflare `MAILER` binding to `aps-mailer`.
  Cloudflare now reports successful website deployments, but that does not
  establish a verified mail Worker, live contact delivery or an owner-approved
  release process. The local gateway handles contact POSTs independently.
- Do not send real test email without approval. Do not log submissions,
  provider bodies or credentials.
- Do not enable inbound Cloudflare Email Routing: it would replace the
  domain's Google Workspace MX records.
- Do not publish, purchase domains, change DNS or create production credentials
  without the user's decision. The owner updated the LLC Pages build command and
  watch paths for the pnpm workspace. Cloudflare auto-deployment is enabled, so
  a push can publish changes. See the migration notes and current verification
  record; never equate hosting status with approved operational readiness.

## Checks and setup

`pnpm run lint`, `pnpm test`, and `pnpm run coverage` preserve the original checks.
Post-merge setup is fail-fast. It uses an incremental pnpm install with a frozen
lockfile, runs checks, and builds both sites. Never use a clean reinstall while
live previews are active, and do not reject a merge simply because the installed
lockfile needs updating.
The app does not use the scaffold database; do not add database dependencies
or perform a schema push.

Known imported behavior: Wrangler warns about the existing catch-all redirect.
Cloudflare analytics may log a local-preview beacon failure without affecting
the application. Neither is a migration regression.

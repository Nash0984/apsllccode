# Multi-app workspace

## Preserved applications

The LLC application is now `artifacts/applied-policy-systems`, package
`@workspace/applied-policy-systems`, preview `/`. Its original React components,
USWDS Sass, self-hosted fonts, assets, tests, privacy notices, explicit submission
flows, Pages Functions, Gemini configuration and mailer binding are retained.
`apps/llc` is a relative compatibility symlink to this directory, so existing
test paths, scripts and links still resolve to the same source, not a second copy.

The interactive personal portfolio is a separate web artifact in
`artifacts/personal-portfolio`, package `@workspace/personal-portfolio`, preview
`/personal-portfolio/`, with its own managed workflow. It retains the original
professional content and brand assets, with client-side browsing interactions.
The user expanded the port-only scope to request a well-designed interactive app.
The original static portfolio remains in `apps/portfolio`, including its generator,
pages, tests, self-hosted fonts, CSS filters and script-free CSP, so its existing
Cloudflare build still works. The mail Worker remains in `apps/mailer`; shared
validation remains in `packages/shared`.
Legacy `@aps/*` names are retained for these packages to preserve consumers.

## Commands

Use Node 22 or newer and `pnpm install --frozen-lockfile` at the repository root.

- `pnpm run lint`: existing LLC and mailer checks.
- `pnpm test`: all original application and development-adapter tests.
- `pnpm run coverage`: original coverage reporting.
- `pnpm run build:llc`: Cloudflare-compatible `dist` build.
- `pnpm run build:portfolio`: original static generator.
- `pnpm run build:portfolio:app`: interactive portfolio build, using its managed
  artifact's build environment.

Start the managed **Applied Policy Systems**, **API Server**, and
**Graham O’Neill — Portfolio** workflows for Replit preview. The LLC frontend
uses Vite at `/`; the API artifact owns `/api`, and the portfolio owns
`/personal-portfolio/`.
There is no Vite API proxy. Ports are supplied by the managed workflows.
The API artifact runs the original development gateway and a private Wrangler
Pages runtime, not the scaffold Express server. Functions stay beside the LLC
source because Cloudflare discovers them there and they share policy config.

The gateway preserves the approved `--email=gmail` development mode, fixed
sender/recipient, startup account check, no retries, and safe error responses.
Without that flag contact submissions explicitly report an unavailable service.
No migration verification sends real email. Gemini secrets are forwarded using
the existing environment allow-list, never logged or written into files.

Post-merge setup uses a frozen pnpm lockfile, checks and tests before building.
It uses pnpm's incremental, versioned dependency store rather than wiping
`node_modules` or rejecting dependency updates while previews are active.
Workflow reconciliation follows installation; failures must not be ignored.

## Explicit scaffold differences and production compatibility

The automatic migration scripts did not detect the nested Cloudflare layout.
The app has no application database, so no database schema push was performed.
The existing fetch clients and hand-written validation contracts were kept:
generated hooks or Express rewrites would alter this runtime unnecessarily.
The unused database and Express scaffold files remain available, but are not
substitutes for the original services.

The Wrangler configs, Pages project name, mailer service binding, production
headers, redirects, secrets, domains and DNS have not changed. Do not publish
or modify production settings as part of this migration.

**Future Cloudflare builds:** the old documented `npm ci` / `@aps/llc` workspace
build command is incompatible with the scaffold's pnpm-only installation.
When the owner chooses to update production builds, use repository-root
`pnpm install --frozen-lockfile && pnpm run build:llc`; the output remains
`artifacts/applied-policy-systems/dist` (also reachable as `apps/llc/dist`).
Include `artifacts/applied-policy-systems/**` and `pnpm-lock.yaml` in build
watch paths. These are documented requirements, not changes made to Cloudflare.

Production continues to send mail through the Cloudflare `MAILER` binding.
Do not enable Cloudflare inbound Email Routing: the domain uses Google Workspace
MX records. Replit's generic static publish target is not a replacement for
Cloudflare Pages Functions and the mail Worker.

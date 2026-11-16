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

Use Node 26 and pnpm 10.26.1 with `pnpm install --frozen-lockfile` at the
repository root. The root `.nvmrc`, both Pages app roots, CI, and both Cloudflare
Pages projects select major 26, accepting later Node 26 patch releases. Full CI
has passed on the official Node 26.13.1 runtime; a subsequent hosted Pages build
has not been verified.

**Deferred Replit runtime setup:** the Replit module still provides Node 24,
despite the Node 26 application requirement. Its managed package index rejected
the Node 26 package. At the owner's request, finish and verify the runtime setup
after migrating away from Replit, or have another coding agent (Gemini or Claude)
apply it. Do not treat the current Replit runtime as aligned with CI and Pages.

- `pnpm run lint`: LLC/mailer checks, portfolio type checks and security lint.
- `pnpm test`: application, browser, gateway and repository-tooling regressions.
- `pnpm run ci`: full type checks, lint, tests and current application builds.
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

## Explicit scaffold differences and Cloudflare configuration

The automatic migration scripts did not detect the nested Cloudflare layout.
The app has no application database, so no database schema push was performed.
The existing fetch clients and hand-written validation contracts were kept:
generated hooks or Express rewrites would alter this runtime unnecessarily.
The unused database and Express scaffold files remain available, but are not
substitutes for the original services.

The Wrangler configs, Pages project name, mailer service binding, headers,
redirects, secrets, domains and DNS remain unchanged. The owner updated
the `apsllccode` Pages build command to use the pnpm workspace and added the
current application directory and pnpm lockfile to its build watch paths. This
settings-only change did not start a build or publish a new release.

After a production Pages release, run `pnpm run smoke:aps-domains`. The check
requests both `appliedpolicysystems.com` and `www.appliedpolicysystems.com`,
confirms successful responses contain the Applied Policy Systems LLC page
identity, and reports failures against the affected domain.

The `apsllccode` Pages build runs from `apps/llc` with
`cd ../.. && pnpm install --frozen-lockfile && pnpm run build:llc`; the output
remains `artifacts/applied-policy-systems/dist` (also reachable as
`apps/llc/dist`). Its watch paths retain the existing entries and include
`artifacts/applied-policy-systems/**` and `pnpm-lock.yaml`.

The Cloudflare configuration declares a `MAILER` service binding for the contact
Worker; that declaration is not evidence of deployed contact delivery.
A later read-only reconciliation confirmed successful Cloudflare website
deployments and automatic deployment on watched pushes. This supersedes the
earlier absence-of-hosting assumption, not the requirement for an owner-approved
release process. See [current verification](repository-verification.md) for
the historical runtime observations and remote CI blocker. The Node 26 target
and deferred Replit exception above supersede the earlier Node 24 target.
Do not enable Cloudflare inbound Email Routing: the domain uses Google Workspace
MX records. Replit's generic static publish target is not a replacement for
Cloudflare Pages Functions and the mail Worker.

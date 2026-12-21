# Multi-app workspace

## Preserved applications

The LLC application is `artifacts/applied-policy-systems`, package
`@workspace/applied-policy-systems`, preview `/`. Its original React components,
USWDS Sass, self-hosted fonts, assets, tests, privacy notices, explicit submission
flows, Pages Functions, Gemini configuration and mailer binding are retained.
Scripts, tests, docs and Cloudflare Pages use this canonical source directory
directly; there is no duplicate app or compatibility symlink.

The interactive personal portfolio is a separate web artifact in
`graham-oneill-website/artifacts/personal-portfolio`, package `@workspace/personal-portfolio`, preview
`/personal-portfolio/`, with its own managed workflow. It retains the original
professional content and brand assets, with client-side browsing interactions.
The user expanded the port-only scope to request a well-designed interactive app.
The original static portfolio is preserved in `graham-oneill-website/apps/staticGFO`, including its
generator, pages, tests, self-hosted fonts, CSS filters and script-free CSP. It
is a local reference, not a publishing target. The mail Worker remains in `apps/mailer`; shared
validation remains in `packages/shared`.
Legacy `@aps/*` names are retained for these packages to preserve consumers.

## Commands

Use Node 26 and pnpm 10.26.1 with `pnpm install --frozen-lockfile` at the
repository root. The root `.nvmrc`, both Pages app roots, CI, and both Cloudflare
Pages projects select major 26, accepting later Node 26 patch releases. Full CI
has passed on the official Node 26.13.1 runtime; a subsequent hosted Pages build
has not been verified.

On a new computer, install Node with `nvm install` (it reads `.nvmrc`) and run
`corepack enable` so pnpm matches `packageManager`. The Windows with WSL 2 steps
are in [getting started](getting-started.md#set-up-a-computer-windows-with-wsl-2).
Every package script starts with `scripts/check-node-runtime.mjs --preflight`,
which stops with an error on any other Node major.

- `pnpm run lint`: LLC/mailer checks, portfolio type checks and security lint.
- `pnpm test`: application, browser, gateway and repository-tooling regressions.
- `pnpm run ci`: full type checks, lint, tests and current application builds.
- `pnpm run coverage`: original coverage reporting.
- `pnpm run build:llc`: Cloudflare-compatible `dist` build.
- The portfolio and the historical static portfolio moved to the `graham-oneill-website` repository on November 23, 2026, with their build commands.

For local previews, run `pnpm run dev:llc` and `pnpm --filter @workspace/api-server run dev`
in separate terminals (ports 5173 and 5000).
The LLC's Vite server forwards `/api` to the gateway.
The API artifact's development command runs the original gateway and a private
Wrangler Pages runtime for the LLC; this is separate from the Express service.
The Express service currently exposes only its health route, and this workspace
does not establish its intended client. Functions stay beside the LLC source
because Cloudflare discovers them there and they share policy config.

The original migration preserved the then-approved `--email=gmail` development
mode. The subsequent portability closeout replaced its platform CLI/identity
dependency with `--email=cloudflare`, using the existing private mailer.
It requires valid Cloudflare remote-worker authentication; if unavailable,
the API remains available and submissions report an honest unavailable response.
Production mailer bindings are unchanged.
No migration verification sends real email. Gemini secrets are forwarded using
the existing environment allow-list, never logged or written into files.

## Explicit scaffold differences and Cloudflare configuration

The automatic migration scripts did not detect the nested Cloudflare layout.
The app has no application database, so no database schema push was performed.
The existing fetch clients and hand-written validation contracts were kept:
generated hooks or Express rewrites would alter this runtime unnecessarily.
The database scaffolding (`lib/db`) was removed in December 2026. The separate Express service
currently exposes only its health route; do not treat it as a substitute for
the LLC Pages Functions or as a mobile backend without a linked client contract.

The Wrangler configs, Pages project name, mailer service binding, headers,
redirects, secrets, domains and DNS remain unchanged. The `apsllccode` Pages
project builds from the canonical artifact directory. Its build command uses
the pnpm workspace, and its watch paths include the artifact directory and lock
file. Removing the compatibility symlink and updating these settings did not
start a build or publish a new release.

After a production Pages release, run `pnpm run smoke:aps-domains`. The check
requests both `appliedpolicysystems.com` and `www.appliedpolicysystems.com`,
confirms successful responses contain the Applied Policy Systems LLC page
identity, and reports failures against the affected domain.

The `apsllccode` Pages build runs from `artifacts/applied-policy-systems` with
`cd ../.. && pnpm install --frozen-lockfile && pnpm run build:llc`; the output
remains `artifacts/applied-policy-systems/dist`. Its watch paths retain the
existing entries and include `artifacts/applied-policy-systems/**` and
`pnpm-lock.yaml`.

The Cloudflare configuration declares a `MAILER` service binding for the contact
Worker; that declaration is not evidence of deployed contact delivery.
A later read-only reconciliation confirmed successful Cloudflare website
deployments and automatic deployment on watched pushes. This supersedes the
earlier absence-of-hosting assumption, not the requirement for an owner-approved
release process. See [current verification](repository-verification.md) for
the historical runtime observations and remote CI blocker. The Node 26 target
above supersedes the earlier Node 24 target.
Do not enable Cloudflare inbound Email Routing: the domain uses Google Workspace
MX records.

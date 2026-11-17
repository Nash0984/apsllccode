# Multi-app workspace

## Preserved applications

The LLC application is `artifacts/applied-policy-systems`, package
`@workspace/applied-policy-systems`, preview `/`. Its original React components,
USWDS Sass, self-hosted fonts, assets, tests, privacy notices, explicit submission
flows, Pages Functions, Gemini configuration and mailer binding are retained.
Scripts, tests, docs and Cloudflare Pages use this canonical source directory
directly; there is no duplicate app or compatibility symlink.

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

### Developer command runtime inventory

Root and configured workspace manifests use explicit Node preflights for
development, build, test, coverage, CI, lint, typecheck, and API code generation.
The remaining maintenance entry points are classified as follows:

| Location | Commands | Runtime handling |
| --- | --- | --- |
| Root | `check:dependencies`, `check:licenses`, `licenses:report`, `check:agent-memory`, `claims:check-links`, `smoke:aps-domains`, `docs:sync` | Explicit preflight before tools, network requests, or writes |
| Personal portfolio | `resume:generate`, `resume:check-evidence`, `resume:evidence-report`, `claims:check` | Explicit preflight, including direct filtered invocations |
| Root | `check:node-runtime` | Checks the active runtime itself, then configuration alignment |
| Root and shell scripts | `preinstall`, runtime setup/activation/launcher | Bootstrap and recovery remain usable without a supported active Node |
| API and frontend packages | `start`, `serve`, `preview` | Production/serving commands unchanged |
| Mailer and database packages | `deploy`, `push`, `push-force` | Deployment/database mutations, not maintenance checks; unchanged |
| APS and scripts packages | `clean`, `hello` | Shell cleanup and example utility, not maintenance checks; unchanged |

Packages without scripts introduce no command entry points. The documentation
handoff manifest is outside the configured workspace and defines no scripts.
The regression discovers configured packages through pnpm and enforces guards
for maintenance command families as well as the existing quality commands.
It substitutes tools only in temporary fixtures, so it cannot publish docs,
contact production domains, or regenerate résumé files.

**Replit runtime setup:** the base module still provides Node 24, but the
managed development and validation workflows now select official Node 26
through `scripts/with-node-runtime.sh`. The earlier deferral has been superseded.
The module catalog and configured Nix channel could not supply 26; that was
not evidence that Node 26 itself was unavailable.

On a fresh environment, run `bash scripts/setup-node-runtime.sh`. It uses the
upstream MIT-licensed nvm version manager recommended by Node.js, installs the
latest binary patch of the major in `.nvmrc`, and verifies the archive's SHA-256
against nodejs.org. Run it again deliberately to take later patch updates.
Toolchain downloads remain in ignored `generated-artifacts/toolchains/`, not
Git or deployed website assets. Installation requires upstream HTTPS access.

New ordinary Replit Shells automatically activate Node 26 through the project's
`.config/bashrc`; bare `node` and `pnpm` commands use it without a manual prefix.
Reopen an existing shell to pick up the startup change. A fresh interactive
shell was verified to select Node 26.13.1 and run pnpm itself under that runtime.

Replit skips this interactive startup hook for agent/workflow contexts. Those
entrypoints retain the launcher, for example
`bash scripts/with-node-runtime.sh pnpm run ci`. Both paths source the same
activation logic. On CI or another machine already running Node 26 the launcher
uses that native runtime without downloading anything.

The launcher exposes only the installed Nix `libatomic` library when required,
not an entire older GCC library directory. It also runs the existing pnpm
JavaScript entrypoint under the selected Node, avoiding its Nix Node-24 shebang.
It never silently downgrades, downloads on workflow startup, changes credentials
or weakens the package preflight guard. If a required runtime/library is missing,
it stops with an error rather than using an unverified fallback.

- `pnpm run lint`: each discovered package's `lint` script, plus the interactive
  portfolio's existing typecheck and root security lint. Packages without a
  `lint` script are skipped.
- `pnpm run typecheck`: build root TypeScript library references, then run each
  discovered package's `typecheck` script. Both root commands follow
  `pnpm-workspace.yaml`; packages are checked once, without recursively invoking
  the root scripts.
- `pnpm test`: application, browser, gateway and repository-tooling regressions.
- `pnpm run ci`: full type checks, lint, tests and current application builds.
- `pnpm run coverage`: original coverage reporting.
- `pnpm run build:llc`: Cloudflare-compatible `dist` build.
- `pnpm run build:portfolio`: original static generator.
- `pnpm run build:portfolio:app`: interactive portfolio build, using its managed
  artifact's build environment.

Start the managed **Applied Policy Systems**, **API Server**, and
**Graham O’Neill — Portfolio** workflows for Replit preview. The LLC frontend
uses the shared esbuild site launcher at `/`; the API artifact owns `/api`, and the portfolio owns
`/personal-portfolio/`.
There is no frontend API proxy. Ports are supplied by the managed workflows.
The site launcher preserves the production output directories and base paths.
Source changes rebuild before the next request; refresh the browser to load
them (React Fast Refresh is not provided). API schema generation uses
`@hey-api/openapi-ts`; run `pnpm --filter @workspace/api-spec run codegen`
after changing the OpenAPI contract.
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

Post-merge setup uses a frozen pnpm lockfile, checks and tests before building.
It uses pnpm's incremental, versioned dependency store rather than wiping
`node_modules` or rejecting dependency updates while previews are active.
Workflow reconciliation follows installation; failures must not be ignored.

## Explicit scaffold differences and Cloudflare configuration

The automatic migration scripts did not detect the nested Cloudflare layout.
The app has no application database, so no database schema push was performed.
The existing fetch clients and hand-written validation contracts were kept:
generated hooks or Express rewrites would alter this runtime unnecessarily.
The database scaffolding remains available. The separate Express service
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
and deferred Replit exception above supersede the earlier Node 24 target.
Do not enable Cloudflare inbound Email Routing: the domain uses Google Workspace
MX records. Replit's generic static publish target is not a replacement for
Cloudflare Pages Functions and the mail Worker.

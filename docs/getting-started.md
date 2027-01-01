# Getting started

## Requirements

- Node 26, matching the root `engines` constraint and CI.
- pnpm 10.26.1, pinned by the root `packageManager`.

## Set up a computer (Windows with WSL 2)

The owner's computer runs Windows. Work inside WSL 2 (Ubuntu), Microsoft's
supported Linux environment for Node.js development. Keep the clone in the
Linux file system (for example `~/apsllccode`), not under `/mnt/c`, so installs
and file watching stay fast.

```sh
# Once per computer, in the Ubuntu terminal:
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.41.0/install.sh | bash
# Open a new terminal, then:
git clone https://github.com/Nash0984/apsllccode.git
cd apsllccode
nvm install          # reads .nvmrc (Node 26)
corepack enable      # supplies pnpm 10.26.1 from packageManager
pnpm install --frozen-lockfile
```

Run `nvm use` in each new terminal, or set `nvm alias default 26` once.
Sign in to GitHub with the GitHub CLI (`gh auth login`) or Git Credential
Manager. Sign in to Cloudflare with `pnpm --filter @workspace/applied-policy-systems
exec wrangler login` only when you run the local API gateway with email enabled.

References: [Node.js on WSL](https://learn.microsoft.com/windows/dev-environment/javascript/nodejs-on-wsl),
[nvm](https://github.com/nvm-sh/nvm), [Corepack](https://nodejs.org/api/corepack.html).

Do not use npm workspaces or create a second lockfile.

## Start a coding-agent session

Open the repository root. [`AGENTS.md`](../AGENTS.md) is the shared project
guide, and [`CLAUDE.md`](../CLAUDE.md) imports it without duplicating rules.

- **Google Antigravity (Remote, App, CLI `agy`, IDE/extensions)**: Automatically loads [`AGENTS.md`](../AGENTS.md), on-demand workspace skills in `.agents/skills/`, and safety hooks in `.agents/hooks.json`. In Antigravity Remote cloud sessions, [`.agents/environment.json`](../.agents/environment.json) runs [`.agents/setup-env.sh`](../.agents/setup-env.sh) to install Node 26, `pnpm@10.26.1`, locked workspace dependencies, and Playwright Chromium.
- **Claude Code**: In a fresh session, run `/context all` and check **Memory files** for `CLAUDE.md` and its `AGENTS.md` import. If the import is missing, check Claude Code's project-instruction setting and any import prompt before relying on the session. See [Anthropic's instruction-loading guide](https://code.claude.com/docs/en/memory#agents-md).
- **Codex / other tools**: [Codex loads `AGENTS.md` directly](https://developers.openai.com/codex/guides/agents-md/); for tools that do not load it, supply the root file explicitly.

## Local previews

Run each command in its own terminal from the repository root. Windows browsers
reach WSL 2 servers at `localhost`.

| Site | Command | Address | Purpose |
| --- | --- | --- | --- |
| Applied Policy Systems LLC — Business Website | `pnpm run dev:llc` | `http://localhost:5173/` | LLC site; forwards `/api` to the gateway below |
| Applied Policy Systems Development API | `pnpm --filter @workspace/api-server run dev` | `http://localhost:5000/api/health` | Runs the LLC Pages Functions locally; needed for the contact form |

`PORT` overrides a site's port. `API_PORT` tells the LLC site where the gateway
listens when its `PORT` is changed. Local previews are separate from the
[public Cloudflare deployment](deployment.md).

The LLC API development entrypoint runs the Pages Functions locally. Those
functions remain in `artifacts/applied-policy-systems/functions/` so Cloudflare
discovers them alongside the LLC site.

The API gateway starts with contact email disabled. To opt into the private
Cloudflare mailer, run this command:

```sh
pnpm --filter @workspace/api-server run dev -- --email=cloudflare
```

This uses the existing Wrangler tooling and Cloudflare authentication; it adds
no dependency or email provider. Startup checks the private binding with a GET
request that does not send email. If access is unavailable, the API stays up
and reports that delivery is unavailable. Email enabled this way shares the
Worker's recipient budget. Do not enable it or send test mail without owner
approval.

## AI configuration

The repository has no server-side AI endpoints or runtime use of
`GEMINI_API_KEY`; the retired `/api/ai/*` endpoints and `aps-ai-rate-limits`
Worker code were removed from the repository on December 31, 2026. Cloudflare
production still lists a `GEMINI_API_KEY` variable and an `aps-ai-rate-limits`
Worker. This repository check did not read the key value or change either
resource; verify other consumers and obtain owner approval before removing them.
The committed `.dev.vars.example` documents optional tool-link overrides for
standalone Wrangler development; `.dev.vars` is ignored by Git.

## Check the workspace

For a fresh machine, provision the browser matching the locked Playwright version:

```sh
pnpm --filter @workspace/applied-policy-systems exec playwright install --with-deps chromium
```

Then:

```sh
pnpm run ci
pnpm run check:dependencies
pnpm run check:licenses
pnpm run check:agent-memory
```

`ci` covers full type checks, lint, tests and application builds. Browser
regressions use synthetic data and fake providers; they must not send real email
or spend AI quota. A passing local run does not establish remote CI enforcement
or deployed service bindings.

## Build individual sites

| Command | Output |
| --- | --- |
| `pnpm run build:llc` | `artifacts/applied-policy-systems/dist` |

See the root repository README, [quality guide](code-quality.md) and
[deployment precautions](deployment.md) for the remaining boundaries.

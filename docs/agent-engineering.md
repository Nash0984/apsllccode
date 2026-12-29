# Project workflow guide

Scope: this repository (`Nash0984/apsllccode`). This map points to the current
authority for each concern. It grants no permission to run, commit, push, merge
or publish; [`AGENTS.md`](../AGENTS.md) and the task's own limits govern.
It is not listed in `docs/SUMMARY.md`, so the GitBook sync does not publish it.

## Where to look

| Concern | Read when | Authoritative source |
| --- | --- | --- |
| Instructions and release safety | Every task | [`AGENTS.md`](../AGENTS.md) (imported by [`CLAUDE.md`](../CLAUDE.md)) |
| Project memory | Before any repository work, including review | [Memory index](../.agents/memory/MEMORY.md), [conventions](../.agents/memory/README.md) |
| Packages and responsibilities | Choosing where a change belongs | [Docs overview](README.md) (apps, artifacts, lib, packages tables) |
| Engineering standards | Changing behavior, security, AI or data flow | [Code quality](code-quality.md), [engineering quality review](engineering-quality-review.md), [engineering review lessons](../.agents/memory/engineering-review-lessons.md) |
| Checks | Verifying a change; working directory is the repository root | [`package.json`](../package.json) scripts (`ci`, `ci:cloudflare`, `test`, `lint`, `typecheck`), [Code quality](code-quality.md) |
| Environment | Setting up a computer or session | [Getting started](getting-started.md), [`.nvmrc`](../.nvmrc), [`.agents/environment.json`](../.agents/environment.json), root `packageManager` and `engines` |
| Workspace skills and hooks | Task runbooks and command safety guards | `.agents/skills/`, `.agents/hooks.json` |
| Release and deployment | Anything that could reach `main` | [Deployment](deployment.md), [merge and release readiness](../.agents/memory/merge-release-readiness.md) |
| Pull requests and naming | Opening or reviewing one | [PR template](../.github/pull_request_template.md), adoption record below |
| Current repository state | Before trusting branch or release claims | [Repository verification](repository-verification.md) (dated; re-check live state) |

## Adoption record

Approach: Adopt our recommended baseline (selected by the user, 2026-12-04).
Workflow selection: On demand (selected by the user, 2026-12-04).
The approach does not accept any proposal below.

| Practice | Disposition | Source or decision | Scope and rationale |
| --- | --- | --- | --- |
| Node, pnpm and lockfile rules | Established | [Getting started](getting-started.md), `AGENTS.md` | One lockfile, pnpm only, runtime guard on every package command |
| Release and service safety | Established | `AGENTS.md` | No merge, DNS, purchase or production credential without the owner |
| Memory index and topic files | Established | [Memory conventions](../.agents/memory/README.md), `pnpm run check:agent-memory` | Source claims are re-verified before use |
| Test identity and coverage guards | Established | `scripts/check-workspace-tests.mjs`, `scripts/check-test-coverage.mjs` run by `pnpm test` | Enforced by the test script |
| Agent-engineering skills | Accepted (on demand) | This record | Invoke a skill when a task matches; no routing block in `AGENTS.md` |
| Stable rule IDs and a standards index | Proposed | No adoption decision | Rules sit in several documents; an index would help if they become hard to find. Blocks nothing |
| ADR folder | Proposed | No adoption decision | No ADRs exist. Add one only for a real tradeoff worth recording. Blocks nothing |
| Glossary | Proposed | No adoption decision | Domain terms (JAWN, QC, VITA) live in memory and review docs. Blocks nothing |
| Requirements tracker | Accepted | User choice, 2026-12-04 | No issue tracker; work and requirements are tracked in pull requests on `Nash0984/apsllccode` |
| Commit and branch naming | Accepted | User choice, 2026-12-04; updated 2026-12-23 | Commit subject: short, present-tense, imperative (for example "Remove artifacts/mockup-sandbox"). Branches: `feat/<topic>`, `fix/<topic>`, or `chore/<topic>` for general work (or `claude/<topic>` for Claude Code sessions). Conventional-commit prefixes are not used |
| Dead links in dated records | Declined | User choice, 2026-12-04 | Links into removed folders stay as written; the main indexes carry recovery notes for commit `9b0cb4f` |

## Coverage

Inspected: instruction files, memory index, docs index, root manifest, deployment,
getting-started, code-quality, PR template, workspace layout, recent history.
Not read: source of `artifacts/*`, `apps/*`, `lib/*` and `packages/shared`, the
individual memory topics, and `.codacy` configuration. No package has its own
`AGENTS.md`. The [GitHub Actions workflow](../.github/workflows/ci.yml) runs
`bash scripts/verify.sh --full` on pushes and pull requests targeting `main`;
the Cloudflare Pages build separately runs `ci:cloudflare` per
[Code quality](code-quality.md). The separate
[GitBook sync workflow](../.github/workflows/gitbook-sync.yml) automatically
syncs the 6 public `docs/` pages to GitBook on pushes to `main` (and via manual
`workflow_dispatch`) when the `GITBOOK_TOKEN` GitHub Actions secret is set. No
command was run.

## Workspace and companion skills

Six repository-specific Antigravity skills live in `.agents/skills/` and load on demand:

| Skill | When to load |
| --- | --- |
| `aps-verify` | Running `lint`, `test`, Playwright browser tests, `ci`, `verify.sh --full`, or manual video checks |
| `cloudflare-workers-pages` | Developing or troubleshooting the Pages site, Pages Functions, `aps-mailer`, `aps-ai-rate-limits`, Durable Object, Email Sending, or Turnstile |
| `github-cloudflare-release` | Managing PRs with `gh`, conserving Cloudflare Pages build slots (`[CF-Pages-Skip]`), reading real check runs, or running post-deploy smoke checks |
| `gemini-ai-demos` | Updating Gemini Pages Functions (`artifacts/applied-policy-systems/functions/api/ai/` and `artifacts/applied-policy-systems/server/gemini.ts`), rate limits, or `@google/genai` usage |
| `website-claims-and-docs` | Editing `lib/website-claims` (and checking sync with `Nash0984/graham-oneill-website`), `docs/`, GitBook sync, or `.agents/memory/` |
| `web-ui-and-a11y` | Editing USWDS/React UI, accessibility, Core Web Vitals, SPA metadata, company voice, or manual walkthrough videos |

Companion plugin and platform skills onboarded for this stack:

| Area | Skills | Notes |
| --- | --- | --- |
| GitHub | `github` | Official `gh` CLI for PRs, check runs, Actions logs, Dependabot, and cross-repo lookups |
| Cloudflare | `cloudflare`, `wrangler`, `workers-best-practices`, `workers-development`, `durable-objects`, `cloudflare-email-service`, `turnstile-spin` | All three apps use `wrangler.toml` with locked Wrangler; do not run `cf migrate` unless asked |
| Google | `gemini-api-dev`, `finding-google-skills` | Use `gemini-api-dev` for `@google/genai` with `GEMINI_API_KEY`; use `finding-google-skills` for on-demand catalog lookup (such as `retrieving-developer-knowledge`). Vertex AI, Firebase, Cloud Run, and GCP database skills do not apply to this Cloudflare-hosted, database-free site |
| Web, UI, accessibility & performance | `modern-web-guidance`, `a11y-debugging`, `chrome-devtools`, `web-perf`, `debug-optimize-lcp` | Pair with `web-ui-and-a11y` for HTML/CSS/DOM, WCAG, and Core Web Vitals work |
| Environment & customizations | `env-setup`, `agy-customizations` | Cloud setup lives in `.agents/environment.json` and `.agents/setup-env.sh`; command safety hooks live in `.agents/hooks.json` |

## Skills for later tasks

On demand means asking for the skill by outcome:

| Outcome | Skill |
| --- | --- |
| Plan only | `plan-change` |
| Full workflow | `deliver-change` |
| Implement an accepted slice | `implement-change` |
| Verify only | `verify-change` |
| Analyze a change | `review-change` |
| Review a GitHub PR | `review-pr` |
| Correct review findings | `remediate-findings` |
| Authorized commit, push, draft PR | `publish-change` |
| Refresh this guide | `setup-project` |

The skills come from the agent-engineering plugin. A session without it cannot
use them; this guide does not install anything.

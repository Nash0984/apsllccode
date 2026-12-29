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
[Code quality](code-quality.md). No command was run.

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

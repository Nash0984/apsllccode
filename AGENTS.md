# Shared Project Instructions

This is the shared entry point for repository work. Start at the repository root with these instructions loaded. Google Antigravity and Codex load `AGENTS.md` automatically, and Claude Code imports it via [`CLAUDE.md`](CLAUDE.md). For any other tool or delegated session, supply this file explicitly if it is not loaded. Loading instructions gives an agent context; it does not enforce compliance.

On-demand task runbooks live in `.agents/skills/` (loaded automatically by Antigravity when relevant), and workspace safety hooks live in `.agents/hooks.json`.

## Read Project Memory

Before starting repository work, including a review, read [the project memory index](.agents/memory/MEMORY.md). Follow only the topic links relevant to the task, and verify source-based claims against the current source before relying on them. Treat user-confirmed facts, verified implementation, dated historical findings, and inference as different evidence. Respect the user's stated scope and correct a stale note only when the replacement is verified.

The detailed project context lives in `.agents/memory/` topic files. Keep each durable fact in its relevant topic rather than duplicating it in another instruction file. See [.agents/memory/README.md](.agents/memory/README.md) for provenance, privacy, correction, and review conventions.

## Find The Right Source

For planning, implementation, verification and review, read the [project workflow guide](docs/agent-engineering.md). It maps each concern to its current owner and records which practices are adopted.

## JAWN Brand

JAWN products are separate from this site. Their brand kit starts at `docs/brand/README.md` in the jawn_the_younger repository. It is a proposal that the owner has not approved. This site's voice follows `docs/website-voice.md`.

## Keep Instructions In Their Right Place

Use this file for project-level guidance. Do not place private, cross-project preferences or personal context in shared project files.

## Where Work Happens

GitHub (`Nash0984/apsllccode`, branch `main`) is the single source of truth. Code changes are made on a branch, by a pull request, from a cloud agent session (Antigravity or Claude Code) or a local clone (Windows with WSL 2 is the owner's setup). Cloudflare Pages builds the site from `main`. grahamoneill.com lives in `Nash0984/graham-oneill-website`. Replit is retired: do not add Replit files, workflows, packages or environment variables. See [docs/getting-started.md](docs/getting-started.md) and [docs/deployment.md](docs/deployment.md).

## Service And Release Safety

- Handle one owner-authorized site or package at a time; do not change neighboring projects without direction.
- Gemini uses the existing `GEMINI_API_KEY` secret through the Pages binding allow-list. Never log secrets or write them to files. A missing AI key returns an explicit 503.
- Contact delivery uses the private `aps-mailer` Worker. Keep the fixed sender and recipient, no automatic send retries, validation, Origin policy and safe failures. Do not send real test email without approval, and do not log submissions, provider bodies or credentials.
- Do not enable inbound Cloudflare Email Routing on `appliedpolicysystems.com`: it would replace the domain's Google Workspace MX records.
- Merging into `main` can publish a site. Do not merge, publish, purchase domains, change DNS or create production credentials without the owner's decision.
- Career facts live in `lib/website-claims`. The portfolio repository keeps its own copy of the facts it shows; when a shared fact changes, change both copies.
- Do not link to the owner's Google Drive (Drive, Docs, Sheets or file downloads) from any file in this repository. `scripts/no-google-drive-links.test.mjs` fails the tests if one appears.
- The sites use no database; do not add database dependencies or run a schema push.
- Known imported behavior: Wrangler warns about the existing catch-all redirect. Neither it nor a local-preview analytics beacon failure is a regression.

## Before You Push

These come from the 94 failed Cloudflare builds in December 2026 (43 failed a test, 36 failed the stale-video rule, 11 lint and 4 type errors). Each one cost a slot in a single shared build line.

- Run `pnpm run lint` and `pnpm test` before every push, and read the exit code. A `| grep` on the output once hid a failing last step.
- In a browser test, wait for the page's own content, such as its heading, before scrolling or pressing a key. `goto` returns before a page is drawn. Nineteen failed builds came from tests that acted too early.
- Cloudflare ran one build at a time across both sites in December 2026 (measured over 37 builds), and Cloudflare's documented Free limit is 500 builds a month. The account's plan is not confirmed. Start the commit message of an in-progress push with `[CF-Pages-Skip]` and leave the last push of a branch without it, so the pull request still gets its build. It skipped the build in 15 of 15 commits here that used it.
- Say a build passed only after reading its real result: the check run on GitHub, or the deployment and its log through the Cloudflare API. A comment from a bot is not the result.
- Before fixing a review finding on a branch you did not start, run `git fetch` and read the branch's newest commits. Another session may have fixed it already, and two sessions have fixed the same finding twice.
- No video check runs in `pnpm test`, the Cloudflare build or a pull request's checks (owner, December 19, 2026: "Any video related gate should be removed"). The video checks run by hand: `pnpm --dir artifacts/applied-policy-systems run videos:test` for the files and captions, and `videos:check-fresh` for staleness.

## Maintain Memory Safely

Use the topic-file and index rules in `.agents/memory/README.md`. Never record secrets, credentials, unnecessary personal or sensitive information, or conversation-local task identifiers. Source code, file names, and current configuration are discoverable from the project and do not need redundant long-term memory entries.

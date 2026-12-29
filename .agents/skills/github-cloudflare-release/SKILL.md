---
name: github-cloudflare-release
description: >-
  Use this skill when managing GitHub branches and pull requests with gh,
  conserving Cloudflare Pages build slots, inspecting real GitHub Actions or
  Cloudflare Pages check runs, or running owner-approved post-deploy smoke
  checks for appliedpolicysystems.com.
---

# GitHub PRs, CI & Cloudflare Release Checks

Load the `github` plugin skill alongside this runbook for `gh` CLI conventions (including REST fallback if GraphQL writes return HTTP 403) and the `cloudflare` skill when diagnosing proxied HTTP errors.

## Branches, Commits & Build Quota

- **Branch names**: `feat/<topic>`, `fix/<topic>`, or `chore/<topic>` (or `claude/<topic>`).
- **Commit subjects**: short, present-tense, imperative (for example, `Add Antigravity workspace skills`). Conventional-commit prefixes are not used.
- **Before fixing review findings on a branch you did not start**: run `git fetch` and inspect the branch's newest commits so work is not duplicated.
- **Conserve Cloudflare Pages build slots**: Cloudflare Pages (`apsllccode`) runs one build at a time on a shared queue (documented Free limit: 500 builds/month). Watch-path excludes already skip `docs/*`, `.agents/*`, `.github/*`, `AGENTS.md`, `CLAUDE.md`, `README.md`, `PROJECT-RECORD.md`, and `.gitignore`. For in-progress pushes touching watched paths, start the commit message with `[CF-Pages-Skip]` and omit it on the final push so the PR receives its real build.

## Verify Real Build Results

Never treat a bot comment as proof of a passing build. Read the real check runs and workflow logs:

```bash
gh api repos/Nash0984/apsllccode/commits/<sha-or-main>/check-runs \
  --jq '.check_runs[] | {name, status, conclusion, completed_at, html_url}'
gh pr checks <number>
gh run list --branch <branch> --limit 10 \
  --json databaseId,workflowName,status,conclusion,createdAt
gh run view <run-id> --log-failed | tail -200
```

Pages static assets can update even when Pages Functions fail to build or bind. After an approved release, verify both the Functions build result and a read-only `GET /api/contact` response.

## Post-Deploy Read-Only Smoke Checks

Run these only after an owner-approved release:

- **Production domains and Turnstile public config check** (sends no email, makes no AI calls):
  ```bash
  pnpm run smoke:aps-domains
  ```
- **Link-preview metadata check** against both the custom domain and exact deployment URL from Cloudflare Deployments:
  ```bash
  pnpm run smoke:release-link-previews \
    --approved-target https://appliedpolicysystems.com \
    --approved-target https://<8-hex-id>.apsllccode.pages.dev
  ```

## Release Safety Rules

- Pushing or merging into `main` can publish `appliedpolicysystems.com`. Never merge, publish, purchase domains, change DNS, or create production credentials without the owner's explicit decision.
- Follow `.agents/memory/merge-release-readiness.md` and `.github/pull_request_template.md`, and report a clear go/no-go with any unverified gaps.

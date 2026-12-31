---
name: review-before-shipping
description: >-
  Required pre-commit, pre-PR, pre-merge, and pre-release readiness gate for
  Nash0984/apsllccode. Verifies security, privacy, dependencies, licenses,
  core flows, data/claims, reversibility, and Cloudflare Pages deployment state,
  and outputs a plain GO / NO-GO summary.
---
# Review Before Shipping

Mandatory readiness gate required by `.agents/memory/merge-release-readiness.md`
before preparing or approving a commit, pull request, merge, deployment, or
publication on `Nash0984/apsllccode`. A failed or unverified required gate
means **NO-GO**.

## 1. Security
- Run `pnpm run lint` (typecheck + ESLint security baseline with `--max-warnings=0`).
- Confirm CSP and security-header parity between `artifacts/applied-policy-systems/src/config/securityHeaders.ts` and `artifacts/applied-policy-systems/public/_headers` (`tests/security-headers.test.ts`).
- Confirm cross-origin state-changing requests are blocked by `functions/_middleware.ts`.
- Run `bash scripts/ci/scan.sh` (Trivy filesystem vulnerability, secret, and configuration scan) when available in the environment; otherwise mark it explicitly unverified until GitHub Actions / Cloudflare Pages runs it.
- Confirm zero secrets, credentials, or Google Drive/Docs/Sheets/Googleusercontent links (`scripts/no-google-drive-links.test.mjs`).

## 2. Privacy
- Confirm browser-only tools keep visitor inputs and uploaded documents strictly client-side (no server logging or retention).
- Confirm `apps/mailer` keeps its fixed sender, secret recipient (`CONTACT_RECIPIENT`), Turnstile verification, and atomic replay barrier (`RecipientBudget` SQLite Durable Object), with no PII or provider bodies logged.
- Never send live test email without explicit owner approval. Do not add a separate contact alert webhook destination.

## 3. Dependencies & Licenses
- Run `pnpm run check:dependencies` (`pnpm audit --audit-level=high`).
- Run `pnpm run check:licenses` when dependencies or `pnpm-lock.yaml` change.
- Preserve `minimumReleaseAge: 1440` in `pnpm-workspace.yaml` and honor exact-version owner approvals in `scripts/license-reviews.json`. Do not extend an approval to a new version or package without owner review.

## 4. Core Flows & Tests
- Run `pnpm run ci` (Node 26 preflight, typecheck, lint, all workspace unit/guard/browser tests at `390px`, `768px`, and `1280px`, SPA metadata checks, claims check, and LLC production build).
- Run `pnpm run check:agent-memory` whenever `.agents/memory/` changes.
- Verify real exit codes; never mask failures with `| grep`. Never skip or disable a failing test.

## 5. Data, Claims & Rules Integrity
- For career facts in `lib/website-claims`, verify `claims:check` passed and check whether `Nash0984/graham-oneill-website` needs a matching sync (do not edit that neighboring repo without explicit owner direction).
- For changes under `artifacts/applied-policy-systems/src/tools/`, verify `shared-files.json` hashes (`tests/tools-rules-engine.test.mjs`) and Rules API pins (`release.json`) match the intended release on `https://rules.appliedpolicysystems.com`.

## 6. Reversibility & Rollback
- Confirm a clean, plain rollback path (revert the commit/PR or roll back to the previous canonical Cloudflare Pages deployment).
- Confirm the change performs no unapproved destructive action, DNS change, domain purchase, inbound Email Routing change (which would break Google Workspace MX records), or production credential mutation.

## 7. Deployment & Cloudflare Readiness
- Conserve shared Cloudflare Pages build slots: prefix in-progress pushes with `[CF-Pages-Skip]` and omit it on the final push so the PR receives its real build.
- Verify preview environments fail closed on contact delivery (`[env.preview]` omits `MAILER` and Turnstile vars).
- Say a build or deployment passed only after inspecting the real GitHub check runs or Cloudflare deployment/API state (never a bot comment or an idle `is_skipped: true` record).
- Never push or merge to `main` or run `wrangler deploy` without explicit owner approval.

## Required Output Format

Report a short **GO / NO-GO** table covering every section above (`PASS`, `FAIL`, `N/A`, or `UNVERIFIED` with the exact command or evidence), followed by:
- **Decision:** `GO` (all required gates passed for the requested action) or `NO-GO` (list each failed or unverified blocker).
- **Out-of-repo / owner follow-ups:** any cross-repo sync, Cloudflare dashboard cleanup, or secret setup left for the owner.

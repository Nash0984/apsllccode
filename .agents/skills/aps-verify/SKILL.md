---
name: aps-verify
description: >-
  Use this skill when running typechecks, ESLint security checks, unit tests,
  Playwright browser tests, dependency or license audits, memory checks, or
  full CI verification in Nash0984/apsllccode.
---

# APS Verification & Testing

Run verification commands from the repository root on Node 26 (`>=26 <27`) with `pnpm@10.26.1`. Use `pnpm` only (`package.json` `preinstall` rejects npm and yarn). Antigravity Remote sessions provision Node 26, `pnpm@10.26.1`, locked dependencies, and Playwright Chromium via `.agents/environment.json` and `.agents/setup-env.sh`.

## Fast Iteration Checks

- **Typecheck + security lint** (`--max-warnings=0` on site, Functions, server, API gateway, mailer, rate-limiter, and shared helpers):
  ```bash
  pnpm run lint
  ```
- **All workspace tests and guards** (runs `check-node-runtime.mjs`, `check-workspace-tests.mjs`, `check-test-coverage.mjs`, and every package `test` script):
  ```bash
  pnpm test
  ```
- **Project memory structure check**:
  ```bash
  pnpm run check:agent-memory
  ```

## Targeted Test Commands

- **LLC site unit, metadata, docs, or Playwright browser test**:
  ```bash
  pnpm --filter @workspace/applied-policy-systems exec node --test --test-concurrency=1 --experimental-strip-types tests/<name>.test.mjs
  ```
  Use `.ts` or `tests/functions/<name>.test.ts` as needed. Browser tests (`tests/browser-pages.test.mjs`, `tests/immigration-answer-browser.test.mjs`) use headless Chromium and synthetic data.
- **Private Workers**:
  ```bash
  pnpm --filter @aps/mailer test
  pnpm --filter @aps/ai-rate-limits test
  ```
- **API development gateway / Express health service**:
  ```bash
  pnpm --filter @workspace/api-server test
  ```
- **Repo-wide guards** (key guards: `no-google-drive-links`, `platform-portability`, `check-agent-memory`, `workspace-test-guards`, `security-lint`, `check-node-runtime`, `check-licenses`, `pre-tool-guard`):
  ```bash
  node --test scripts/<name>.test.mjs
  ```

## Full Pre-Push & CI Parity Gates

- **Standard local gate** (`typecheck`, `lint`, `test`, LLC build, API server build):
  ```bash
  pnpm run ci
  ```
  Equivalent wrapper: `bash scripts/verify.sh`.
- **Full GitHub Actions & Cloudflare Pages parity** (exact command run by `.github/workflows/ci.yml`; adds Playwright Chromium check, `pnpm run check:dependencies`, and Trivy `bash scripts/ci/scan.sh`):
  ```bash
  bash scripts/verify.sh --full
  ```
- **License inventory / strict review** (run before releases; not part of CI):
  ```bash
  pnpm run licenses:report
  pnpm run check:licenses
  ```

## Manual-Only Video Checks

No video check runs in `pnpm test`, GitHub Actions, or Cloudflare Pages builds (owner decision, December 19, 2026). Run them manually when touching walkthrough videos:

```bash
pnpm --dir artifacts/applied-policy-systems run videos:test
pnpm --dir artifacts/applied-policy-systems run videos:check-fresh
```

## Rules for Verification & New Tests

1. Always read the real exit code; never mask a failure by piping output through `grep`.
2. Every new test file must be matched by its package's `test` script, or `scripts/check-workspace-tests.mjs` / `scripts/check-test-coverage.mjs` will fail `pnpm test`.
3. In Playwright browser tests, wait for the page's own rendered content (such as its heading) before scrolling or pressing keys; `goto` returns before layout settles.
4. For metadata changes, test both static fallback metadata and rendered SPA route metadata.
5. Never skip, disable, or quarantine a failing test to get green.

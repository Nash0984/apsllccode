---
name: website-claims-and-docs
description: >-
  Use this skill when editing career facts in lib/website-claims, checking
  shared facts against Nash0984/graham-oneill-website, updating docs/ or
  GitBook pages, verifying the no-Google-Drive-links rule, or maintaining
  .agents/memory/.
---

# Website Claims, Docs & Project Memory

## Career Claims Register (`lib/website-claims`)

- Store career dates, titles, and outcome figures in `lib/website-claims` and reference them via `claimText("stable.id")` or `{{claim:stable.id}}`.
- Keep `publicClaimsOnly()` stripping review status, review dates, and owner notes from production bundles.
- Validate locally:
  ```bash
  pnpm --filter @workspace/applied-policy-systems run claims:check
  ```
- When citations or external URLs change (requires network access):
  ```bash
  pnpm run claims:check-links
  ```
- **Cross-repo sync with `Nash0984/graham-oneill-website`**: use the `github` skill (`gh api` / `gh search code`) to check whether a changed fact also appears in `Nash0984/graham-oneill-website`. Do not modify that neighboring repository without explicit owner direction; update both only when authorized, or explicitly flag the pending sync to the owner.

## Documentation & GitBook Guards

`artifacts/applied-policy-systems/tests/docs.test.ts` enforces these invariants during `pnpm test`:

1. `docs/SUMMARY.md` lists the exact public pages in `PAGE_PATHS` inside `scripts/sync-gitbook.mjs`. Keep internal guides (`docs/agent-engineering.md`, `docs/repository-verification.md`) out of `docs/SUMMARY.md`.
2. Every backticked path in `docs/*.md` matching `apps/`, `artifacts/`, `packages/`, `docs/`, or `.codacy/` must exist on disk (except ignored build/local outputs such as `dist`, `tmp`, `.dev.vars`).
3. Every `## \`GET /api/...\`` or `## \`POST /api/...\`` heading in `docs/api.md` must map to a handler file in `artifacts/applied-policy-systems/functions/`.
4. Every `npm run <script>` mentioned in `docs/*.md` must exist in the target `package.json`.

[`.github/workflows/gitbook-sync.yml`](../../../.github/workflows/gitbook-sync.yml) automatically syncs the 6 public pages in `docs/` to GitBook on merges to `main` using the `GITBOOK_TOKEN` repository secret (`node scripts/sync-gitbook.mjs --apply --no-lock`), and supports manual runs via `workflow_dispatch`. Locally, `pnpm run docs:sync` runs a dry-run preview; pass `--apply` only when explicitly authorized to publish to GitBook.

## No Google Drive Links

Never add a Google Drive, Google Docs, Google Sheets, or Googleusercontent URL to any tracked file (not even as an example). `scripts/no-google-drive-links.test.mjs` fails `pnpm test` if one appears.

## Project Memory (`.agents/memory/`)

Follow `.agents/memory/README.md`: never store secrets, credentials, unnecessary personal data, or conversation-local IDs. After adding or editing memory files, validate index links, `<200`-character single-line hooks, YAML frontmatter (`name` and `description`), and symlink safety:

```bash
pnpm run check:agent-memory
```

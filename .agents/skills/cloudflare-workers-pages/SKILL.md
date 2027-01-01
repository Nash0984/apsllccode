---
name: cloudflare-workers-pages
description: >-
  Use this skill when developing, validating, or troubleshooting
  Nash0984/apsllccode's Cloudflare Pages site, Pages Functions, private Workers
  (aps-mailer and aps-ai-rate-limits), RecipientBudget SQLite Durable Object,
  Turnstile verification, or Cloudflare Email Sending bindings.
---

# Cloudflare Pages, Workers & Turnstile

This repository uses Wrangler (`wrangler.toml` with locked Wrangler `^4.177.0`) across all three Cloudflare apps. Keep Wrangler for development and deployment — do not install the `cf` CLI or run `cf migrate` unless the owner asks.

## Companion Plugin Skills

Load the matching plugin skill alongside this runbook:

- `cloudflare` — product guidance and proxied HTTP error triage (`52x`, `1xxx`, `403`).
- `wrangler` — CLI commands, configuration validation, and `wrangler types`.
- `workers-best-practices` and `workers-development` — runtime patterns, compatibility dates, observability logs and traces, and Local Explorer.
- `durable-objects` — `RecipientBudget` SQLite Durable Object (`apps/mailer/src/recipientBudget.ts`).
- `cloudflare-email-service` — `EMAIL` `send_email` binding in `apps/mailer`.
- `turnstile-spin` — managed Turnstile widget and server-side Siteverify (`artifacts/applied-policy-systems/functions/api/contact.ts`).

## Repository & Binding Map

| Component | Config | Key bindings & boundaries |
| --- | --- | --- |
| Pages site `apsllccode` | `artifacts/applied-policy-systems/wrangler.toml` | `pages_build_output_dir = "dist"`. Service bindings `AI_RATE_LIMITER`, `AI_LIGHTWEIGHT_RATE_LIMITER`, `AI_EXPENSIVE_RATE_LIMITER` -> `aps-ai-rate-limits`. Production adds `MAILER` -> `aps-mailer`, `TURNSTILE_SITE_KEY`, `TURNSTILE_HOSTNAMES`. `[env.preview]` omits `MAILER` and Turnstile vars so previews fail closed (`503`). |
| Private Worker `aps-mailer` | `apps/mailer/wrangler.toml` | `workers_dev = false`, `preview_urls = false`. SQLite Durable Object `RECIPIENT_BUDGET` (`RecipientBudget`), native limiter `CONTACT_SEND_LIMITER`, `EMAIL` `send_email` locked to `contact@appliedpolicysystems.com`, secret `CONTACT_RECIPIENT`, `RECIPIENT_BUDGET_MODE = "enforce"`. Observability logs and traces enabled. |
| Private Worker `aps-ai-rate-limits` | `apps/ai-rate-limits/wrangler.toml` | `workers_dev = false`, `preview_urls = false`. Three native `[[ratelimits]]` entrypoints: `SharedAiLimit` (10/min), `LightweightAiLimit` (10/min), `ExpensiveAiLimit` (3/min). Observability logs and traces enabled. |

## Safe Local & Offline Validation

- **LLC frontend preview**:
  ```bash
  pnpm run dev:llc
  ```
  Serves `http://localhost:5173/`.
- **Local Pages Functions gateway without live email**:
  ```bash
  node --experimental-strip-types scripts/dev-llc.mjs
  ```
  Do not rely on `pnpm --filter @workspace/api-server run dev` for routine tests without awareness: it passes `--email=cloudflare` to connect to the live private `aps-mailer` service (shares the recipient budget). Never send live test mail without approval.
- **Worker unit and local Miniflare/workerd SQLite tests (fake email sink only)**:
  ```bash
  pnpm --filter @aps/mailer test
  pnpm --filter @aps/ai-rate-limits test
  ```
- **Offline Wrangler dry-runs (no deploy or provisioning)**:
  ```bash
  pnpm --filter @aps/mailer exec wrangler deploy --dry-run --outdir ../../generated-artifacts/mailer
  pnpm --filter @aps/ai-rate-limits exec wrangler deploy --dry-run --outdir ../../generated-artifacts/ai-rate-limits
  ```

## Safety Boundaries

- **Never enable inbound Cloudflare Email Routing** on `appliedpolicysystems.com`; it replaces Google Workspace MX records and stops mail to Google inboxes.
- **Never run `wrangler deploy`, `wrangler secret put`, or send live contact email** without explicit owner approval.
- Keep `aps-mailer` and `aps-ai-rate-limits` private (`workers_dev = false`, `preview_urls = false`, no public routes).
- For Durable Object budget provisioning changes, follow `docs/contact-budget-rollout.md` (`prepare` -> private `/_budget/ready` probe -> `enforce`). Do not rename or recreate the namespace or `contact:recipient`.
- Known non-regressions: Wrangler warns about the existing `/* /index.html 200` catch-all redirect in `public/_redirects`, and local-preview analytics beacon failures are expected.

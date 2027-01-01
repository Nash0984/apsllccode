# API reference

The LLC site's API runs as Cloudflare Pages Functions in `artifacts/applied-policy-systems/functions`. Each file path is its URL. Every endpoint returns JSON.

## Shared behavior

* **Invalid JSON body:** HTTP 400 with `{"error": "Request body must be valid JSON"}`.
* **Body fails validation:** HTTP 400 with `{"error": "Invalid request", "details": {...}}`. `details` is the flattened Zod error.
* **CORS:** `functions/_middleware.ts` sets `Access-Control-Allow-Origin` only for the origins in `artifacts/applied-policy-systems/src/config/cors.ts`. Same-origin calls need no entry.
* **Origin check:** a POST whose `Origin` header is another site, and not in `cors.ts`, gets HTTP 403 with `{"error": "Origin not allowed"}`. A request with no `Origin` header, such as `curl`, passes.
* **Security headers:** the middleware adds the CSP, `X-Frame-Options`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, `Cross-Origin-Resource-Policy`, and `X-Permitted-Cross-Domain-Policies` from `artifacts/applied-policy-systems/src/config/securityHeaders.ts` to every response. `artifacts/applied-policy-systems/public/_headers` repeats them, and a test keeps the two equal.

## `GET /api/health`

Reports that the functions runtime is up. Add `?verbose=true` to include the runtime name.

```json
{ "status": "ok", "platform": "Cloudflare Pages", "timestamp": "2026-11-08T23:00:00.000Z" }
```

## `GET /api/tool-links`

Returns the configured addresses for linked tools that open on their own sites, read from Pages environment settings in `artifacts/applied-policy-systems/server/toolLinks.ts`. Supports `GET` and `HEAD`, and sets `Cache-Control: public, max-age=60`.

```json
{ "links": { "policyNavigator": "https://navigator.appliedpolicysystems.com", "...": "..." } }
```

## `POST /api/contact`

Emails a contact form submission to the site owner through the `aps-mailer` Worker.

| Field | Rule |
| --- | --- |
| `name` | 1 to 200 characters |
| `email` | valid email, at most 320 characters |
| `organization` | 1 to 200 characters |
| `message` | 1 to 10,000 characters |
| `turnstileToken` | production: fresh Turnstile token, at most 2048 characters |

* **Success:** `{"success": true, "message": "Our email service accepted your message."}`
* **Validation failure:** HTTP 400 with `success: false` and a message asking for every field.
* **Mail failure:** the mailer's status code, with `success: false` and the owner's email address.
* **Bot verification:** before MAILER dispatch, server-side Siteverify must accept
  the token with action `contact` and an exact configured hostname. Missing,
  invalid, expired or duplicate tokens return `400`; unconfigured/unavailable
  verification returns `503`. Both provide direct-email guidance. The local
  development gateway omits Cloudflare verification explicitly in code,
  never through a request-controlled flag. Its email delivery is disabled by
  default; see [Getting started](getting-started.md#local-previews) for the
  explicit live-mail option and its safety boundary.
* **Public widget configuration:** `GET /api/contact` (and `HEAD /api/contact`)
  returns `{"mode":"turnstile","siteKey":"<public key>"}` without secrets, or
  `503` when unavailable. The development gateway returns
  `{"mode":"development"}`. Responses are not cached. See
  `docs/contact-budget-rollout.md` before release.

* **Too many messages:** `429`, `success: false`, a safe retry message and
  `Retry-After` in seconds. The handler allows three valid submissions per client
  and twenty total in a sixty-second window per running isolate. Delivery
  failures consume attempts. The mail Worker enforces both an approximate
  per-location native Cloudflare ceiling (`CONTACT_SEND_LIMITER`, 20 per minute)
  and a persistent worldwide ceiling of 20 delivery attempts per rolling minute
  through the `RecipientBudget` SQLite Durable Object (`RECIPIENT_BUDGET`,
  active in live settings since December 20, 2026). Limiter or storage outages
  in the Worker fail closed with `503` without sending. See `docs/deployment.md`
  and `docs/contact-budget-rollout.md`.

The contact page also has a hidden `website` field. Bots fill it in; when it is set, the browser reports success without calling the API.

> **Note:** The five retired `/api/ai/*` endpoints (`evaluate`, `route`, `extract-logic`, `analyze-audit`, and `chat-detailed`) had no callers under `artifacts/applied-policy-systems/src/` and were removed on December 31, 2026 along with the `aps-ai-rate-limits` Worker code and Pages service bindings.

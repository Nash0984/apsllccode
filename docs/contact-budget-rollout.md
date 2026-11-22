# Worldwide contact email budget

## Decision and boundaries

The private `aps-mailer` Worker owns one SQLite-backed Durable Object,
`RecipientBudget`, named `contact:recipient`. Every mailer isolate and Cloudflare
location resolves that same name in the same namespace. No user-controlled
recipient, IP, reply-to, request ID, or content can select a different budget.
The existing `MAILER` service binding and sender/receiver restrictions are unchanged.

## Live provider state checked — November 19, 2026

Cloudflare reports the APS Pages production deployment last succeeded at
`3e3509d` on Nov 17. That Pages version calls the private
`/_contact/challenge/claim` route before sending. The `aps-mailer` Worker has
one deployment record from Nov 8, and its current settings list only the
`EMAIL` binding. The route and persistent budget resources were added to the
repository after the Worker deployment. The repository's Nov 8 mailer source
accepts POST as an email request and requires subject, HTML and text; it has no
claim route. Cloudflare's API did not expose the deployed JavaScript, so the
exact live response was not observed. The current Pages code treats any
non-claim response as unavailable and fails closed. This is a release mismatch,
not proof that a new mailer release is ready.

Production and preview Pages both bind to that same Worker. Do not use either
site to send a test email. This review did not edit, deploy or test the
contact-email flow. After contact changes land, recheck the live Worker and Pages versions and follow
the owner-approved rollout below.

The object atomically reserves **20 delivery attempts per rolling 60 seconds**,
before `EMAIL.send`. At most 20 timestamps are stored under one key, with no
form contents or personal identifiers. A rolling window avoids the double burst
at a fixed-window boundary. Storage transactions and Cloudflare's output gates
prevent concurrent reservations or unconfirmed writes from granting extra sends.
There is no process-local cache or reset on eviction, restart, or deployment.
Expired timestamps are removed lazily on the next request; no alarms are required.

The same object also atomically claims a SHA-256 fingerprint of each verified
Turnstile token before Pages can call the mailer's send route. Claims expire five
minutes after first use and are pruned on the next claim. The raw token is never
sent to the mailer or stored. At most 500 active fingerprints are retained; a
full or unavailable claim store fails closed rather than allowing delivery.

The existing native limit remains an inexpensive, approximate per-location gate.
The Pages per-isolate limits remain early filters. Neither is described as a
worldwide guarantee. A single recipient object is deliberately a serialization
point, suitable for this low-volume contact form; it is not a bulk-mail service.
Managed Cloudflare Turnstile now gates the public Pages contact handler before
`MAILER.fetch`, so callers without an accepted verification cannot reserve any
worldwide recipient allowance. This reduces abuse; it does not prove every caller
is human or prevent solved challenges from exhausting the budget. The form offers
direct email as an alternative.
After Siteverify accepts a token, Pages first claims its one-way fingerprint through
the existing private `MAILER` binding. A replay receives a safe client error; an
unavailable claim service returns `503` before the send route or worldwide delivery
budget can be reached.

On budget denial the Worker returns `429` with a bounded `Retry-After`.
The existing Pages handler presents its standard wait-a-minute message.
Missing bindings, unknown modes, corrupt state, storage errors, invalid responses,
and timeouts fail closed with `503`; they do not fall back to regional limits.
Delivery errors return `502` as before. Failed/ambiguous sends or reservation
responses **still count**: no refund or automatic retry can accidentally duplicate
email or exceed the ceiling. Recovery uses the same namespace and stored window.

## Provision before requiring the resource

**No further deployment or real test email is authorized by this document.** The
commands below are instructions for a future owner-approved rollout, not
completed work.
Do not change Google Workspace MX records or enable inbound Email Routing.

1. Obtain explicit release approval and verify the target Cloudflare account,
   the existing `aps-mailer` Worker and Pages `MAILER` binding. The locked Wrangler
   supports the declarative `exports` field, which provisions the SQLite namespace.
   Keep the Worker private (`workers_dev = false`, `preview_urls = false`, no routes).
   No new binding or resource is required on Pages.
2. **Provision-only release first.** From the repository root, the approved
   operator can run:

   ```sh
   pnpm --filter @aps/mailer exec wrangler deploy --var RECIPIENT_BUDGET_MODE:prepare
   ```

   This provisions the exported class and binding while the `prepare` mode retains
   existing native-limiter-only sending behavior. It explicitly does **not** claim
   worldwide enforcement yet. A missing/unready new resource cannot interrupt
   sending in this mode. Do not leave this temporary mode as the final release.
3. Verify Cloudflare reports the `RecipientBudget` SQLite namespace and binding.
   Using an **approved private service-binding caller**, make
   `GET https://aps-mailer/_budget/ready` via `MAILER.fetch`. Do not add a public
   route for this probe. Require HTTP `200`, JSON `ok: true` and `mode: "prepare"`.
   The probe reads and writes the budget without consuming an allowance or
   invoking `EMAIL.send`. Repeat after provisioning errors are resolved.
4. Only after readiness succeeds, approve and deploy the enforcing release:

   ```sh
   pnpm --filter @aps/mailer exec wrangler deploy
   ```

   The checked-in `RECIPIENT_BUDGET_MODE = "enforce"` requires the resource.
   Recheck the private readiness probe and require `mode: "enforce"`.
   Do not send a real form submission unless separately authorized. Review
   safe `429`/`503` outcomes without logging message contents or provider errors.

Do not use gradual version uploads to provision a new Durable Object class.
Do not delete/rename/recreate the namespace or change `contact:recipient` during
recovery: that resets the protection. Lifecycle changes can prevent rollback to
pre-provisioning versions. Prefer a forward fix preserving the exported class and
binding. Returning to `prepare` is an explicit, owner-approved temporary reduction
in protection, **not** an automatic availability fallback. Switching modes preserves
existing reservations, but prepare-mode sends are not recorded globally.

## Development and verification

Development backup email uses `--email=cloudflare` following the portability
closeout; the former connector-backed `--email=gmail` option was removed. The local
handler still has only gateway/per-isolate protections, not the production
shared challenge replay barrier. Its preflight is a no-op and must not be
treated as production replay protection. Actual sends now use the existing
private Worker and share its recipient budget and limits.
The development gateway alone injects an accepting verifier and reports
`mode: "development"` on `GET /api/contact`. There is no environment, request-body,
Origin, or header bypass in the production Pages handler. Disabled delivery still
returns `503` on a valid submission, never a false success. No Turnstile secrets
need to be forwarded into this development path.

## Bot verification implementation and deployed Pages status

The managed widget named `APS Contact Form` accepts `appliedpolicysystems.com`,
`www.appliedpolicysystems.com`, and `apsllccode.pages.dev`. The site key and
exact hostname list belong in the APS Pages Wrangler file, which governs
public deployment variables; the production secret stays in Cloudflare Secrets.
The Nov 21 live check found the public variables missing and the deployed mailer
still on the version without the required claim and persistent budget resources.
See [the live deployment check](deployment.md#live-contact-deployment-check--november-21-2026)
for the evidence and what must be verified before live use.

Managed Turnstile is preferred to visual CAPTCHA puzzles or site-wide challenge
pages: it normally completes without interaction, can request a checkbox when
necessary, and Cloudflare documents WCAG 2.2 AA support. A managed widget also
shows visitors what is happening, unlike invisible mode. Honeypots and Origin
checks alone cannot stop direct HTTP callers. This choice adds one external
browser script/iframe only on the contact page; no new npm dependency is needed.

1. The connected Cloudflare account and Pages project were verified. The
   production widget has an explicit hostname allow-list, managed mode, and
   pre-clearance disabled. No DNS, MX, mailer, regional limiter, or Durable
   Object setting was changed.
2. `TURNSTILE_SITE_KEY` and `TURNSTILE_HOSTNAMES` (comma-separated exact
   hostnames) are checked-in public variables. `TURNSTILE_SECRET_KEY` is a
   production-only Cloudflare secret. Preview and local Pages have no secret;
   the development-only contact adapter injects a no-op verifier and optionally
   uses the Cloudflare mailer binding. It is not production replay protection.
3. `GET /api/contact` returns only public mode/site-key configuration with
   `Cache-Control: no-store`; a missing setting returns `503`. The browser loads
   the explicit-render Turnstile script and submits `turnstileToken` with action
   `contact`. No build-time secret or `VITE_` secret is used.
4. After the existing body validation and inexpensive per-isolate/client gates,
   Pages calls the fixed Siteverify endpoint with only the secret and token,
   with a five-second timeout and no automatic retry. It requires `success: true`,
   action `contact`, and an exact allowed hostname before invoking MAILER.
   Missing/invalid/expired/duplicate or wrong-context tokens return safe `400`;
   missing configuration, provider outage, malformed response or server-secret
   failure returns `503`. Both retain direct-email guidance. No provider body,
   token, exception, message, IP, or secret is logged by this verifier.
5. The private mailer claim route is already required by the published Pages
   handler. The mailer must be provisioned first, then its private readiness
   route checked, before enforcing the worldwide budget. The Pages handler fails
   closed if the claim route is missing or unavailable. No new Pages binding or
   manually created Durable Object namespace is required. Approve any new Pages
   release only after fake-only verification. The CSP permits
   script, frame, and connection access to exactly `https://challenges.cloudflare.com` while
   keeping `object-src 'none'`, `frame-ancestors 'none'`, and no inline-script
   exception. No CSP changes are made to the legacy portfolio.

Tokens expire after five minutes and are intended for one validation. The UI
clears expired/error tokens, announces status, offers keyboard-accessible retry,
and requests a fresh challenge after **every** submission result, including
ambiguous email failures. Typed fields survive errors; only successful sends
clear them. Loading/config/script/timeouts have explicit unavailable states.
Direct email remains available without passing verification. Privacy copy links
Cloudflare's Turnstile Privacy Addendum.

The form reports acceptance only when the contact API explicitly confirms it,
not when a server returns an unrelated successful page or when the connection
times out. Verification and claim failures that stop before mail dispatch
report that the message was not sent. An uncertain mail failure keeps the form
filled and warns the visitor to check by email before trying again.

Cloudflare documents eventually consistent token-reuse detection, so Siteverify by
itself is not an atomic replay barrier. The Pages handler now hashes each accepted
token and claims it transactionally in the mailer's existing worldwide Durable
Object before dispatch. Concurrent submissions with the same token can therefore
admit at most one mailer dispatch, provided the updated mailer and Pages versions
are both running. Claims fail closed on storage errors and expire after five
minutes. Solving services, false negatives, and exhaustion of early per-isolate
gates remain possible. Turnstile and replay claims do not replace the strict
persistent worldwide mail budget.

Fake-only Pages tests exercise missing/malformed/oversized tokens, wrong
hostname/action, provider errors/timeouts, sequential replay, concurrent replay
across separate Pages handlers, claim-service failure, public config, default
fail-closed behavior, and 50 rejected callers leaving 20 fake recipient allowances
available. Mailer tests prove atomic claims across fresh Durable Object stubs,
expiry, capacity and storage-failure handling; the local workerd test exercises
two Worker instances, Pages-style callers and restart persistence. The new code
has not been deployed and these tests do not prove a live integration or inbox
delivery. Never send real email or deploy without separate authorization.

Run `pnpm --filter @aps/mailer test` for fake-only tests. Deterministic tests cover
concurrency across fresh instances, rolling expiry, backwards clocks, restart,
storage failures/recovery, ambiguous responses, failures without refunds, staged
readiness and fail-closed behavior. A local workerd/Miniflare test uses real SQLite
storage, two Worker instances and Pages-style `MAILER` callers, then restarts the
runtime and races requests against the same stored allowance. Its email sink is
local and fake: it has no `send_email`, credentials, Gmail access, or real provider.
Temporary SQLite output stays in ignored `generated-artifacts/` and is removed.

A safe offline package check is:

```sh
pnpm --filter @aps/mailer exec wrangler deploy --dry-run --outdir ../../generated-artifacts/mailer
```

This neither provisions nor deploys. Local runtime tests and dry runs are not
evidence of a deployed worldwide budget.

References:
- [Cloudflare Durable Object storage transactions and output gates](https://developers.cloudflare.com/durable-objects/api/legacy-kv-storage-api/)
- [Cloudflare class provisioning and lifecycle constraints](https://developers.cloudflare.com/durable-objects/reference/durable-objects-migrations/)
- [Turnstile overview and accessibility](https://developers.cloudflare.com/turnstile/)
- [Siteverify validation and token reuse convergence](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/)
- [Turnstile content security policy](https://developers.cloudflare.com/turnstile/reference/content-security-policy/)

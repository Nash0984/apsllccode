# Worldwide contact email budget

## Decision and boundaries

The private `aps-mailer` Worker owns one SQLite-backed Durable Object,
`RecipientBudget`, named `contact:recipient`. Every mailer isolate and Cloudflare
location resolves that same name in the same namespace. No user-controlled
recipient, IP, reply-to, request ID, or content can select a different budget.
The existing `MAILER` service binding and sender/receiver restrictions are unchanged.

The object atomically reserves **20 delivery attempts per rolling 60 seconds**,
before `EMAIL.send`. At most 20 timestamps are stored under one key, with no
form contents or personal identifiers. A rolling window avoids the double burst
at a fixed-window boundary. Storage transactions and Cloudflare's output gates
prevent concurrent reservations or unconfirmed writes from granting extra sends.
There is no process-local cache or reset on eviction, restart, or deployment.
Expired timestamps are removed lazily on the next request; no alarms are required.

The existing native limit remains an inexpensive, approximate per-location gate.
The Pages per-isolate limits remain early filters. Neither is described as a
worldwide guarantee. A single recipient object is deliberately a serialization
point, suitable for this low-volume contact form; it is not a bulk-mail service.
Attackers can still exhaust the shared allowance and delay legitimate inquiries.
The form offers direct email as an alternative.

On budget denial the Worker returns `429` with a bounded `Retry-After`.
The existing Pages handler presents its standard wait-a-minute message.
Missing bindings, unknown modes, corrupt state, storage errors, invalid responses,
and timeouts fail closed with `503`; they do not fall back to regional limits.
Delivery errors return `502` as before. Failed/ambiguous sends or reservation
responses **still count**: no refund or automatic retry can accidentally duplicate
email or exceed the ceiling. Recovery uses the same namespace and stored window.

## Provision before requiring the resource

**No deployment or real test email is authorized by this document.** The commands
below are instructions for a future owner-approved release, not completed work.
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

The approved `--email=gmail` development adapter is unchanged. It bypasses the
Cloudflare Worker and has only the existing gateway/per-isolate protections,
not this worldwide budget. Do not add a Cloudflare dependency to that path.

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

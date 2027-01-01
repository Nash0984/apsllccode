# Deployment

**Bottom line:** GitHub holds the code, and Cloudflare Pages builds and serves
the Applied Policy Systems site. Merging a pull request into `main` can publish it. Replit is no
longer part of building, editing or hosting the site.

## How a change reaches a site

1. Make the change on a branch: in a Claude Code session or a local clone
   ([Windows with WSL 2 setup](getting-started.md#set-up-a-computer-windows-with-wsl-2)).
2. Open a pull request into `main` on `Nash0984/apsllccode`. The Cloudflare
   preview build runs the checks in [Code quality](code-quality.md).
3. The owner merges. Cloudflare Pages sees the push to `main` and builds each
   project whose watch paths changed.
4. Check the Cloudflare dashboard (Workers & Pages, then the project, then
   Deployments) for the new deployment, and run the [release checks](#release-checks)
   for each released site.

| Job | Where it runs |
| --- | --- |
| Source of truth and code review | GitHub `Nash0984/apsllccode`, branch `main` |
| Checks on every pull request | Cloudflare Pages build (`pnpm run ci:cloudflare`) |
| Website builds and hosting | Cloudflare Pages project `apsllccode` |
| Contact mail | Cloudflare Worker `aps-mailer` (`apps/mailer`) |
| Secrets | Cloudflare Pages and Worker settings; never in Git |
| Dependency updates | Dependabot pull requests |

Cloudflare is the hosting target. Do not replace Pages Functions or the mail
Worker with a generic static deployment.

The site has a successful production deployment, but a published page is not
proof that contact delivery, AI bindings or release monitoring are operational.
Cloudflare production deployments are enabled: pushing a watched path on `main`
can publish. Do not push a release candidate until the owner approves that exact
commit.

## LLC site: Pages project `apsllccode`

| Setting | Current configuration |
| --- | --- |
| Root directory | `artifacts/applied-policy-systems` |
| Build command | `cd ../.. && pnpm install --frozen-lockfile && pnpm run ci:cloudflare` |
| Build output directory | `dist`, relative to the configured root |
| Dependency installation | Cloudflare runs its own `pnpm install`, then the build command runs one frozen workspace install |
| Supported repository runtime | Node 26, pnpm 10.26.1 |
| Node selection | The app `.nvmrc` selects Node 26; no `NODE_VERSION` variable is set |
| Watch paths | `path_includes: ["*"]`; `path_excludes: ["docs/*", ".agents/*", ".github/*", "AGENTS.md", "CLAUDE.md", "README.md", "PROJECT-RECORD.md", ".gitignore"]`; `preview_branch_excludes: ["ci/*", "dependabot/*"]` (verified December 23, 2026) |
| Contact service | `MAILER` to `aps-mailer`, declared in the LLC Wrangler config |

**Runtime alignment:** the repository targets Node `>=26 <27`. The Pages
project picks Node 26 from `artifacts/applied-policy-systems/.nvmrc` (Node
26.13.1 in the November 24, 2026 build log). Local computers use
`nvm install` and `corepack enable`.

**Checks on every build:** since November 24, 2026 the build command runs
`ci:cloudflare`, so pushes to `main` and pull request branches (other than
excluded docs/metadata paths and `ci/*` or `dependabot/*` previews) run type
checks, lint, tests, the build, the dependency audit and the Trivy scan. A
failed check stops the build, so a failing `main` never publishes and the last
good deployment stays live.

**Read-only production check — December 31, 2026:** Cloudflare reported a
successful production deployment from `main` at commit
`59b384f38453a57f194b62342cc7bee6a66a6327`. The local
`pnpm run smoke:aps-domains` check returned HTTP 200 for both public domains and
confirmed active Turnstile settings through `GET /api/contact`. It sent no
contact submission or email. Production has the `MAILER` service binding to
`aps-mailer`; preview has no `MAILER` binding or Turnstile variables and fails
closed.

The retired `/api/ai/*` Gemini endpoints and `aps-ai-rate-limits` Worker code
were removed from this repository on December 31, 2026.

## Contact form email

With the declared bindings deployed, `POST /api/contact` calls the `aps-mailer`
Worker through `MAILER`. Its `send_email` binding is locked to one configured
sender. The receiver is the `CONTACT_RECIPIENT` Worker secret, set with
`pnpm --filter @aps/mailer exec wrangler secret put CONTACT_RECIPIENT`, so no
personal address is kept in code. It must be a verified destination address in
Cloudflare Email Routing, and the Worker refuses to send when it is missing. The local development gateway defaults to email-disabled;
`--email=cloudflare` explicitly connects it to the private Cloudflare mailer
using installed Wrangler tooling, with no Gmail connector or added email SDK.
Do not use it to send live mail without approval.

The mail Worker's `CONTACT_SEND_LIMITER` native rate-limit binding and
`RECIPIENT_BUDGET` SQLite Durable Object are declared in
`apps/mailer/wrangler.toml`. The native limit is approximate and per location;
the object supplies a persistent worldwide ceiling of 20 delivery attempts per
rolling minute when enforcement is enabled. The Pages handler also has
per-isolate limits, and the development gateway uses those limits.
No manual namespace creation or additional required Pages limiter is needed:
the Worker deployment provisions its declared resources. Keep the local
development path email-disabled unless Cloudflare mail is explicitly enabled;
do not send live mail without approval.

Follow the [two-stage contact budget rollout](contact-budget-rollout.md):
provision first in explicit `prepare` mode, verify the private no-email readiness
probe, then enable `enforce`. This requires owner approval; it is not an
authorization to deploy. The checked-in configuration defaults to enforcement,
so do not skip the provisioning step on the first release.

The handler's three-per-client and twenty-total limits are per isolate and reset
on restart. The worldwide budget survives restarts and fails closed when storage
is unavailable. As verified via the Cloudflare API on December 23, 2026, the
`aps-mailer` Worker was updated on December 20, 2026 with `RECIPIENT_BUDGET`,
`CONTACT_SEND_LIMITER`, `CONTACT_RECIPIENT`, `RECIPIENT_BUDGET_MODE`, and
`EMAIL` bindings active in live settings. Local fake-email tests and a Wrangler
dry-run still neither activate edge limits nor verify end-to-end delivery.

### Live contact deployment check — November 21, 2026

The live `GET /api/contact` on all three APS hostnames returned `503` without
reaching Turnstile in Chromium. Cloudflare retained the production secret
binding and the managed widget's three allowed hostnames, but not the two
public Pages variables. Cloudflare reported a Wrangler configuration hash
matching the deployed repository file, which did not declare those variables.
The repository now declares the public key and hostname list in
`artifacts/applied-policy-systems/wrangler.toml`. The secret remains in
Cloudflare. A public key and list are not enough to enable preview or local
verification: the production secret must not be copied there.

On November 21, 2026, Cloudflare reported that 100% of traffic to `aps-mailer` still used the
Nov 8 Worker version, with only the `EMAIL` binding (later updated on December 20, 2026; see the December 23, 2026 check below). The newer Pages handler
requires a private token claim, and the newer Worker needs the native send
limiter and persistent budget before it can deliver safely. Restoring the
public Pages variables alone will not make email work. No production contact
submission or email was sent.

`[env.preview]` in `artifacts/applied-policy-systems/wrangler.toml` omits `MAILER`
and the public Turnstile variables so Cloudflare Pages preview deployments fail
closed (`503`) and cannot send real email through `aps-mailer`. Use a local mail
sink for rehearsal, then verify the private mailer readiness route and the live
public configuration before any owner-approved delivery test.

### Live contact deployment check — December 23, 2026

Read-only checks against the Cloudflare API confirmed that `aps-mailer` was
deployed on December 20, 2026 with `CONTACT_RECIPIENT` (secret),
`CONTACT_SEND_LIMITER` (rate limit namespace `1004`), `EMAIL` (`send_email`),
`RECIPIENT_BUDGET` (Durable Object), and `RECIPIENT_BUDGET_MODE`. On Pages
project `apsllccode` (live at commit `ee2b780`), production declares
`GEMINI_API_KEY`, `TURNSTILE_SECRET_KEY`, `TURNSTILE_SITE_KEY`,
`TURNSTILE_HOSTNAMES`, `MAILER`, and the three AI rate-limiter service
bindings, while preview omits `MAILER` and Turnstile variables. A read-only
`GET https://appliedpolicysystems.com/api/contact` returned HTTP `200` with
active Turnstile configuration. No test contact submission or email was sent.

## Retired AI resources

The `/api/ai/*` endpoints, `aps-ai-rate-limits` Worker code and APS Pages
service bindings were removed from this repository on December 31, 2026. A
read-only Cloudflare check on that date found the `aps-ai-rate-limits` Worker
still registered, and the production Pages project still listed `GEMINI_API_KEY`.
The current repository has no runtime reference to that variable or Worker.
The check did not read the key value or inspect unrelated projects. Do not
remove either Cloudflare resource until the owner confirms that no other
consumer depends on it and approves the change.

The mail Worker reference command is:

```sh
pnpm --filter @aps/mailer run deploy
```

This is a reference, **not approval to run a release**. Verify the deployed
bindings under an owner-approved release process first.

{% hint style="danger" %}
Do not enable inbound Email Routing on `appliedpolicysystems.com`. It replaces
the Google Workspace MX records and stops mail to the Google inboxes.
{% endhint %}

## grahamoneill.com

grahamoneill.com moved to its own repository, [`Nash0984/graham-oneill-website`](https://github.com/Nash0984/graham-oneill-website), on November 23, 2026, with its history. Its Pages settings, release checks and stale-route incident record live there.

## Release checks

1. Run the local checks in [Code quality](code-quality.md).
2. Resolve remote CI/account restrictions and verify the exact release commit.
3. Review runtime versions, build triggers and required deployed bindings.
4. Obtain the owner's release decision; a Git push can publish.
5. After an approved Pages release, run
   `pnpm run smoke:aps-domains` to request both APS production domains, confirm
   each serves the expected LLC page title and site identity, and confirm
   read-only `GET /api/contact` returns an active Turnstile configuration
   (`HTTP 200`). The check reports failures by domain; it does not send email or
   test paid AI.
6. Check link previews from the **exact release checkout**. In Cloudflare's
   **Deployments** tab, confirm the deployed commit and copy its public,
   deployment-specific URL (not the project or branch alias). Once the owner
   approves checking both the deployment and its custom domain, run the
   command below from the repository root, replacing `APS_URL` with that full
   HTTPS URL.

   ```sh
   pnpm run smoke:release-link-previews \
     --approved-target https://appliedpolicysystems.com --approved-target APS_URL
   ```

   The command makes anonymous, read-only HTML requests; it does not deploy,
   follow redirects, bypass the cache, or run JavaScript. It expects `/services`
   to return HTTP 200 with exactly one copy
   of each expected metadata tag. The trailing-slash form must either return
   the same metadata (including the slash-free public URL) or permanently
   redirect there on the same host. A missing path must return HTTP 404 with
   its own `noindex` metadata and no preferred page URL.

   Check the **Custom domains** and **Pages deployment URLs** sections
   separately. A passing deployment URL with a failing custom domain shows
   the public domain is not serving the expected release response at the
   tested URL; it does not by itself explain why. The report includes
   Cloudflare cache and request identifiers when available. Exit code `0`
   means every requested check passed, `1` means a check failed, and `2`
   means the target list was invalid. Unapproved targets are not checked.

Cloudflare references:
[build tools and version overrides](https://developers.cloudflare.com/pages/configuration/build-image/),
[monorepos](https://developers.cloudflare.com/pages/configuration/monorepos/),
[build watch paths](https://developers.cloudflare.com/pages/configuration/build-watch-paths/),
[service bindings](https://developers.cloudflare.com/pages/functions/bindings/#service-bindings),
and [rate-limit accuracy](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/).

## Redirects

The LLC's `public/_redirects` keeps no catch-all rewrite and no redirects from older addresses. Every public route is
emitted as its own prerendered HTML file at build time, so unknown, renamed, or removed addresses are served by
`404.html` with HTTP `404` (and a Markdown 404 body when `Accept: text/markdown` is requested). Rename a page by
changing its address and its links together.

# Engineering quality review

## Current baseline — December 31, 2026

**Bottom line:** the APS public-site changes are on a feature branch and passed
the full local verification run. The branch is based on GitHub `main` at
`59b384f38453a57f194b62342cc7bee6a66a6327`; the changes are not merged or
deployed. The live production site still serves that `main` commit.

### Current site and data flows

| Area | Verified behavior | Current boundary |
| --- | --- | --- |
| APS public site | The site has no tracking cookies or analytics scripts. Contact submissions go through Turnstile and the private `aps-mailer` Worker; the site has no contact-submission database. | Cloudflare keeps standard request logs. The production `GEMINI_API_KEY` variable remains configured but has no runtime reference in this repository. |
| EITC residence questions | Residence answers are handled in the browser; the tests cover eligible, ineligible, and unresolved paths. Unresolved answers do not become a false eligibility result. | The residence tests passed, but this is not a tax return or a substitute for the IRS rules. |
| Prepared email cleanup | The Apps Script reads metadata for labeled contact threads and, if enabled after a reviewed dry run, moves eligible threads to Trash. Cleanup and its enable/pause controls share a script lock; eligible threads get a final metadata check. | The mailbox installation and activation status are unverified; no mailbox was accessed. The broad Gmail permission and non-atomic reply-versus-Trash race remain material risks. The privacy page labels the status unverified and makes no fixed deletion promise. |
| Legacy AI resources | The repository no longer contains the retired `/api/ai/*` routes or their Worker code. | Cloudflare still lists the `aps-ai-rate-limits` Worker and a production `GEMINI_API_KEY` variable. The APS Pages project has no service binding to that Worker. Do not remove external resources without checking other consumers and owner approval. |
| Production contact configuration | Cloudflare's production Pages config binds `MAILER` to `aps-mailer`; the Worker lists the email, recipient-budget and rate-limit bindings. Both public domains returned HTTP 200, and `GET /api/contact` reported active Turnstile settings. | Preview has no mailer or Turnstile configuration and is designed to fail closed. The live check used GET requests only; no contact submission or email was sent. |

### User experience and accessibility evidence

- The tool filters now open from a compact, 44-pixel mobile control; desktop
  filter controls remain visible. Category counts come from the actual tool list.
- The public-pages browser suite passed at phone, tablet and desktop sizes,
  including keyboard filter interaction, reset behavior, responsive layout and
  automated accessibility checks. This is evidence, not a complete WCAG 2.2 AA
  or assistive-technology conformance audit.
- The privacy page names the inactive cleanup status, Gmail scope, stored
  metadata, Trash retention limits and the remaining reply race.

### Verification

- `scripts/verify.sh --full` passed on Node 26, including type checks, lint,
  tests, browser checks, builds and dependency checks.
- `pnpm run smoke:aps-domains` passed for both production domains. The script
  made read-only GET requests; it did not submit the contact form.
- No dependency or lockfile changed. No personal-portfolio files changed.
- No Cloudflare configuration, secret, Worker, mailbox or production deployment
  was modified by this review.

## Historical record

### November 19, 2026 review

**Bottom line:** the local engineering checks pass, but the workspace is not
ready for a new production contact-email release. The live APS Pages handler
calls a mailer route that the deployed Worker does not provide. The owner says
Replit is currently working on contact emails, so this review made no contact
code, Cloudflare, push, or deployment changes.

The [repository verification record](repository-verification.md) has the current
Git/branch ledger. Local `main` is four commits ahead of GitHub, including a
local commit that removed generated `.site-dev` outputs and added ignore rules.
Four documentation files have later uncommitted edits. The earlier source and
runtime commits could trigger a Pages build if pushed. Keep the source private;
add no Replit runtime or CI dependency.

### Current data flows

| System | Verified behavior and data | Current boundary |
| --- | --- | --- |
| Applied Policy Systems Pages site | Public contact fields go through validation and Turnstile; accepted requests call the private mailer for the fixed business inbox. The application has no contact database. AI experiment text and supported document files are sent to Google's Gemini API; the site does not persist those inputs. | The Privacy page says use sample data only. Gemini's paid/unpaid billing tier was not verified; provider terms allow paid-service prompts to be retained briefly for abuse monitoring and stored in any country. Do not send real tax, benefits, health, or confidential records. |
| Public policy experiments | The SNAP calculator is a browser-side deterministic simulation. Document evaluation is generative Gemini extraction, not the integrated deterministic eligibility/rules engine. | Current SNAP tables are FY2026 and expired September 30, 2026. Do not present its benefit result as current; the complete FY2027 schedule and jurisdiction behavior have not been validated. See [demo evidence](demos/evidence.md). |
| Contact mailer Worker | Fixed sender and recipient; current source declares a native limiter, an enforcing mode, and a SQLite Durable Object for the shared email budget and one-time challenge claims. Logs use fixed events/request IDs. | Cloudflare's live Worker lists only its email binding and its sole deployment is from November 8. The current Pages handler calls the challenge-claim route added later. The production pair is unverified and should be treated as not ready. No real request or email was sent. |
| Express API service | The owner clarified this service is intended for the JAWN mobile app. In this workspace it currently exposes only `/api/healthz`. | No mobile client, account/data route, or client authorization contract is present here to verify. Do not infer a broader mobile API. |
| Personal portfolio | At the time of this review, Cloudflare built the original static site, now preserved locally as `graham-oneill-website/apps/staticGFO`. It has no tracking and uses a `mailto:` link. | The interactive portfolio under `graham-oneill-website/artifacts/personal-portfolio` is the intended publishing target; see [Deployment](deployment.md) for the cutover. |
| Logs and retention | Contact and AI handlers avoid logging message/file contents; application events use fixed names and request IDs. Cloudflare request logs can include IP address and path. The Privacy page says there is no analytics/tracking and contact email is kept up to 90 days after closure. | Application code does not enforce mailbox deletion. The owner said Gmail cleanup automation is not required; do not claim that the application performs it. |
| Transport, storage and location | Public requests and Gemini API calls use HTTPS; contact delivery goes through a Cloudflare service binding. The website does not persist submitted contact or AI input in an application database. | Gemini terms allow paid-service data to be processed or stored in any country. Cloudflare request-log retention/location, provider at-rest controls and mailbox deletion are not verified here; do not claim them. |

### Control applicability and evidence

| Control or obligation | Current disposition | Evidence and limit |
| --- | --- | --- |
| NIST SSDF, SP 800-218 | Engineering reference; partial evidence | Runtime checks, CI, code review practices and tests exist. No complete SSDF practice-by-practice assessment or certification is claimed. [NIST SSDF](https://csrc.nist.gov/Projects/ssdf) |
| OWASP ASVS | Web/API security reference; partial evidence | Input validation, safe errors, origin controls and regression tests were reviewed. No complete ASVS verification is claimed. [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/) |
| OWASP MASVS | Not currently applicable to code in this workspace | No native mobile app is present here; the Express service alone does not establish a mobile client or its controls. [OWASP MASVS](https://mas.owasp.org/MASVS/) |
| WCAG 2.2 AA | Public-facing target; partial verification | Existing responsive, keyboard and contrast checks are evidence, not a complete assistive-technology audit or conformance claim. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) |
| Section 508 | Conditional, not established | Applicability depends on a federal ICT procurement or other governing requirement; no such contract was verified. [Section 508](https://www.section508.gov/manage/laws-and-policies/) |
| FedRAMP | Not applicable to the verified deployment | This workspace uses Cloudflare Pages and Workers for public websites; no federal cloud service authorization or agency contract was established. Reassess before serving a federal agency workload. [FedRAMP](https://www.fedramp.gov/) |
| IRS Publication 4557 and FTC Safeguards Rule | Conditional, unresolved before real client tax-data intake | Current public demos use synthetic records. FTC guidance specifically lists tax-preparation firms among examples of covered financial institutions; assess APS's actual services, jurisdiction and data flow before real client records are collected. [IRS 4557](https://www.irs.gov/pub/irs-pdf/p4557.pdf) · [FTC Safeguards Rule](https://www.ftc.gov/business-guidance/resources/ftc-safeguards-rule-what-your-business-needs-know) |
| IRS Publication 1075 | Not applicable to the verified public demo; reassess if triggered | No federal tax information or agency/contract access was found in this workspace. [IRS 1075](https://www.irs.gov/pub/irs-pdf/p1075.pdf) |
| HIPAA | Not applicable to the verified public demo; reassess if triggered | No covered-entity/business-associate relationship or protected health information flow was established. [HHS covered entities](https://www.hhs.gov/hipaa/for-professionals/covered-entities/index.html) |
| Gemini API data terms | Service tier unresolved; sensitive uploads blocked by policy | Unpaid service terms permit use of prompts/files to improve products and human review. Paid service terms exclude that product-improvement use but allow limited abuse-monitoring retention. The deployed key's billing status was not verified. [Gemini API terms](https://ai.google.dev/gemini-api/terms) |

### Fresh checks and release gates

- On November 19, Node-guarded typecheck, lint, all 389 tests, both site builds,
  API build, and dependency checks passed. `pnpm audit --audit-level=high`
  reported no known vulnerabilities. The test suite also confirmed active
  manifests, lockfile, code, tests, and CI do not require Replit packages, SDKs,
  CLI, identity, or browser paths.
- The current project shell startup and command wrapper selected Node 26.13.1
  and pnpm 10.26.1. A bare outer agent shell reports Node 24.22.3 because it
  does not load the project startup hook. Replit documentation says the shell
  environment refreshes after reload; the editor's newly opened shell was not
  directly observed in this review.
- Semaphore's latest `main` pipeline passed on `e56864b`, but that does not
  validate the four local commits ahead of GitHub. Local checks passed before
  the generated-output cleanup commit, which contains no application-code
  changes; the documentation test and diff checks passed afterward.
- Cloudflare's newest record for `e56864b` is idle at the queued stage and has
  the explicit skip marker; it is not evidence of an active build. APS
  production last succeeded at `3e3509d`; the portfolio last succeeded at
  `027aa7e`. The APS watch-list `**` syntax was not confirmed by Cloudflare's
  published watch-path examples, which document `*`; no live setting was
  changed.
- The APS production Pages code calls `/_contact/challenge/claim`, but the
  deployed `aps-mailer` has one November 8 deployment and only the `EMAIL`
  binding. The current Worker source adds the claim route and budget resources
  after that date. This is a confirmed release mismatch; no live send was
  attempted. Wait for the active contact-email work, then review both deployed
  versions and use the documented two-stage, owner-approved rollout.
- Production and preview Pages both bind to the same mailer Worker. Preview
  isolation remains unresolved; do not use a real submission to test it.
- The `grahamoneill` Pages project still publishes the original static
  portfolio, not the interactive artifact. Do not change its root until the
  owner confirms the intended visitor experience.
- No deployment, push, merge, branch deletion, real document upload, model call,
  or real email test was performed.

### Earlier historical review record

The following records earlier reviews and their then-current evidence. Statements
about absent hosting, deployment, package counts, contact activation, or unpushed
CI are historical and must not be used as current status. Historical results are
retained rather than discarded.

### Historical bottom line

The technical checks are now reproducible in the repository, but this is **not
a blanket launch approval**. The project owner confirms that no production
environment or established release process exists. Remote CI activation,
license decisions and contact-form edge-limit activation need separate
evidence. No application credentials were copied into CI and nothing was
deployed.

### Historical service facts

- GitHub's API reports Actions enabled for this private repository. Its existing
  workflow list contained a dynamic Copilot review workflow, not a repository
  test/build workflow.
- Reading protection on `main` returned a GitHub plan restriction. Required checks
  and mandatory reviewer enforcement therefore have not been established.
  Do not change repository visibility to bypass this.
- Semaphore organization discovery worked, but project reads returned
  “Semaphore MCP read tools are disabled for this organization.” No existing
  pipeline could be inspected and no duplicate Semaphore project was created.
- An inspected GitHub commit had a failed Cloudflare Pages build check. This
  was an observed external result, not evidence of a production site; the
  project owner confirms no production environment or established release
  process exists.
- No Codacy result was present in the inspected latest-commit checks/statuses.
  The existing configuration is retained, but its live integration and continuous
  SAST enforcement are unverified.

### Historical review and scans

An independent engineering reviewer examined quality scripts, API boundaries,
test portability, contact/AI handling and documentation. Findings:

| Finding | Treatment |
| --- | --- |
| No repository CI | Added a pinned GitHub workflow and one `pnpm run ci` entrypoint; remote execution still needs a pushed commit |
| Partial post-merge typechecking | Added the canonical full workspace typecheck |
| Browser binaries missing on ordinary CI runners | Workflow explicitly installs Chromium using the existing locked Playwright |
| Shared API had no test script | Added a built-process health/404 smoke test |
| Middleware and handlers tested separately | Added composed Pages origin/AI-fail-closed boundary tests |
| LLC lacked real browser smoke coverage | Added all public routes at phone/desktop widths |
| Stale/overstated quality documentation | Replaced with current scope, executable commands and enforcement limits |
| No independently runnable source-security lint | Added focused ESLint rules to the local/CI gate, with tests proving unsafe code is rejected |
| Contact form lacks contact-specific abuse limiting | Added per-client and aggregate handler budgets plus a native mail Worker ceiling; local tests and Wrangler dry-run verify the implementation, not deployment or activation |

Boundary clarification after inspecting the running workflow: the API artifact's
development entrypoint wraps the Pages development harness and approved mail
gateway. Its separate Express service currently exposes only health; its
intended consumer is not established by this workspace's client code. The process test covers that route, while
existing harness tests and the Pages boundary tests cover the current LLC
development backend logic; neither establishes a mobile client contract.
Do not equate the Express process test with a live Pages integration test.

Fresh Replit dependency, static-code and privacy-dataflow scans returned zero
findings, and `pnpm audit --audit-level=high` returned no known vulnerabilities.
Those results do not dismiss the review's logic-level abuse finding.

### Historical license decisions

The current inventory contains 620 packages. Eight package entries had required
review; their current uses have since been explicitly approved by the project
owner and recorded in `scripts/license-reviews.json`:

- Three first-party development plugins have missing license metadata.
- `@img/sharp-libvips-linux-x64` declares LGPL-3.0-or-later.
- `axe-core`, `lightningcss` and its Linux binary declare MPL-2.0.
- `caniuse-lite` declares CC-BY-4.0.

The records preserve reported metadata, including unknown values; they do not
invent SPDX identifiers or claim that package licenses changed. Any change in
versions, use or distribution needs a fresh review. Per the owner's direction,
the license review is not a blocking routine validation. Release decisions
still require the appropriate license review.

### Historical operating procedure

1. Run the registered typecheck, test, build and dependency validations. Review
   the non-blocking license inventory separately.
2. Review fresh security findings and significant security/data changes
   independently. Do not send user submissions or credentials to review tools.
3. Push the reviewed changes when authorized, then confirm each GitHub job runs
   against that commit. A local result is not remote execution evidence.
4. Confirm the external source-scanning integration and merge controls available
   to the repository. Do not claim mandatory approval where it cannot be enforced.
5. Before any future launch, establish an owner-approved deployment process.
   The mail Worker's native limiter is declared in its Wrangler config; no
   additional Pages binding or manually created namespace is needed. Verify
   deployed bindings only if a deployment is later created; local implementation
   and dry-run evidence do not prove live activation.
6. Investigate the failed Cloudflare build before deciding whether to establish
   a production deployment.

This review does not reopen the separate repository-evidence investigation.
It also does not require connecting unrelated email, calendar, maps, design or
AI-observability services to a website quality pipeline.

### Historical local verification results

- The full CI entrypoint passed typechecking, then-current lint, all 266
  tests, both website builds and the API build.
- The subsequently added source-security lint passed on application code and
  its deliberate unsafe-code regression passed: 267 tests in the combined scope.
  The license policy tests also passed after recognizing the permissive
  BlueOak-1.0.0 license.
- A frozen-lockfile install succeeded. YAML syntax validation and
  `git diff --check` passed.
- The final dependency audit returned no known vulnerabilities. The new lint
  dependency graph initially introduced a moderate minimatch advisory; the
  latest direct parent still selected the affected major. A narrowly scoped
  override uses the patched version, verified by lint and rule regressions.
- New direct quality-tool dependencies declare MIT or Apache-2.0 licenses.
  They are development tools, not new application integrations.
- Five named Replit validations are registered: typecheck, lint, test, build
  and dependencies. The license checker passes with the eight recorded owner
  approvals; CI preserves an informational inventory.
- Both website previews returned HTTP 200 after workflow restarts, and the
  actual development Pages `/api/health` endpoint returned its healthy response.

The GitHub workflow, scheduled checks, Trivy action and Dependabot configuration
have not yet been executed remotely from these workspace changes. Local passing
results must not be reported as a remotely passing or enforced pipeline.

### Historical contact abuse-control evidence

- The contact handler reserves a budget before each delivery attempt: three valid
  submissions per client and twenty overall in a sixty-second fixed window.
  These counters are bounded and synchronous, but are **per isolate**, reset on
  restart, and are not a distributed or persistent quota.
- The mail Worker's Wrangler config declares Cloudflare's native rate limiter:
  twenty delivery attempts per sixty seconds on one fixed recipient key. It
  counts failures too and rejects before calling the email binding. Cloudflare's
  limit is approximate and per location, not a strict worldwide cap. It is
  configured, not confirmed active in a deployed Worker.
- No new Pages binding is required. Local handler limits and the development
  Gmail path are available in the current workspace; no production mail Worker
  or deployed contact path has been verified.
- Development uses the same handler budget and overwrites caller-supplied IP
  headers with the socket address. Users behind the development proxy may share
  its small client allowance; this is deliberately conservative.
- Regression tests use fake mail providers only. They cover direct requests
  without Origin, changing form content/IP headers, concurrency, expiry,
  thresholds, upstream throttling, unavailable limiters and failed deliveries.
  The existing form displays the returned error and retains input for retry.
- `wrangler deploy --dry-run` accepted the mail Worker configuration and reported
  `CONTACT_SEND_LIMITER` as twenty requests per sixty seconds. This validates
  configuration only; no Worker was deployed and no real email was sent.
- Cloudflare references:
  [native rate limits and accuracy](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/)
  and [Pages service bindings](https://developers.cloudflare.com/pages/functions/bindings/#service-bindings).

# Engineering quality review

## Current status

The [repository verification record](repository-verification.md) is the
authoritative current status; the observations and counts below are historical.
The repository now targets Node 26. The owner approved Semaphore as the
replacement for GitHub Actions and separately authorized disabling the
non-operational Actions quality workflow. That workflow is now disabled, not
deleted. Semaphore project creation, YAML validation and artifact-retention
configuration succeeded through the connected API. Actual execution and any
remaining activation limits must be checked in the verification record; setup
success alone is not proof that CI works. Local verification is not a blanket
release approval.

## Historical review record

The following records the earlier review and its then-current evidence. In
particular, earlier statements about absent hosting or unpushed CI must not be
used as current status. Historical results are retained rather than discarded.

## Bottom line

The technical checks are now reproducible in the repository, but this is **not
a blanket launch approval**. The project owner confirms that no production
environment or established release process exists. Remote CI activation,
license decisions and contact-form edge-limit activation need separate
evidence. No application credentials were copied into CI and nothing was
deployed.

## Verified service facts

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

## Review and scans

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

## License decisions still required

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

## Operating procedure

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

## Local verification results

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

## Contact abuse-control evidence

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

# Engineering quality review

## Bottom line

The technical checks are now reproducible in the repository, but this is **not
a blanket production approval**. Remote CI activation, license decisions,
contact-form abuse protection and current deployment health need separate
evidence. No application credentials were copied into CI and no release was
triggered.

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
- The inspected GitHub commit had a failed Cloudflare Pages build check. This
  is an observed external result, not a diagnosis of the current deployed site.
  Its build logs and current production health still need deployment-specific
  investigation before release.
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
| Contact form lacks contact-specific abuse limiting | **Open:** origin validation is not a rate limit; direct anonymous requests can still flood the fixed recipient |

Boundary clarification after inspecting the running workflow: the API artifact's
development entrypoint wraps the Pages development harness and approved mail
gateway. Its compiled Express entrypoint is a different, health-only surface.
The new process test covers that compiled entrypoint, while existing harness
tests and the Pages boundary tests cover the current development backend logic.
Do not equate the Express process test with a live Pages integration test.

Fresh Replit dependency, static-code and privacy-dataflow scans returned zero
findings, and `pnpm audit --audit-level=high` returned no known vulnerabilities.
Those results do not dismiss the review's logic-level abuse finding.

## License decisions still required

The current inventory contains 620 packages. Eight package entries require
review under the conservative policy:

- Three first-party development plugins have missing license metadata.
- `@img/sharp-libvips-linux-x64` declares LGPL-3.0-or-later.
- `axe-core`, `lightningcss` and its Linux binary declare MPL-2.0.
- `caniuse-lite` declares CC-BY-4.0.

Inspect actual license texts, whether code is modified/distributed, and required
notices. This is a review queue, not a claim that these dependencies must be
removed. No legal exceptions or approvals were invented. The strict gate is
expected to remain red until these decisions are resolved.

## Operating procedure

1. Run the registered typecheck, test, build, dependency and license validations.
2. Review fresh security findings and significant security/data changes
   independently. Do not send user submissions or credentials to review tools.
3. Push the reviewed changes when authorized, then confirm each GitHub job runs
   against that commit. A local result is not remote execution evidence.
4. Confirm the external source-scanning integration and merge controls available
   to the repository. Do not claim mandatory approval where it cannot be enforced.
5. Resolve contact abuse protection using an edge-supported control, test it,
   and verify the deployed binding/rule. Do not silently disable the live form
   by requiring a binding that has not been provisioned.
6. Inspect the failed Cloudflare build and verify production separately before
   making a release decision.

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
- Six named Replit validations are registered: typecheck, lint, test, build,
  dependencies and licenses. The strict license command fails as intended on
  the eight unresolved entries. No unreviewed exceptions were added.
- Both website previews returned HTTP 200 after workflow restarts, and the
  actual development Pages `/api/health` endpoint returned its healthy response.

The GitHub workflow, scheduled checks, Trivy action and Dependabot configuration
have not yet been executed remotely from these workspace changes. Local passing
results must not be reported as a remotely passing or enforced pipeline.

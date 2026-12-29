# Code quality

## Bottom line

The site has repeatable checks, including browser regressions. The Cloudflare
Pages build runs them: its build command is `pnpm run ci:cloudflare`, which
downloads the test browser, then runs type checks, lint, all tests, the site
build, the dependency audit and a Trivy security scan. A failed check stops the
Cloudflare build. Separately, [GitHub Actions](../.github/workflows/ci.yml) runs
the full verifier (`bash scripts/verify.sh --full`) on pushes and pull requests
targeting `main`. Semaphore is no longer used.

## Run the same checks locally and in CI

Use Node 26 and pnpm 10.26.1. The `.nvmrc` and root `packageManager` select the
package-manager version. Do not use npm to install workspace dependencies or
regenerate the dependency graph. The isolated CI tool bootstrap is not a
workspace install.

```sh
pnpm install --frozen-lockfile
# Ubuntu runner prerequisites for existing PDF/archive tests:
# sudo apt-get update && sudo apt-get install --yes poppler-utils unzip
# On a fresh Linux CI runner, install the browser matching the locked Playwright:
pnpm --filter @workspace/applied-policy-systems exec playwright install --with-deps chromium
pnpm run ci
pnpm run check:dependencies
pnpm run licenses:report
```

`pnpm run ci` runs the full workspace typecheck, the existing lint command,
tests, both current website builds, and the shared API build. `lint` combines
TypeScript checking with `lint:security`: a focused ESLint security baseline
covering the site, its server, the shared API, mailer and shared helpers.
It rejects dynamic execution, unsafe regular expressions and unsafe legacy
buffer operations, with zero warnings allowed. It is not a full style or
accessibility lint configuration.

| Area | Executable coverage |
| --- | --- |
| `artifacts/applied-policy-systems` | Pages Functions, validation, origin/security headers, AI budgets, mocked model/email failures, demo logic, copy and documentation |
| `apps/mailer` | Private mail Worker validation and send behavior |
| LLC browser smoke | Real public routes at 390px, 768px and 1280px, one main/title, runtime errors and horizontal overflow |
| `artifacts/api-server` | Built service startup, `/api/healthz` contract and absent routes |
| Root scripts | Documentation sync, retention script safety, development wiring, memory rules and dependency-license policy |

The API artifact's development entrypoint delegates to the Cloudflare Pages
development harness; it serves the LLC contact/AI handlers locally and includes
the approved development mail gateway. Those handlers live in the LLC's Pages
Functions and deploy to Cloudflare. The separate Express service currently
serves only health; its process test does not verify the Pages deployment or a
mobile client contract. This workspace does not identify its intended consumer.
Security lint includes the real development entrypoint and gateway scripts.
Boundary tests compose site middleware
with handlers/AI middleware; they do not prove production bindings exist.
Browser tests use synthetic data and must not send real email, consume paid AI
quota, or exercise destructive operations.

## CI and security

The Cloudflare Pages build (free plan: 500 builds a month, one at a time,
20-minute limit) runs `pnpm run ci:cloudflare`:

- Typechecks, tests and builds, with Chromium downloaded before browser tests.
- Source-security lint against the shipped application code; its rules have a
  regression test that deliberately supplies unsafe code and checks rejection.
- Dependency advisories (`pnpm run check:dependencies`; high/critical fail).
- Trivy filesystem vulnerability, secret and configuration scans
  (`scripts/ci/scan.sh`; high/critical fail, including unfixed advisories).
  This scans the checked-out tree, **not** historical commits or deployed
  environments. The scanner is Trivy 0.76.2 (Apache-2.0), verified against its
  official release checksums. Logs show finding identifiers, severity and
  file, not raw secret matches.

A failed check stops the build, so a new high advisory also blocks publishing
until it is fixed. The license inventory (`pnpm run licenses:report`) is not
part of the build; run it before a release. Dependabot keeps opening update
pull requests.

Branches matching `ci/*` are excluded from previews on both Cloudflare Pages
projects; production `main` and previews for other branches are unchanged.
Do not push unpublished local application changes to `main` just to enable CI.
The owner separately authorized a CI-only merge: its isolated main-based branch
contains only the pipeline, CI helpers, Node validator and CI documentation.
See the verification record for earlier run history.

As verified on December 23, 2026, `Nash0984/apsllccode` is public and `main`
branch protection requires pull requests and the `Cloudflare Pages` check
(`strict: false`, `enforce_admins: false`, `0` required reviewer approvals so
the solo owner can merge docs-only pull requests skipped by Cloudflare's
`path_excludes`), blocks force pushes and branch deletion, and automatically
deletes merged branches. Dependabot vulnerability alerts, Dependabot security
updates, secret scanning, and push protection are enabled.

Dependabot is configured for weekly package and action update pull requests.
Updates still require review and passing tests; they are not automatically merged.

Earlier dependency, SAST and privacy-dataflow scans ran in Replit; their results
stay in the engineering review record. The Trivy scan in the Cloudflare build is the current repository scan. A clean
scan is not proof of security or compliance.

The existing `.codacy/codacy.config.json` specifies ESLint9, Stylelint,
Opengrep, Trivy, Checkov, complexity and documentation checks. Local configuration
does not prove that Codacy Cloud is installed, synchronized or posting required
checks. Verify the service's result on the target commit before treating it as
active continuous source analysis.

## Dependency licenses

`pnpm run licenses:report` inventories **all** installed dependencies, including
devDependencies: Vite client packages can be shipped even when listed there.
It writes `generated-artifacts/quality/licenses.json`. CI preserves the report
for 14 days as a non-blocking review artifact. The stricter, manual
`pnpm run check:licenses` command remains available for license review, but it is
not a required validation or CI gate.

Conditional or attribution licenses are review flags, not a finding of unlawful
use. Investigate usage/distribution and obtain appropriate approval or replace
the package. Do not silently allow-list unknown licenses or treat a tooling
license as automatically applying to the generated website.

## Coverage, reviews and release decisions

`pnpm run coverage` is a legacy, partial Node coverage report. It omits code
never imported by those tests and does not describe whole-site or browser
coverage. Do not cite its percentage as total product coverage.

Use the pull-request template to record tests, accessibility checks, data/security
risks and rollback. An independent code review is an additional assessment, not
third-party certification. Repository permissions and branch/ruleset settings
determine whether any check actually prevents merging.

Release is no-go while high-risk findings, unresolved license decisions,
unverified essential deployment configuration, or failing checks remain.

# Semaphore engineering checks

Semaphore replaces the disabled GitHub Actions `Engineering quality` workflow.
Its independent blocks run workspace typechecking, lint, tests and builds;
dependency auditing and a non-blocking license inventory; and Trivy
vulnerability, secret and configuration scanning.

The pipeline is `.semaphore/semaphore.yml`. Its Linux F1 runner installs the
latest official patch of the declared Node major with checksum verification,
selects the exact pnpm version from `package.json`, checks the Node runtime and
uses a frozen dependency install. Existing PDF/archive tests receive Poppler
and unzip, and browser tests receive the Chromium matching locked Playwright.
These are CI prerequisites, not additions to the shipped websites.

No application credentials are configured. Forked PRs receive no application
secrets. Native Semaphore block statuses report actual results to GitHub.
The native license job artifact is retained for two weeks; raw secret matches
are not uploaded.

GitHub repository administrator access does not override this private
repository's current branch-protection plan restriction. Reported statuses are
not a claim of enforced merge blocking. No visibility or billing change is part
of this setup.

The weekly task uses Monday 09:23 UTC. Its schedule is enabled only after the
pipeline files are present on `main` and the integration has passed.

The CI-only integration uses a `[CF-Pages-Skip]` commit prefix, documented by
Cloudflare, to avoid publishing either website. This is deliberately **not**
Semaphore's `[skip ci]` marker: the CI checks must still run. The integration
must not contain changes under application, package or website-content paths.
Both Pages projects exclude preview branches matching `ci/*`; production
deployments from `main` remain enabled.

The obsolete Actions quality workflow has been removed from the current tree;
its prior definition remains in Git history. Semaphore is the only configured
repository quality pipeline. GitHub Actions service-level controls and
unrelated Copilot and Dependabot automation are separate and unchanged.

## Real-runtime preflight matrix

A separate three-job matrix uses the declared `.nvmrc` major, the previous LTS
major (declared minus two), and the next major (declared plus one). The bootstrap
downloads checksum-verified official Node executables and the exact declared
pnpm version. If the next major has no stable release, it explicitly uses the
latest available official prerelease from Node's release index. Missing releases
fail the job rather than silently substituting another runtime.

The dependency-free verifier checks the real executable's major and exercises
the direct preflight plus actual root and filtered build preflight prefixes in
an isolated workspace. Application work is replaced with a file-writing sentinel:
the supported runtime must reach it, and both unsupported runtimes must exit
with the actionable runtime error without creating it. No matrix job installs
application dependencies, builds the application, or uses simulated versions.

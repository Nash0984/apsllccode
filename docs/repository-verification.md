# Repository verification

## Current baseline — December 31, 2026 (America/New_York)

**Bottom line:** the `fix/aps-repository-quality` branch is based on GitHub
`main` at `59b384f38453a57f194b62342cc7bee6a66a6327`. The website, privacy,
tests and supporting documentation changes have not been merged or deployed.
The production site still serves that `main` commit.

### Current verification and live state

- The full `scripts/verify.sh --full` run passed on Node 26. It included
  typechecking, lint, the complete test suite, browser/accessibility checks,
  project builds and dependency checks. No dependency or lockfile changed.
- The public-pages browser suite exercised phone, tablet and desktop layouts,
  including the mobile tool-filter interaction and EITC residence-question
  paths. No personal-portfolio files changed.
- A read-only `pnpm run smoke:aps-domains` check passed for both public APS
  domains. Each page returned HTTP 200 and `GET /api/contact` reported active
  Turnstile settings. No form was submitted and no email was sent.
- Cloudflare's latest production deployment was successful on `main` at
  `59b384f38453a57f194b62342cc7bee6a66a6327`. The production Pages config binds
  `MAILER` to `aps-mailer`; preview has no mailer or Turnstile configuration.
- The production Pages project still lists `GEMINI_API_KEY`, and Cloudflare
  still lists `aps-ai-rate-limits`. The APS source has no runtime reference to
  either. No secret value was read, and neither external resource was changed.
  Check for other consumers and obtain owner approval before removal.
- The contact-email cleanup script is prepared, but its mailbox installation
  and activation status are unverified. No mailbox access or message changes
  occurred. The privacy page says the status is unverified and describes the
  script's stored metadata, broad scope and remaining reply race.

## Historical snapshot — November 19, 2026

**Bottom line:** local `main` is four commits ahead of refreshed `origin/main`;
four documentation files are modified but uncommitted. The refreshed remote has
15 named branches (main plus 14 non-main); `origin/HEAD` is only a pointer. No
branch was merged, deleted, or pushed during this review.
The production Pages and mailer versions do not yet match the current contact
flow, so do not release the pending local commits or send a live test email.

### Git and branch dispositions

`origin/main` is `e56864b`. Local `main` is `1e00ee1`, with four commits not on
GitHub: `929eb43` (documentation and quality standards), `1dcc0c7` (Applied
Policy Systems components and ontology configuration), `df7a6c0` (Replit
environment settings), and `1e00ee1` (generated-output cleanup and ignore
rules). The cleanup commit is locally authored as Replit Agent; it is not pushed.
The two earlier code/runtime commits can trigger a Pages build if pushed.

Commit `1e00ee1` removed 740 generated `.site-dev` files from the repository and
workspace and added ignore rules. The generated copies are no longer present on
disk but can be rebuilt; application source is unchanged by this cleanup.
Four documentation files have additional uncommitted edits. The full local
typecheck, lint, tests and builds passed before the cleanup commit; the commit
contains no application-code changes. The documentation-specific test and diff
checks passed after the later edits.

Patch-unique counts below compare current remote refs with refreshed
`origin/main`. A unique commit is not automatically worth merging; paths and
current use were checked against the earlier rename-aware ledger below.

| Remote branch | Unique commits | Current disposition |
| --- | ---: | --- |
| `origin/agent/contact-gate-no-alert-monitor` | 3 | Preserve without merging. Its contact-monitor changes overlap active mailer work, and a replay-barrier removal conflicts with the accepted one-time protection. |
| `origin/ci/portable-browser-test` | 2 | Preserve for separate review. It contains 976 evidence-corpus files absent from `main` plus unrelated runtime/CI changes. |
| `origin/ci/semaphore-status-verification` | 0 | No unique patch to preserve; current Semaphore status verification is already in `main`. |
| `origin/claude/contact-email-addresses-k7htgq` | 0 | No unique patch; its contact-address change is already represented in `main`. |
| `origin/cleanup-remove-unused-loader2-import-10228479334298876644` | 1 | Do not merge: the target is the retired root-level `ContactForm`, not either active site. |
| `origin/fix-sensitive-data-logging-server-4354405929712987355` | 1 | Do not merge: the target is the retired root server; current API logging is handled separately. |
| `origin/jules-18360010567828322121-0e261ff8` | 1 | No active target; the current health tests cover more, while its update-check helper only fetches and prints Git status. |
| `origin/jules-7082215905881836608-04acbf68` | 1 | The five PR 42 source files were preserved under `.migration-backup`, removed 2026-11-20 and still in Git history at `f72490c`; no merge or deletion. |
| `origin/jules-8227949978481018772-03c5c19e` | 2 | No active target; its missing-key test covers the retired chat route. |
| `origin/jules-982111295384837896-b3e84964` | 3 | No active target; current workspace already declares the Gemini package, and the branch includes an obsolete root npm lockfile. |
| `origin/perf-optimize-formal-logic-cache-15890600313216583908` | 1 | Cache protections are already present in the active service; do not port a second copy. |
| `origin/perf-optimize-platform-pillars-12498513308291906297` | 1 | Targets the retired Platform page; current public routes use Services. |
| `origin/review/sync-after-task-merges` | 28 | Preserve for a separate review. It contains mixed code, tests, and records and is not safe to merge wholesale. |
| `origin/security-fix-info-disclosure-api-5091002194190268189` | 1 | No active target; the branch addresses retired root endpoints. |

Local `replit-agent` has a different history (131 commits and 26 patch-unique
commits), but its current file tree is identical to `main`; it contains no
different files to port. Local `subrepl-9w361uv1` has no unique commits and is
an older tree. Neither reference was deleted. Local
`review/sync-after-task-merges` has 31 commits not on `main`, including three
commits not on its GitHub counterpart; its tree differs substantially. It
remains unmerged and unpushed. These references should not be treated as clean
or redundant solely from their names.

### Current checks and release state

- `pnpm audit --audit-level=high` passed on November 19 with no known
  vulnerabilities. The previously reported Picomatch advisory is withdrawn and
  no longer appears in the current audit feed.
- Local Node-guarded typecheck, lint, tests (389 passed), site/API builds, and
  dependency check all passed on November 19. Semaphore's latest `main` run
  passed on `e56864b`; it does not test the three unpushed local commits.
- The configured project shell hook and command wrapper select Node
  `26.13.1` and pnpm `10.26.1`. The outer agent command shell reports Node
  `24.22.3` when it does not load the project hook; that is not evidence of the
  Replit editor shell after reload. See [deployment](deployment.md).
- Cloudflare's latest records for `e56864b` are idle at the queued stage and
  carry the documented `[CF-Pages-Skip]` marker; they are not running builds.
  Portfolio production last succeeded at `027aa7e`. LLC production last
  succeeded at `3e3509d`. The Pages `MAILER` binding points production and
  preview to the same Worker. Its live bindings do not match the current source
  contract; see [the rollout record](contact-budget-rollout.md).
- The APS watch list uses `artifacts/applied-policy-systems/**`. Cloudflare's
  current build-watch documentation describes `*` matching across path
  separators; it does not establish the behavior of this `**` pattern. This
  review did not change the live setting or infer that it caused a skipped
  build.
- At the time of this check, the personal domain was attached to the original static `graham-oneill-website/apps/staticGFO`
  project. The separate interactive portfolio under
  `graham-oneill-website/artifacts/personal-portfolio` is not the current Cloudflare build source.
  That source choice remains unresolved; no root was changed.

## Historical branch reconciliation and synchronization — November 17, 2026

**Bottom line:** the earlier path-only review was not reliable. Git history
shows the root LLC source moved during migration and was later retained in a
tracked backup; the active LLC is
`artifacts/applied-policy-systems`. A branch path missing from the root therefore
does not by itself mean its code is obsolete.

The code was rechecked against both rename history and the active workspace.
The user-directed outcomes are recorded below; no old root application was
merged wholesale into the current sites.

### Current synchronization state

The local and GitHub `main` branches had diverged after later task merges:
three local commits and four GitHub commits shared the same base. The four
GitHub commits include merged PR 50's Semaphore status verification. Their
only overlapping path was this report; the histories merged cleanly on the
review branch `review/sync-after-task-merges`. No force push or production
deployment was used.

Immediately before publishing that review branch, GitHub had these 13
non-main branches:

- `agent/contact-gate-no-alert-monitor`
- `ci/portable-browser-test`
- `ci/semaphore-same-sha-retry`
- `ci/semaphore-status-verification`
- `cleanup-remove-unused-loader2-import-10228479334298876644`
- `fix-sensitive-data-logging-server-4354405929712987355`
- `jules-18360010567828322121-0e261ff8`
- `jules-7082215905881836608-04acbf68`
- `jules-8227949978481018772-03c5c19e`
- `jules-982111295384837896-b3e84964`
- `perf-optimize-formal-logic-cache-15890600313216583908`
- `perf-optimize-platform-pillars-12498513308291906297`
- `security-fix-info-disclosure-api-5091002194190268189`

PR 51 was the only open pull request at that point. PR 42 is closed and its
remote branch remains; PR 50 is merged and its remote branch remains. The
review branch above adds one more non-main reference when published.

The following branch ledger records the initial review; it is not itself a
current list of remote refs.

| Branch reviewed | Rename-aware finding |
| --- | --- |
| `agent/contact-gate-no-alert-monitor` | The monitor removal is already in current main (`c7e4b06`); current mail delivery still enforces the one-time challenge claim. The branch version removes that protection, so it must not be merged unchanged. |
| `ci/portable-browser-test` | The portable Chromium-path validation was adapted into the personal-portfolio test helpers. Its `/repl/tools/bin/chromium` fallback, Linux-only dependency exclusions and removal of Node-runtime wrappers were not adopted. Its 976-file evidence corpus remains on the branch and was not copied. |
| `claude/sync-gitbook-richtext-tests` | Its token-restoration test change is present in `main` as `5be41c3`; the exact-duplicate remote branch reference was removed. |
| `cleanup-remove-unused-loader2-import-10228479334298876644` | The old root `ContactForm.tsx` is not part of either active site; the import-only cleanup has no current target. |
| `fix-sensitive-data-logging-server-4354405929712987355` | The old root `server.ts` is no longer an active service. Current API failure logs use fixed event names and request IDs, not contact form contents. |
| `fix/test-chat-missing-api-key-16226093371960455631` | The old `/api/chat` test is superseded; active AI endpoint tests verify a generic 503 when configuration is missing. |
| `jules-10210180320825238870-30d9d1b2` | The Gemini cache and client-error test work was ported in `1ca6a4a` and improved in the active service; its npm lockfile changes are not part of this pnpm workspace. |
| `jules-14090200744271550525-3a3386e6` | Its additional ResearchPage optimization was archived under `.migration-backup/branch-archives/pr-13-research-performance/`, removed 2026-11-20 and still in Git history at `f72490c`; the remote branch reference has since been removed. |
| `jules-16483231916620770712-94679f06` | Closed PR 41 targeted the retired chat route and replaced `_redirects` with the different `_routes.json` mechanism. It was not ported; current redirects and active AI-boundary tests remain, and the remote ref has since been removed. |
| `jules-18360010567828322121-0e261ff8` | The active health test covers more cases. Its unused `update-check.cjs` only fetches `main` and prints Git status, so it was not made an application or CI dependency. |
| `jules-6505043592417936693-8c69cf83` | The active Pages middleware has an explicit origin allowlist, blocks untrusted state-changing requests and has regression tests; the branch's old root server is gone. |
| `jules-7082215905881836608-04acbf68` | The exact five changed files from PR 42 were archived under `.migration-backup/branch-archives/pr-42-research-refactor/`, removed 2026-11-20 and still in Git history at `f72490c`. PR 42 was closed without merging; its remote branch remains. |
| `jules-8227949978481018772-03c5c19e` | Its missing-key test targets the retired chat route; the active AI tests cover the current 503 behavior. |
| `jules-8643412578970933680-42cb5bb5` | The health-test patch is equivalent to code already on main; the exact-duplicate remote branch reference was removed. |
| `jules-982111295384837896-b3e84964` | The current workspace already declares `@google/genai` at `^1.52.0`; its missing-key test is covered by active tests. Its root npm lockfile is obsolete. |
| `perf-optimize-formal-logic-cache-15890600313216583908` | Cache behavior is already ported and bounded in the active Gemini service, with retry and eviction tests. |
| `perf-optimize-platform-pillars-12498513308291906297` | This optimizes the retired `Platform` page; current `/expertise` and `/capabilities` routes redirect to `/services`. |
| `security-fix-info-disclosure-api-5091002194190268189` | Current AI handlers return fixed error messages and log request IDs rather than provider details. The old root endpoints are not used. |

Two exact-duplicate remote references were removed after confirming their commits
were already represented in `main` and neither had a pull request. Subsequent
task merges and cleanup changed the remote branch count; the current 13 branch
references are listed above.

Local-only references were checked separately:

- `ci/portable-browser-test` was removed locally only after confirming its
  unpublished solo-ownership note is already in `main`; the GitHub branch
  remains.
- `ci/semaphore-quality` and `subrepl-cs6bczwc` pointed to commits already in
  `main`, so their redundant local references were removed.
- `replit-agent` remains a local snapshot, not a GitHub branch. Its final tree
  differs from `main` in only two files: older workflow commands without the
  Node 26 wrapper and an older GitBook test that does not restore its token.
  Its 95 commits outside `main` are being preserved until the owner decides
  whether to remove that local historical reference.
- The domain note is already on `origin/main`; the local `main` had no unpublished
  domain-note commit to push before this reconciliation.

Cloudflare's current watch lists do not include the non-live archive or the
new portfolio test helper, so these changes do not trigger a site deployment.
No Cloudflare setting or queued deployment was changed. The portfolio and LLC
production projects remain configured as before.

## Branch reconciliation — November 21, 2026

Reviewed against GitHub `main` at `c5a3a60`. Compare file content and the
current implementation before merging or removing a source branch; commit
counts alone do not show which work is missing.

| Source | Disposition |
| --- | --- |
| `review/sync-after-task-merges` | Preserve the [original-software review records](website-review/README.md#preserved-original-software-review) and adapt the build/CI prerequisite regression to the current commands. Do not wholesale merge: the branch also changes the portfolio archive, API generation, contact flow and published design. Keep both tips for the changes not selected here. |
| `jules-8227949978481018772-03c5c19e`, `jules-982111295384837896-b3e84964` | Apply the useful test intent to all five current APS AI handlers: missing credentials return a generic 503 with a request ID, and no upstream request is sent. Do not restore the retired root API or its 500 response that named the missing credential. |
| `agent/contact-gate-no-alert-monitor` | Monitor removal is already in `main`. Keep the current one-time protection on contact submissions. |
| `ci/portable-browser-test` | The portable browser helper is already in `main`. Do not restore the old CI configuration as a side effect. The old branch also holds large research exports; a blob comparison found nonmatching copies among them. They remain on that branch and are not claimed to be duplicates or restored here. |
| `jules-7082215905881836608-04acbf68` | The research patch remains recoverable in Git. Do not re-create the historical import folder removed in `f3c699f`. |
| Local `replit-agent`, `subrepl-9w361uv1`; GitHub `claude/contact-email-addresses-k7htgq`, `claude/project-thread-3j44sr`, `claude/project-thread-nir9vr` | Exact `main` tree (`replit-agent`) or already ancestors of the reviewed `main`. No code to carry over. |
| Open Dependabot pull requests | Separate dependency upgrades. Keep them out of the historical-branch merge. |

No contact, model, website, or dependency behavior was changed by this recovery.

## Semaphore branch-check verification — November 17, 2026

### Access route

The Semaphore MCP tools still return “Semaphore MCP read tools are disabled
for this organization.” This limitation applies to that MCP route; it does not
prevent access through the separately connected Semaphore API integration.
That API returned HTTP 200 for organization project listing and workflow and
pipeline reads. It confirmed the private `apsllccode` project
(`ceb0089b-6c3a-445a-802c-0c24af7a3333`), its GitHub App repository connection,
and branch, pull-request and forked-pull-request triggers. No Replit package,
application dependency, or GitHub Actions workflow was added or used as CI
evidence.

### Verified branch run and commit status

The successful `ci/portable-browser-test` branch run finished on November 14
with Semaphore pipeline result `passed` for commit
`6b312c1e97e36d40436f63648276291a55f44a3a`. The [Semaphore workflow and
pipeline](https://jawn.semaphoreci.com/workflows/734891ef-ddba-4fb9-a964-7e2288536c77?pipeline_id=6e00e67b-c870-4037-be19-eedaa09c1230)
reports that exact branch and commit. GitHub's commit-status endpoint for the
[same commit](https://github.com/Nash0984/apsllccode/commit/6b312c1e97e36d40436f63648276291a55f44a3a)
returns three successful `ci/semaphoreci/push` statuses and three successful
`ci/semaphoreci/pr` statuses; their target URLs point to the Semaphore workflow
and pipeline. Semaphore results appear as GitHub **commit statuses**, so the
`check-runs` endpoint alone is not a complete way to look for them.

### Historical PR 42 status run

At the time of this check, PR 42 was open, not draft, at head commit
`0783bf63799560dab185b01a33e7a244dd2a9dee`. Before a manual trigger, no
Semaphore workflow was listed for its branch. An
[API-triggered run for `refs/pull/42`](https://jawn.semaphoreci.com/workflows/ff8569c7-20ff-496b-8286-fda39cf8c02e?pipeline_id=dfd46bb7-9652-42fb-8e1d-0c33eb779bd0)
on that exact commit ended `failed` with result reason `stuck`, before any
blocks or jobs were created. It did not post a Semaphore status to the commit.
This was a provider startup failure, not a test failure or a passing check.
PR 42 has since been closed without merging; its source is preserved in the
non-live archive and its remote branch remains. GitHub's commit-status endpoint
continued to return no statuses for its head after the run.

### Repeatable verification route

1. Use the connected Semaphore API route, not the disabled MCP read route, to
   list `/api/v1alpha/projects?page=1` and find `apsllccode`.
2. List workflows at
   `/api/v1alpha/plumber-workflows?project_id=<project-id>` (optionally filter
   by `branch_name`). Read the workflow's `commit_sha` and `initial_ppl_id`,
   then fetch `/api/v1alpha/pipelines/<initial_ppl_id>`. Confirm the branch,
   exact commit, `state: done`, and `result: passed` before calling it a pass.
3. Open that exact GitHub commit's status page or read
   `/repos/Nash0984/apsllccode/commits/<sha>/status`. Confirm the
   `ci/semaphoreci/*` context is successful and its `target_url` opens the
   same Semaphore workflow. Do not use GitHub Actions check-runs as a substitute
   for this status lookup.
4. If the MCP route reports its organization-level read restriction, switch to
   the separate connected Semaphore API route. If a run remains stuck before
   jobs start, report that as an execution-start failure and do not treat it as
   a code-check result.

The November 16 local workspace verification used Node 26. Two
default-concurrency full-suite attempts hit a 30-second page-load timeout in
the LLC browser test; the isolated test passed, and serializing the portfolio
test files made all 62 tests pass. The subsequent full `pnpm run ci` passed
typecheck, lint, tests, site builds and the API-server build. The separate
dependency audit reported no known vulnerabilities. No new dependency was
added.

## Historical preparation snapshot — November 14, 2026

**Status at that time: release no-go.** This November 14 snapshot is retained
for provenance only. Its branch counts, pull-request state and push approval
are not current; use the November 16 reconciliation and CI evidence above for
the latest verified state.

The dated findings below remain historical evidence and must not be treated as
today's code or Git state.

### Verified in this preparation pass

- Local `main` is 30 commits ahead of the freshly inspected GitHub `main`
  (`4a9ebc74ea218d103539171f61c0e99eacc17db6`); no push was made.
  The outgoing comparison contains 123 changed files, including application,
  mailer, CI, runtime and evidence/review changes—not documentation alone.
  These counts describe the snapshot before this update, not future checkpoints.
- `git fsck --full --no-dangling` and the outgoing `git diff --check` passed.
  No merge, history rewrite, cleanup deletion or application dependency
  installation occurred.
- At the start of preparation, the existing runtime check passed on Node 24.22.1.
  That verified the then-current Node-24 configuration, not the Node-26 target;
  the fresh Node-26 verification is recorded below.
- `pnpm run check:dependencies` reported no known vulnerabilities.
  `pnpm run check:licenses` examined 621 installed packages, including eight
  previously owner-reviewed exceptions; none required new review.
  The outgoing dependency lockfile is unchanged.

### Runtime installation limitation resolved in the same preparation

The approved target is the current suitable LTS, Node 26, accepting supported
patch updates rather than freezing an exact patch release. The root engine
range and version files now select Node 26. The configuration guard derives
its expected major from the declared engine range rather than hard-coding 24.

Replit's managed module catalog currently offers Node through major 24.
An installation attempt for the documented `nodejs_26` system dependency failed:
the package is absent from the managed index. Independently, Nix evaluation
reported that the configured `stable-26_05` channel path is missing and the
fallback package set has no `nodejs_26` attribute. Consequently, the documented
Nix suggestion has **not** been demonstrated to work in this environment.

**Those failures established limitations of those installation routes, not
unavailability of Node 26.** Following the owner's correction, upstream nvm
installed the official Node 26.13.1 Linux binary and verified its archive
checksum against nodejs.org. The MIT-licensed version manager and downloaded
runtime remain outside Git and deployment assets in the ignored toolchain
directory. No application dependency or lockfile was added or replaced.

All four managed development services now run under Node 26.13.1, verified
from their actual running executables. The validation workflows also select
the agreed runtime. The platform's base Node-24 module remains for its tools;
new ordinary interactive shells now activate Node 26 automatically through the
project startup hook. A fresh shell verified both Node and pnpm under Node 26.
Agent/noninteractive entrypoints retain the explicit launcher.
The launcher runs pnpm itself under Node 26, including nested pnpm calls.

Fresh verification on Node 26 passed the full `pnpm run ci` sequence:
type checks, lint/security lint, application and tooling tests, both site
builds and the API build. Focused runtime/allow-list tests and security lint
also passed after the final development-loader adjustment. Real Node 24 was
confirmed to fail the Node-26 preflight; the guard was not bypassed.
Both website previews rendered successfully after restart, and the API's
private local Pages runtime reported its health endpoint ready.

The native-library path needed by the alternative runtime is explicitly
allowed into the development subprocess; unrelated credentials and
`NODE_OPTIONS` remain excluded by the existing environment boundary tests.
Only `libatomic` is exposed from Nix, avoiding substitution of an older
`libstdc++`. Setup is repeatable through
`bash scripts/setup-node-runtime.sh`; ordinary workflow startup never downloads
a runtime silently. See [workspace-migration.md](workspace-migration.md#commands).

### Release implications still requiring resolution

The outgoing Pages contact handler now requires the mailer's shared challenge
claim endpoint before dispatch. Releasing Pages before the matching mailer can
make valid contact submissions fail closed with `503`. The mailer must be
provisioned, deployed and privately verified in the order documented in
[contact-budget-rollout.md](contact-budget-rollout.md), under separate release
authorization. No real test email or provider mutation occurred in this pass.

Before requesting push authorization, finish the outgoing-change review,
verify current hosting prerequisites,
and present the exact release impact. Earlier statements about hosted settings,
remote CI blockers or live delivery below remain historical until freshly
verified; they are not newly certified by this update.

## Historical open pull-request review — November 14, 2026

**Subsequent decision:** the owner approved Semaphore instead of upgrading
GitHub Actions, and the quality Actions workflow is now disabled. The source
assessments below are retained as the original review; PRs 43–47 are no longer
the recommended route for the active CI service. See the approved migration
result below. No PR has been closed or merged by this migration.

**No-go for merging the seven requests as a batch.** Two target superseded
application code. Four automation updates are conditionally acceptable from
source review; the fifth also needs a version-comment correction. None has been
merged, remotely approved, closed, pushed or deployed by this review.

The review used full PR patches and exact head revisions, current local
`15a0000d721db284889919baf35ade8031f9aa88`, an independent code-review pass,
official upstream action metadata/releases/licenses, and GitHub check annotations.
PR content was treated as review evidence, not instructions. The valid prior
Node-26 application checks were reused; no redundant full test run was started.

### Decisions and evidence

| PR | Assessment | Recommendation |
| --- | --- | --- |
| [41: chat edge-case tests](https://github.com/Nash0984/apsllccode/pull/41) | **Do not merge unchanged.** Conflicts with GitHub main; targets old root `/api/chat`, not the current AI endpoint. Its supposedly test-only scope also removes `_redirects` and adds `_routes.json`. | Treat as superseded; preserve current redirect rules and current AI boundary tests. Close only with owner approval. |
| [42: ResearchPage refactor](https://github.com/Nash0984/apsllccode/pull/42) | **Do not merge unchanged.** Conflicts with GitHub main; current routing redirects `/research` and does not render this component. Also changes an unrelated chat “success” test to expect failure. | Do not revive a retired page as a side effect of a refactor. Rework only if that page is intentionally restored; otherwise close as superseded with approval. |
| [43: upload-artifact 7.0.2](https://github.com/Nash0984/apsllccode/pull/43) | **Conditionally acceptable.** Proposed commit matches the official tag; license is MIT. Existing artifact name/path/retention and permissions are retained. | Verify the license-report upload in hosted CI before adoption. |
| [44: setup-node 7.1.0](https://github.com/Nash0984/apsllccode/pull/44) | **Conditionally acceptable.** Official tag/SHA and MIT license verified. `.nvmrc` and pnpm caching remain intact. The new token-fallback behavior does not introduce registry authentication into this workflow. | Verify hosted Node-26 selection, frozen installation and cache behavior. |
| [45: pnpm/action-setup 6.1.1](https://github.com/Nash0984/apsllccode/pull/45) | **Conditionally acceptable.** Annotated official tag resolves to the proposed commit; MIT license verified. pnpm remains 10.26.1. The new action's own caching defaults to false, so it does not duplicate setup-node caching here. | Verify installation and cleanup on the hosted runner. |
| [46: trivy-action 0.36.0](https://github.com/Nash0984/apsllccode/pull/46) | **Small correction required, then conditional acceptance.** Official annotated tag/SHA and Apache-2.0 license verified; existing scanner settings remain. Its inline comment still says 0.35.0. | Correct the comment to 0.36.0 and verify actual vulnerability/secret/configuration scanning. |
| [47: checkout 7.0.1](https://github.com/Nash0984/apsllccode/pull/47) | **Conditionally acceptable.** Official tag/SHA and MIT license verified. All three jobs retain `persist-credentials: false` and existing permissions. | Verify checkout on the hosted runner. |

GitHub reports 41–42 as `CONFLICTING`; 43–47 are `MERGEABLE` but `UNSTABLE`.
These are GitHub's findings against its current main, not proof that changes
have been integrated with the unpublished local main. Any accepted updates must
preserve the local runtime guard and other newer workflow changes.

PR 41's test expects exception details in an error response. The former
chat-detailed.ts Pages Function (removed December 31, 2026) deliberately
returns a fixed `502` error instead; missing AI configuration returns `503`.
Do not transplant stale expectations that would require weakening that boundary.
This is a defect in the proposed test contract, not a claim that the PR itself
changes production code to leak errors.

Cloudflare's [Functions routing documentation](https://developers.cloudflare.com/pages/functions/routing/)
defines `_routes.json` as an invocation selector; its
[redirect documentation](https://developers.cloudflare.com/pages/configuration/redirects/)
defines `_redirects` separately. They are not interchangeable. Current
`artifacts/applied-policy-systems/public/_redirects` includes legacy 301s and
an explicit SPA fallback. Do not discard these on the assumption that a
Functions invocation file preserves their behavior.

### Why the automation checks are red

Direct check-run annotations for each of PRs 43–47 say the job **was not
started** because recent account payments failed or the spending limit needs
to be increased. This is a GitHub account restriction, not evidence that the
proposed changes failed application tests. The earlier job-log endpoint's 404
did not prevent reading these annotations through the check-runs API.

The account owner must resolve that restriction before hosted checks can
establish readiness. No billing setting was changed, paid run initiated or
workflow dispatched. The actions' own Node-24 bootstrap metadata is distinct
from the repository's Node-26 application runtime.

### Shipping gate for these PRs

- **Pass, bounded to the proposed diffs:** no new real credential or personal
  data; official action repositories/tag identities and permissive licenses
  checked; no new user-owned resources, database or production data migration.
- **Blocked:** obsolete/conflicting application proposals, the stale Trivy
  comment, and unexecuted hosted verification. Source review is not a full audit
  of every upstream action's bundled dependencies.
- **Held:** merging, closing PRs, publishing reviews and deployment-linked
  synchronization require the appropriate owner authorization. Existing contact
  release prerequisites are unchanged.

Official release records:
[uploader](https://github.com/actions/upload-artifact/releases/tag/v7.0.2),
[Node setup](https://github.com/actions/setup-node/releases/tag/v7.1.0),
[pnpm setup](https://github.com/pnpm/action-setup/releases/tag/v6.1.1),
[Trivy](https://github.com/aquasecurity/trivy-action/releases/tag/v0.36.0),
[checkout](https://github.com/actions/checkout/releases/tag/v7.0.1).
Exact reviewed PR heads, in number order:
`467d77e88cc954ebce13a248e4812a9a2fbfdd77`,
`0783bf63799560dab185b01a33e7a244dd2a9dee`,
`a3f383b122565c4c52a99aa466f4bb892f456b00`,
`85f0a7436f379ffee91262a66bc0d9aabf418a30`,
`dafaa1f5b1ab1a0d7eba9ab1872b081fbc8d06dd`,
`63d88e9ee0c86c655b1a2d21921f3a6b3b07a8c6`,
`0736ae0292051305e35a66eaa04b7ac546a6b749`.

### Approved Semaphore migration — November 14, 2026

The owner approved replacing GitHub Actions with Semaphore and then explicitly
authorized disabling Actions even before the replacement passed. The repository
`Engineering quality` workflow (`416865712`) is now `disabled_manually`;
configuration and historical runs are preserved. Dynamic Copilot and Dependabot
workflows were not disabled.

Completed service changes:

- Created the private Semaphore project `apsllccode`
  (`ceb0089b-6c3a-445a-802c-0c24af7a3333`) through the existing API connection,
  using its GitHub App integration. Enabled branch, PR and forked-PR triggers,
  with no application secrets or fork secret allow-list.
- Enabled native block-level status reporting and a two-week job-artifact
  retention rule. Semaphore accepted the pipeline YAML through its validator.
- Changed only preview branch filtering on Cloudflare projects `apsllccode` and
  `grahamoneill`: allow all other branches, exclude `ci/semaphore-quality`.
  Both retain production branch `main` and production deployments enabled.
- Committed the pipeline, isolated CI tool bootstraps and current quality
  documentation locally, and pushed only `ci/semaphore-quality`. This branch
  includes the current unpublished local application work so the hosted checks
  assess the actual current code. Production `main` was not pushed or merged
  during this initial test-branch phase; the later CI-only merge is below.

**Verified result: all three blocks passed**, with native GitHub success statuses
on tested commit `2b820a012d7b62ef4df9b61ece17c798011a447d`:

| Block | Actual result |
| --- | --- |
| Typecheck, tests and builds | Passed the full workspace command, including browser/PDF tests and application builds. No tests were disabled. |
| Dependency audit and license inventory | No known vulnerabilities; 621 inventoried packages, eight explicitly reviewed, zero requiring additional license review. |
| Vulnerabilities, secrets and configuration | Zero high/critical findings; raw secret matches were not uploaded. |

[Successful Semaphore workflow](https://jawn.semaphoreci.com/workflows/2f48bbd9-e2ec-43cc-a331-8c9f72d8dd18?pipeline_id=b27c04a0-cfc4-4ade-9eab-75da9c215633)
and [tested GitHub commit](https://github.com/Nash0984/apsllccode/commit/2b820a012d7b62ef4df9b61ece17c798011a447d).
The hosted bootstrap used Node `26.13.1` and pnpm `10.26.1`.
Native license artifact upload was also verified through the artifact API.

The first workflow proved webhook delivery and status reporting but could not
start jobs on legacy E1 machines. The current
[machine documentation](https://docs.semaphore.io/reference/machine-types)
recommends F1/R1; the pipeline uses `f1-standard-2` with Ubuntu 24.04. The next
run exposed missing `pdftotext`, not a reason to weaken PDF tests. The final
successful run explicitly installed the existing external PDF/archive test
tools on the ephemeral runner; they are not bundled into either website.

### Authorized CI-only main integration

The owner subsequently authorized merging the CI files. A separate branch was
constructed directly from GitHub main, rather than merging the development
branch containing unpublished website work. The comparison was restricted to
exactly six added files:

- `.semaphore/semaphore.yml`
- `scripts/ci/setup-node.sh`
- `scripts/ci/run.sh`
- `scripts/ci/scan.sh`
- `scripts/check-node-runtime.mjs`
- docs/semaphore-ci.md (removed November 23, 2026)

The bootstrap invokes the Node validator directly, so no package-manifest
change or unpublished npm script is required. The isolated candidate
`e3cbdb14004cf63dc7c767f59fa19c6cb5761e5b` passed all six native Semaphore
push/PR statuses before [the CI-only pull request](https://github.com/Nash0984/apsllccode/pull/48)
was merged as `eb92addbfad0f8f088af2def8f746ac3e6483e8d`.
No application, package, lockfile or website-content change was included.

The optional Copilot Actions review could not start because of the same GitHub
account restriction; its annotation does not report a code-review defect.
It remains separate from the successful replacement engineering checks.

Cloudflare recorded the merge for both Pages projects with `is_skipped: true`,
all build/deploy stages idle, and their canonical production deployments still
pointing to the previous commits. These are skipped records, not publications.
The Cloudflare-specific `[CF-Pages-Skip]` marker was retained; Semaphore received
the main push and started its own workflow normally.

The first main workflow is
[available here](https://jawn.semaphoreci.com/workflows/b173c98f-39d3-4316-a2c7-06fa9e8bbd5b?pipeline_id=f305a2f6-52a5-40f6-9488-e28991519195).
Dependencies and scanning passed, but workspace quality correctly failed on a
mobile-menu assertion. The test read `aria-expanded` after the new route heading
rendered but before React's route effect closed the menu and transferred focus.
This was not ignored or resolved by rerunning an unchanged failing test.

[The corrective test-only pull request](https://github.com/Nash0984/apsllccode/pull/49)
retained every assertion and added a bounded wait for the actual menu/focus
outcome, not a sleep or whole-test retry. It also removed the hardcoded Replit
Chromium path. Tests use Playwright's managed browser or standard explicit
browser environment overrides. No Replit package, SDK, runtime API, application
code, package manifest or lockfile was introduced or changed.

All eight focused browser tests passed locally, and all six native Semaphore
push/PR statuses passed for candidate
`6b312c1e97e36d40436f63648276291a55f44a3a` before it was merged as
`64913f35047bede1c26b4a4409d8a24d564df33e`. Its automatic main run is
[available here](https://jawn.semaphoreci.com/workflows/5cb2f229-f8c3-49e9-8681-45f36c730131?pipeline_id=d3e15dc2-f77c-42e6-aad9-761cdf0807f9).
All three main-branch native statuses passed: workspace quality,
dependency/license checks, and vulnerability/secret/configuration scanning.
Cloudflare also marked this corrective merge `is_skipped: true` for both sites;
both canonical live deployments remained unchanged.

After that successful main run, the existing weekly task was enabled for
Mondays at 09:23 UTC. A fresh provider read confirmed `scheduled: true`,
`status: ACTIVE`, branch `main` and pipeline `.semaphore/semaphore.yml`.
This establishes the schedule configuration, not a claim that a future
scheduled run has already executed. GitHub's protection
and ruleset APIs return a plan restriction
for this private repository, despite administrator access. No merge enforcement,
billing change, repository-visibility change or production release is claimed.

Service rollback, if directed: re-enable Actions workflow `416865712`; restore
the two Pages projects' preview setting to `all` and remove the added branch
exclusion; disable Semaphore triggers. Do not delete unrelated projects, history
or artifacts.

### CI replacement access check — before approval, November 14, 2026

The five action-update proposals above would update GitHub Actions, not replace
it. If replacing the blocked hosted CI service is approved, **Semaphore is the
recommended candidate**, using the existing connection rather than adding
another provider.

- GitHub's repository API confirms this access route has `admin`, `maintain`,
  `push`, `pull` and `triage` permission on `Nash0984/apsllccode`. The separately
  authorized GitHub integration was also attached to this environment.
- Semaphore's connected API now answers project listing with HTTP 200. The
  complete single-page response lists `income-verification-screens`,
  `qc_platform` and `jawnarch`, but no `apsllccode` project. This supersedes the
  earlier observation that Semaphore project reads were disabled; it does not
  prove project-creation permission or available execution credits.
- Official [connection](https://docs.semaphore.io/using-semaphore/connect-github)
  and [project](https://docs.semaphore.io/using-semaphore/projects) documentation
  confirms GitHub repository integration, pull-request/push triggers and reported
  status checks. The Semaphore GitHub App must have access to this repository;
  any missing installation grant remains to be verified during setup.
- A replacement must preserve Node 26, the existing tests/lint/builds,
  dependency audit, license inventory and security scanning. Verify its results
  on the exact reviewed commit before changing required checks or retiring the
  old workflow. Merely posting a successful status would not establish this.
- No Semaphore project, pipeline, paid capacity, GitHub branch rule or release
  configuration was changed. Provider migration remains a separate approval
  from the previous proposal to update five GitHub Actions.

## Bottom line — historical inspection below

**The merged local workspace is healthy; publishing remains no-go until the
external blockers below are resolved.** All seven recently reported merge commits
are in local `main`, which was seven commits ahead of GitHub at inspection.
No merge conflict, interrupted Git operation or missing/corrupt Git object was
found. No work was discarded, no history was rewritten, and no remote push or
deployment was performed.

The reconciliation changes are saved as a separate local commit. After that
commit, local `main` is eight commits ahead of the inspected remote, with a clean
working tree. A clean tree does not mean the remote has received the changes.

Inspection: November 13, 2026, using the current local source, authenticated
GitHub API/CLI, Cloudflare MCP read operations, and current official guidance.
This record is a dated snapshot, not a continuously refreshed status page.

## Verified merged work

The local history contains the recently reported credential/evidence corrections,
branded share previews, contact-abuse controls, verified résumé figures,
owner-confirmed BDT counts and separated Philadelphia provider/citywide totals.
The exact merged revisions inspected were:

`f1b2a4c`, `6629a3a`, `4869534`, `8659482`, `90b4641`, `236160d`, `31686c2`.

An implemented task is not automatically merged. This reconciliation did not
silently merge pending distributed contact-budget, delivery-alert, runtime or
claim-validation work. The separate source-evidence investigation remains
separate; passing site checks does not certify every external repository.

## Local checks

| Check | Result |
| --- | --- |
| `git fsck --full` | Passed; harmless unreferenced checkpoint objects preserved |
| `git diff --check`, unresolved index entries | No whitespace errors or conflict entries |
| `pnpm run ci` | Passed full type checks, lint, tests and application builds |
| Tests | 289 passed: LLC 190, mailer 11, static portfolio 15, interactive portfolio 33, API 1, scripts 39 |
| `pnpm run check:dependencies` | No known vulnerabilities |
| `pnpm run check:licenses` | 620 packages; eight exact-version owner reviews recognized; no new review flags |
| `pnpm run check:agent-memory` | Structural check passed; not a factual-certification claim |
| Replit dependency/static-code/privacy-dataflow scans | Completed with zero findings |
| Managed previews | LLC `/`, portfolio `/personal-portfolio/`, Pages `/api/health` returned HTTP 200 |
| Frozen dependency install | Passed without lockfile changes |
| Documentation | Relative links resolved; documentation-sync regression tests passed |

The test suite includes browser regressions at phone/desktop widths, synthetic
demos, fake-provider contact checks and API boundary tests. No real contact
email or paid AI request was sent. No new model integration was provisioned.
Application credentials were not read or printed.

Visual checks confirmed both home pages rendered. A portfolio console 404 was
traced to the optional Replit development-banner plugin, which injects a
hardcoded root script URL into a path-mounted preview. That optional banner is
now omitted for non-root preview paths; the rest of the development tooling and
all production behavior are preserved.

Local check output is retained in the ignored
`generated-artifacts/quality/reconciliation-ci.log`; source-based commands and
the summary above remain available if that generated output is removed later.

## External evidence and remaining blockers

### GitHub

- Remote `main` was `dd3945552803a75fe40cf892d6b7420f00cb04c2`; local `main`
  included seven newer merge commits.
- The quality workflow exists and remote jobs were created. Their annotations
  report that jobs could not start because recent account payments failed or a
  spending limit needs attention. No test steps ran in the inspected jobs.
- Evidence: [quality run](https://github.com/Nash0984/apsllccode/actions/runs/43363637545)
  and its check annotations. This account restriction cannot be fixed by
  changing application code or weakening the checks.
- Reading branch protection returned a GitHub plan restriction. Mandatory
  checks/reviewer enforcement is therefore not established; repository
  visibility was not changed.
- A passing new remote run is still needed after the account restriction is
  resolved and the owner approves pushing the reviewed revision.

### Cloudflare

- Pages reports a successful canonical LLC deployment at `dd39455`:
  [verified deployment](https://c0fae1c6.apsllccode.pages.dev).
  It also reports a successful, older static portfolio deployment.
- This supersedes earlier documentation saying no website deployment exists.
  Hosting success does not establish operational approval or verified email.
- Both Pages projects report Node 26 for preview/production builds. The root
  manifest and CI support Node 24 only. Align the remote configuration rather
  than widening the engine range without testing.
- The existing watch paths do not explicitly cover every current shared build
  input, including `pnpm-workspace.yaml` and `lib/website-claims/**`. Review
  those triggers as part of the approved configuration change.
- Automatic production deployment is enabled. A push to watched paths on
  `main` can publish changes; no push was made during this reconciliation.
- At the time of this check, the Cloudflare portfolio project targeted the original static build, not the
  interactive artifact. A change of hosting target needs its own decision.
- Live contact delivery, deployed mailer controls and paid AI behavior were
  not exercised. Local mocks and build success do not verify them.

## Repository organization

The root README now identifies canonical sources, compatibility paths, shared
libraries, checks and release boundaries. Getting-started and deployment
instructions use the current pnpm workspace instead of obsolete npm workspaces,
ports or Node 22 requirements. Earlier engineering findings are preserved as a
dated historical record with a current-status section.

The survey measured about 3.7 MB of Git metadata, 616 tracked files and no
duplicated packed objects. It found no reason to repack or rewrite history.
About 1.2 GB of ignored research copies and reports were preserved because they
support the ongoing evidence review. Dependency/tool stores were left intact.
The tracked historical migration snapshot was retained and excluded from Replit
publishing so duplicate old source is not shipped accidentally.

## Integration and review boundaries

The current integration guidance distinguishes connected MCP tools from
application APIs. Cloudflare was used read-only for official documentation and
deployment configuration; GitHub was used for remote history and check evidence.
No unrelated connectors, extra AI providers, credentials or databases were
introduced. Gemini remains the existing direct server-side provider.

Replit-managed AI access is an optional credential/billing change, not an
automatic improvement to the demos and not automatically forwarded to
Cloudflare. Provider changes require approval and matching privacy disclosures.

This was a direct reconciliation, not a new independent architect certification.
Security scans found no issues, but they do not certify compliance. Source
review, tests and external-service verification have distinct scopes.

## Shipping gate

| Area | Assessment |
| --- | --- |
| Secrets | Pass for this change/current-tree scans; no credential added or read |
| Authorization | No new accounts, ownership resources or permissions; existing public API boundary tests passed |
| Sensitive data | No real submissions used; privacy-dataflow scanner reported no findings; not a compliance certification |
| Dependencies/licenses | Pass for the current locked graph and exact owner-approved versions |
| Core local flows | Pass for the tested routes, synthetic demos, filters, navigation and downloads; live paid/delivery services not exercised |
| Production database | Not applicable: no application database is used or migrated |
| Revertibility | Additive documentation/preview configuration change; original evidence and saved history preserved |
| Deployment/remote enforcement | No-go: remote CI account blocker, runtime mismatch and unverified live service controls remain |

## Semaphore PR failure-status verification — November 17, 2026

A controlled test used the `ci/semaphore-status-verification` branch and
[PR 50](https://github.com/Nash0984/apsllccode/pull/50). The `ci/*` branch
filter and `[CF-Pages-Skip]` commit prefix kept this test out of production
deployments. A temporary command at the start of the real **Typecheck, tests
and builds** block printed `Controlled status-verification failure` and exited
with code 42. That command was removed in the next commit; the production
pipeline definition has no test-only failure step.

The [failing PR commit](https://github.com/Nash0984/apsllccode/commit/9595386b1c4e23e02fc07bcef26fb25e9e615cc4)
received the GitHub commit status
`ci/semaphoreci/pr: Typecheck, tests and builds` with state `failure`.
Its target is the exact [Semaphore PR workflow and pipeline](https://jawn.semaphoreci.com/workflows/3c2a4173-b7ba-4d8a-83a5-8159f199736a?pipeline_id=e81f69b5-492e-46f5-82ab-174cb5180201).
Semaphore reports that block as failed from a real job; the independent
dependency/license and security blocks passed. The status is a Semaphore
commit status, not a GitHub Actions check.

The follow-up removed the intentional failure. On
[the follow-up PR commit](https://github.com/Nash0984/apsllccode/commit/169b2c5ac86a02ecc968fb502254176e959988e2),
GitHub showed all three `ci/semaphoreci/pr` contexts as `success`, linked to
the [passing Semaphore PR workflow and pipeline](https://jawn.semaphoreci.com/workflows/ccdc742b-28dc-4682-8484-64c85ae7e2c7?pipeline_id=679680e9-d176-48df-9bb2-b858b07fb71b).
The original failed status remains attached to its original commit, while the
PR head and its current status rollup are green after the follow-up. The
[PR status page](https://github.com/Nash0984/apsllccode/pull/50) shows the
current result and provides the Semaphore run links.

# Coverage, checks, decisions and handover

## Latest status — 13 November 2026

The owner's final direction is to reuse the findings already retained, stop looking for earlier findings, and wrap up. Source research has stopped. The [handoff](handoff/README.md) finalizes the retained record, not an exhaustive-review certificate. Current strict full-file assessments total 36: 35 in `Nash0984/jawnarch` and one in `Nash0984/JAWNmono1`. Both old Alabama source references now have current counterparts that were fully read, without assuming historical rename lineage. Eight jurisdiction/parameter files and five staff-API/library files are newly recorded in the [jurisdiction session](assessments/jurisdiction-loader-review.json) and [staff-parameter session](assessments/staff-parameter-routes-review.json). The 4813-line staff page itself has only been located, not content-assessed. Current per-file ledgers retain source hashes and links to every matching prior/current assessment, with no duplicate file counting. Historical snapshot methods and dated events below remain history, not a direction to pin new review.

## Review method and source boundary

The plan uses a proportionately tailored [European Commission PM² artefact structure](https://pm2.europa.eu/pm2-artefacts_en): scope, work packages, evidence, risks, decisions and acceptance checks. This is methodology alignment, not certification or independent assurance. BLUF and the word limit are the user's requirements.

Six pinned software repositories were reused. Their retained commits matched GitHub origin HEAD in the earlier mapping review, not a newly reproduced live check. The owner's earlier enumeration returned seven repositories; `apsllccode` is the site source and is retained as context, not a portfolio example. This does not establish all organization/collaborator scopes.

All nine JAWN artifacts and the full tracked-file/directory manifests are indexed. The source-file field `content_scanned` comes from the original inventory tool; it is not a statement that every body was manually understood or behaviorally verified. The earlier catalogue has 388 entries in 41 declared groups, with 328 partial-runtime, 27 declared-only, two historical-only and 31 unassessed labels. These labels remain repository declarations.

The workspace artifact registry lists four artifacts: Applied Policy Systems, Graham O’Neill’s portfolio, API Server and Canvas. Their exact IDs and directories are in `workspace-artifacts.json`. This is not an account-wide inventory. At the initial check the user reported no account-admin API key; on 13 November a key became available through Secrets, but the Admin API rejected authentication with HTTP 401. Following the user's correction, a distinct native Agent discovery skill was found; its documented callback was unavailable in this runtime. Neither route obtained an account inventory. The Admin API is not the only supported discovery route and does not cover personal-workspace projects; the native skill describes personal/team scope separately.

## Drive review and preservation

The retained Drive inventory covered 26,593 metadata items and 631 archive records, including 17 recent uploads. The 161 name-based leads were navigation only, never an inclusion/exclusion decision.

The user confirmed that the archive content review had already been performed and confirmed authorship. That prior review remains accepted as provenance; no new blanket archive-body review was performed. After the user's direction to check saved history, recovery checks covered the Replit review package and preserved notes, the source-index/task records, Git branches and reachable history, the repository reflog and unreachable commits, and targeted Google Drive searches for “archive review,” “archive findings,” and “archive content review.” No archive-by-archive findings file was located. The `.local/tasks/software-work-drive-source-index.md` file is ignored by Git and contains metadata only, not findings. The two exact-phrase Drive matches were an unrelated JAWN documentation-retention manifest and an architecture review stating that large archives were not downloaded. These searches do not prove the findings never existed; they establish that they are unrecovered in the checked sources.

All 631 archive records in `drive-archive-register.json` now carry machine-readable statuses: the prior content review is user-confirmed, its per-archive findings are unrecovered, and no new body review or archive-specific content disposition is claimed. Their Drive IDs, timestamps, media types, sizes and hashed names remain available. Drive links were removed from this repository on November 24, 2026 at the owner's direction. The exact remaining question is the archive-specific outcome for each record; no archive is classified from its filename or treated as irrelevant.

Before the correction, a redundant range-only central-directory survey was started. It did not review document bodies. It is a process deviation, not portfolio evidence. Three recent repository snapshots were also previously compared by tracked paths and size/CRC metadata; that is not cryptographic identity and is not used to establish all archive contents.

The sanitized register retains every archive's Drive ID, source URL, dates, media type, size and filename digest. The original filename register remains at `.local/tasks/software-work-drive-source-index.md`; names are unnecessary in the shared research package. No archive bodies or regulated personal data were copied here.

## Verification log

| Check | Result | Scope and limits |
| --- | --- | --- |
| GitHub revision check | Six retained commits matched current origin HEAD | Establishes recency of snapshots, not deployment/readiness; source history not exhaustively reviewed. |
| Prior cross-enrollment calculator run | Five tests recorded as passed | Earlier bounded run on the same JAWN revision. Exact original invocation/output was not retained in this package; not rerun or represented as independently reproduced. |
| `node --test tests/calculation.test.js` | **26 passed, 0 failed** | Executed from `generated-artifacts/repository-review/income-verification-screens-full`. Pure calculation/rule-fixture tests; no browser, live database, IRS, legal-accuracy or full-platform validation. |
| Embedded QC content comparison | **148/148 paths and SHA-256 file hashes matched** | Read `og2/jawn-qc-sidecar.tar.gz` without extraction/execution; removed its single `jawn-qc-sidecar/` prefix and compared every regular file with the 148 tracked `ogqc1` files. No changed or extra files. |
| Catalogue reconciliation | 388 entries; two missing paths; 126 filename-paired implementation leads | No byte-identical or import-normalized pair in the older integrated/standalone heuristic. This is not a semantic equivalence result. |
| Current source/document review | Consequential examples traced in source index | Source-only evidence unless expressly labelled otherwise. |
| Package checks | See `package-checks.json` | Word count, plan identity, local links, source path/line validity, coverage counts and retained-file checksums. |
| Pinned file identity reconciliation | **11,549/11,549 tracked paths and SHA-256 hashes matched** | All six clone revisions and tracked-path sets matched the register; 11,105 exact-content groups. Identity only, not semantic assessment. See `identity-verification.json`. |
| SQLite schema-only inspection | **11 databases; 27 database/support files accounted for** | Read-only table/column metadata only. No stored rows queried; WAL/SHM bodies uninspected. See `sqlite-schema-observations.json` and `workspace-state-files.json`. |

No application workflows were changed, no source environments rebuilt, no browser test pass launched, and no production data, filing, DNS or publication operations performed.

## Consequential comparison findings

1. **JAWN channel boundaries:** IEE, Portal and Mobile form one product. Their separate artifacts do not create three products. Standalone VITA/QC candidates have separate boundaries and incomplete contracts; demonstrate their work without inventing product readiness.
2. **Integrated versus standalone QC:** prior fairness-analysis inspection found query/scoping/fallback and local-adapter differences. The 126 name-paired files cannot be generalized into behavioral equality or a ranking of completeness.
3. **QC platform versus JAWN QC versus sidecar:** preserve each implementation. QC platform's learned-rule evaluation/worklist is evidenced separately; JAWN QC ingestion/CAP/model governance is retained in prior notes; the sidecar explicitly omits integrations. Do not merge their features into a fictional single deployed application.
4. **Old README versus newer readiness record:** the early QC assessment remains preserved, but its blanket parameter warning is qualified by the 10 November readiness document. Sixteen figure checks are documented; period applicability, agency-managed scanner approval and real-data use remain unresolved.
5. **Prediction availability versus ACI defaults:** the predictive-profile service reports partial/unavailable branches; the hand-weighted ACI numerically defaults failed queries. “All prediction fails safely to unknown” would be false.
6. **Tax workflow versus transport:** preparation, signature and independent review are real source implementations. The raw-XML HTTPS transport is not a completed IRS A2A implementation, and test names are not IRS certification.
7. **Policy publication paths:** related ontology/tax/policy-reference publication implementations exist, but they are not proven replacements for the two missing catalogue paths or proof of complete replay/rollback.
8. **Older specification work:** the SMT2 format is a community draft, not a universally complete eligibility engine or adopted external standard.

## Combined decisions, changes, risks and issues

| Type | Record | Disposition / owner |
| --- | --- | --- |
| Decision | Author confirms authorship; functional correctness and demonstrated capability matter, not production status | Applied throughout; do not re-ask. |
| Decision | Preserve overlapping versions and all meaningful scope | All six repositories and all nine artifacts remain represented. |
| Decision | Show exact sources before new website claims | Source links and draft recommendations delivered; user owns acceptance. |
| Decision | Reuse prior Drive review | No new bulk archive-body review; user confirmation distinguished from recovered evidence. |
| Change | Task #26 merged during research | No competing website edits. Editorial recommendations remain review inputs. |
| Correction | QC numerical-parameter statement updated | Earlier record preserved, current narrower conclusion documented. |
| Issue | Redundant central-directory survey began before archive-review correction | Stopped; no document-body findings attributed to it. |
| Risk | Generated summaries can overstate claims or have aggregate-input line references | Retained as provisional notes; current source index supplies direct citations for consequential recommendations. |
| Issue | Two stale catalogue evidence paths | Related code identified, acceptance criteria unresolved. |
| Issue | Full live account-wide project access unavailable | Explicit coverage gap; additional sources can be provided later. |
| Issue | Prior archive-level detailed findings not recovered | No invented archive classifications; preserve provenance and confirmation. |
| Risk | Source existence mistaken for legal, accuracy, deployment or official approval | Claim boundaries stated per example; no blanket certifications. |
| Risk | Sensitive/third-party material in archives | No bodies imported; prior notes sanitized; bundled reference/dependency material not automatically attributed to author. |
| Risk | Ignored caches lost on restart/fork | Durable metadata and findings retained here; large clones can be recovered by pinned Git commits. No claim that this package backs up full source archives. |

## Retention and resume instructions

The package retains the complete amended plan, previous assessment, all prior analysis summaries, external-research findings, the full declared capability catalogue, comparison leads, per-file hashes, directory ledger and source register. It does not copy full private repositories, taxpayer documents, archive contents or old design assets into Git.

Existing websites and their designs remain in their separate workspace artifacts; this review did not replace or edit them. Historical source/design files remain at their pinned repository origins and retained ignored clones. Their presence is not a new screenshot capture or backup guarantee.

Use this package before further research. Do not repeat owner enumeration, the unchanged six snapshots, catalogue indexing, the prior archive review or unchanged tests. To extend it, start with explicitly missing sources or a specific claim-level gap, record the source revision and inspection depth, then add an amendment rather than erase previous findings.

## 12 November 2026 amendment — archive findings recovery

Following the user's instruction, the prior archive findings are recorded as unrecovered rather than inferred. The search covered saved Replit records, Git history including reflog/unreachable commits, and targeted Drive phrase searches; see `drive-archive-register.json` for the 631 per-record statuses and recovery summary. The archive IDs and metadata are retained, but no detailed archive-level outcomes were found. Resume at the next repository/source coverage check; do not repeat the archive review without a specific direction.

The immediate editorial handover is the proposed wording table in `atlas.md`. User approval remains separate from research delivery. Production-readiness fixes, deployment and new public demos are separate work.

## 12 November 2026 amendment — Replit project-list access

The workspace artifact registry was checked and returned four artifacts, recorded in `workspace-artifacts.json`. The account-wide listing requires the Replit Admin API and an account-admin key. The user confirmed that the key is not available to them and does not want to provide one in this environment. Resume using only the four registered workspace artifacts; do not claim account-wide project coverage. Next, reconcile source files under the visible artifact directories with the per-file coverage ledger.

## 12 November 2026 amendment — GitHub access and content status

The user requested the GitHub SDK for repository and artifact enumeration. Authorized attachment reported success, but integration lookups remained `connect` and the exact connector returned no SDK connection. The user then authorized the CLI fallback; `gh` exists but `gh auth status --hostname github.com` reported no logged-in account. The user's subsequent direction was **“Record limitation and continue.”** This permits continuing with retained snapshots, not claiming a fresh account-wide listing. Exact routes, results and smallest missing sources are in `access-limitations.json`.

Every pinned-file occurrence now carries an explicit content-inspection status. The 24 prior evidence records are linked by exact path, revision and matching SHA-256, preserving their original limited scope. The other files remain pending reconciliation of prior findings and content assessment; the 32 retained summaries are not silently converted into whole-file reviews. `coverage-state.json` records current counts and explicitly marks the task incomplete.

At the user's direction, the 11 local SQLite databases were opened read-only for table/column metadata only. Their schemas identify seven alarm databases, one log/span trace database and three rate-limit databases. No stored record values were read. The 16 WAL/SHM support files remain body-uninspected within that approved schema-only scope. Their exact paths and discovered sizes are retained separately; live runtime-state bytes have no immutable snapshot hash.

Next resume point: targeted reconciliation of the already documented missing policy-publication catalogue source, followed by file-content review. Do not repeat archive recovery, connector attachment, verified source hashes or approved schema inspection.

## 12 November 2026 amendment — paused at missing catalogue source

The exact catalogue evidence directory `artifacts/jawn-iee/source/engine/policy/publication` is absent from `jawnarch` revision `a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89`. An exact `git cat-file -e <revision>:<path>` check returned exit 128 and “path does not exist”; the retained filesystem path is also absent. This affects `approved_test_and_replay_fixtures` and `controlled_policy_release_and_rollback`, both declared partial-runtime entries. Nearby publication code was not substituted. See `catalogue-source-gap.json`.

Work paused here under the mandatory rule. Resume only after the user supplies the correct source path/revision or directs retaining these declarations as unverified and continuing. All verified file identities, prior citations, schema observations and approved access limitations are preserved.

## 12 November 2026 amendment — design-intent disposition accepted

The user directed **“Keep design intent and continue.”** The two catalogue entries remain in the account as documented design/specification work: authority-approved expected outcomes and replay against released rules; approved digested releases, controlled activation, and historical determination reproducibility during rollback. These surviving requirements count as design work. They do not establish a complete rule-data schema, recovered implementation, executed tests or actual authority approval. The missing-source check and earlier pause remain preserved in `catalogue-source-gap.json`; the disposition resolves the pause, not the missing implementation evidence.

Resume file-content assessment with the retained QC sidecar's entrypoints and component wiring. No additional publication-source search is needed without a supplied correction.

## QC sidecar entrypoint review

Nine complete files were read directly in context: package/configuration, browser bootstrap/routes, API router/bootstrap, engine export surface, database binding and schema export boundary. C01–C09 record exact paths, revisions, ranges and hashes. The [component supplement](components/ogqc1.md) distinguishes the two engine-wired routes from mocked operational feeds, identifies success-shaped proof-enforcement errors, and records the separate frontend/API startup and check boundaries. These are source findings, not executed application results. Engine internals and remaining sidecar files are still pending.

## QC sidecar engine and adapter review

Sixteen further files were read completely, C10–C25: all five engine implementations, all four local service adapters, gateway/rules/context types, two configuration modules, logger and coupling guard. The sidecar therefore has 25 directly assessed complete files, plus the preserved bounded README evidence; the remaining source is not implicitly reviewed.

The source traces establish that feature extraction always returns null, case assertions and violation narratives always return empty lists, and benefit configuration is fixed. The API's present case-verification route cannot supply the optional prebuilt assertions needed to reach a meaningful solver run. The solver code still contains substantial real-Z3 integration, timeouts, circuit breaking, heuristic fallback, vocabulary filtering, persistence/audit hooks and optimization work. Unsupported-rule handling, heuristic `SAT`, proof-field validation and unit inconsistencies prevent blanket formal-verification or policy-accuracy claims. Full findings and immutable ranges are in the component supplement; no application or database operation was run.

### Current pause: unavailable seed command

The solver's missing-rule instruction names `npm run db:seed-z3` (C25, lines 61–84 and 224–229), but the complete package manifest has no `db:seed-z3` script (C01). Exact script-key lookup confirmed the absence; its database scripts are only `db:generate` and `db:push`. A targeted README lookup found no seed command or source. This is an inconsistent operational instruction, not proof that an external database cannot already contain rules. No parent-project source was substituted. Work paused here under the mandatory rule; `sidecar-seed-gap.json` records the exact resume point and requested direction.

### Scope amendment, 13 November 2026: ignore ogqc1

The user responded “Ignore ogqc1.” This closes that pause by excluding the repository from further review, not by recovering a seeder. All 148 file identities, 25 complete contextual assessments and the prior README evidence remain preserved. The other 122 files now have an explicit user-excluded inspection disposition. The content-identical archive in `og2` is likewise not used to circumvent this instruction; other `og2` files remain in scope. No source or finding was deleted, and no excluded file is reported as reviewed. `scope-exclusions.json` preserves the exact amendment separately from the original accepted plan.

### New access result, 13 November 2026: Admin API authentication rejected

Secret-existence inspection confirmed that `REPLIT_API_KEY` is available. The current public OpenAPI contract was fetched and inspected before issuing `GET https://api.replit.com/v1/projects?limit=100` with the runtime secret in the authorization header. The single request returned HTTP 401, error code `unauthenticated`, request ID `req_1492fe2b-6c61-46d7-8d4d-19b70e6a7328`. No project list or code was obtained. Zero retrieved projects must not be interpreted as an empty account.

No key value, raw error body, account-member details or project descriptions were logged or stored. No mutation or repeated Admin API request was attempted. The response does not establish why authentication failed. Work paused at this result before the separate native route was found. `replit-project-listing.json` retains the response status, safe diagnostic headers, endpoint scope and exact check time; the later user direction to continue is recorded below.

### User-directed native Agent route, 13 November 2026

The user directed “Use the replit agent API then it's a skill.” Skill search returned only the Admin API entry, but a targeted local filename search across the supplied skill directories located `.local/skills/past-work-on-replit/SKILL.md`. That skill and its companion routing skill were read completely. The native skill documents `findResources({ kinds: ["project"], sort: "lastUpdated", limit: 50 })`, with pagination and personal/team visibility semantics.

That exact read-only callback was attempted. Execution failed with `CodeExecution failed.findResources is not defined`, before authentication, listing or pagination. This is a missing runtime callback despite a present skill file, not evidence that the user's projects are absent or disconnected. A focused Replit integration lookup returned no callable row. No replacement credential, guessed API endpoint, write operation, tool import or repeated unavailable call was attempted.

The native callback gap remains documented, but the user subsequently directed continuing from the saved inventory. `agent-project-discovery.json` preserves the expected function, exact arguments, skill path and result. Continue the accessible-source review without claiming complete account-wide coverage, and do not retry either route absent a relevant change.

### Source-list clarification, 13 November 2026

The user requested exact GitHub repository/project names and a list of all other source inputs. `non-github-sources.json` and its CSV export distinguish four current workspace artifacts, the 631 Drive archive records, 32 preserved analysis notes, local design/planning/context records, schema-only state observations, user provenance and design/method/access references. Prior analysis of GitHub source is not counted as another independent codebase.

Drive archives are listed by exact file ID and source link rather than reproducing potentially personal filenames. Metadata is not described as a body review. The Miro board and earlier Drive supporting copy are identified as references in the local design record, not freshly inspected implementation sources. The two earlier Drive recovery-search matches remain described only in the saved recovery log; exact titles/IDs are not retained there and no application claim relies on them. Failed Replit discovery calls provided no additional project source.

This answers the current source-list request; it does not treat the request as approval to skip the paused project-discovery gap or resume new code assessment.

The user then directed the review to use this inventory and continue until the task is complete. Work continues with the Replit project-listing gap explicitly unverified and without an account-wide coverage claim; `ogqc1` remains excluded.

### Correction and exact-source restoration, 13 November 2026: `Nash0984/jawnarch`

An earlier focused metadata check attempted `generated-artifacts/repository-review/jawnarch/evidence/manifest.json` and returned `FileNotFoundError`. This was an incorrect expected path: the package generator resolves the preserved manifest from `generated-artifacts/repository-review/evidence/manifest.json`, not from inside the clone. The failed probe did not establish that the required manifest was missing.

The user identified `Nash0984/jawnarch` as the source. The previous local folder existed, but its Git origin did not match the named repository; it was left untouched. Using the exact saved pin `a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89`, a separate ignored clone was fetched from the GitHub source. Its Git HEAD matched the pin; all 5,343 tracked paths matched the preserved inventory and all 5,343 per-file SHA-256 hashes matched (296,702,972 bytes checked). The 646 directory paths also matched the saved ledger. All tracked files were regular non-symlinks. No application code was executed. This re-establishes content availability and file identity, not semantic review. The supplemental details and correction history are in `source-snapshot-gap.json`.

The user subsequently identified the separate Replit project as `jawnarch`. Its source is not available to this session: native project discovery is unavailable, and the Admin API request failed. The user directed use of `Nash0984/jawnarch` on GitHub as the source. Continue reviewing that verified pin, while keeping the Replit project's contents distinct and unverified; do not infer a byte-for-byte match. Account-wide inventory remains incomplete and `Nash0984/ogqc1` remains excluded.

### Superseding direction, 13 November 2026: current branches, not pins

The user explicitly directed that nothing pinned in GitHub guide the review. The historical restoration above is not the continuing review boundary. Current `Nash0984/jawnarch` default branch `main` was queried, fetched, and opened as a branch-tracking worktree with hooks disabled. All 5,343 current file SHA-256 values match the earlier inventory, allowing only identity-supported reuse. No application code was run. Subsequent source work must refresh current branches, record observed identities only for traceability, and assess added/changed files instead of restricting discovery to old commits.

Three more files were read completely in implementation context: the IEE static source registry, formal eligibility normalizer, and shared Rules-as-Code contract. Current full contextual assessments total 17 files, not the entire repository.

All 1,552 records in sixteen retained JSON exports were parsed with per-record identities and explicit incomplete-semantic statuses. All 94,070 data rows across 23 sheets in three workbooks were decoded without formulas, macros or external links being executed. Segment reconstruction recovered 389 complete JSON payloads and 10,599 third-party YAML source texts; every recovered YAML text matches its advertised source SHA-256. These facts do not establish legal correctness, active publication, runtime behavior or authorship of the third-party corpus.

The workbook's sole format issue names `research/sources/jawn-novelty/cslaw-smt-oracles.pdf`. Its exact current path is present and tracked: 92,090 UTF-8 bytes, not PDF bytes. The original bytes are not missing; no replacement PDF was sought and the file was not renamed. Its full semantic content assessment remains pending.

The approved original-PolicyEngine limitation remains intact. Current ledgers and branch-following links are separate overlays on preserved historical records; the legacy generator has not been used to reassert a frozen universe. See `current-review-change-record.md` and `coverage-state.json` for the precise unfinished scope.

The other four known in-scope repositories were then queried and fetched from their current default branches: `Nash0984/qc_platform`, `Nash0984/JAWNmono1`, `Nash0984/income-verification-screens`, and `Nash0984/og2`. All currently advertise `main`. Across the five repositories, 11,401 tracked file occurrences have current identities and statuses; matching historical content does not upgrade bounded inspection to full assessment. `Nash0984/ogqc1` was not queried. The identical archive in `Nash0984/og2` is excluded by sparse checkout and was not reopened; unchanged Git tree identity preserves its earlier linkage. This remains a known-repository inventory, not an account-wide project list.

### Further contextual reads and next mandatory pause

Four additional complete files were directly assessed, bringing current full contextual assessments to 21: program-reference normalization, the two generated formal-rule indexes, and Alabama's five literal records. The 4,332-line monolithic source has a separately preserved full-input model analysis, still awaiting reviewing-agent validation and not counted complete. All eight manually entered full/pending assessment records survived export regeneration unchanged; no later file hash was substituted for the identity actually reviewed.

Current `main` was refreshed again before checking the Alabama source's older comment references. Its line 21 names `server/db/seeds/seedMnWiOrWvKyMoLaScAlArZ3Axioms.ts`. The exact application-root and repository-root paths are both absent from the current checkout and Git index. No relocation, rename or equivalence has been established. Work stopped at this first missing reference: the line-22 reference and all further source steps remain untouched. `alabama-source-reference-gap.json` records the checks, preserved findings and exact resume point. This is an unresolved current-source reference, not permission to resume an old pinned checkout.

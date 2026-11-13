# Software capability review — evidence index

Review date: **12 November 2026**. This package maps the software work to possible website content. It does not certify the source applications or implement new public claims.

## Start here

**Task 36 review in one place:** Read the [consolidated report](report.md) or its [standalone HTML copy](report.html) first. The complete retained review records are organized under this same `docs/software-capability-review/` folder; the [handoff status](handoff/delivery-status.json) explains what is and is not included. No ZIP is needed to review the work.

**Current-source correction, 13 November:** The owner directed that nothing be pinned. Existing snapshot counts and findings below are historical, not the current review baseline. Current repository branches must be inventoried and reconciled before making current-state claims. See [the accepted direction](current-source-direction.json).

**Final owner direction, 13 November:** Reuse the retained findings, do not search for earlier findings again, and wrap up. Source research has stopped and the [preservation handoff](handoff/README.md) finalizes the retained record. The exhaustive audit is **not complete**; its [full remaining requirements](handoff/requirements.json) and [exact continuation point](handoff/resume.json) remain explicit. Latest findings are in the [jurisdiction/parameter](assessments/jurisdiction-loader-review.json) and [staff-API/library](assessments/staff-parameter-routes-review.json) sessions.

The Alabama seed reference is no longer an active missing-source pause: the user-directed broader search found and fully read its [current same-named counterpart](alabama-source-reference-gap.json). It is a reexport module, distinct from the database-writing version in `Nash0984/JAWNmono1`. The separate line-22 reference and wider seed/migration assessment remain unfinished.

The [current-repository summary](current-repository-summary.json) records current default-branch inventories for the five known in-scope repositories. Historical findings are reused only when current content identity matches, and only at their original inspection scope. File inventories are not complete semantic assessments.

| Current repository | Tracked files | Branch-following evidence |
| --- | ---: | --- |
| `Nash0984/jawnarch` | 5,343 | [Source links](current-jawnarch-sources.md) |
| `Nash0984/qc_platform` | 1,142 | [Source links](current-qc_platform-sources.md) |
| `Nash0984/JAWNmono1` | 4,713 | [Source links](current-JAWNmono1-sources.md) |
| `Nash0984/income-verification-screens` | 180 | [Source links](current-income-verification-screens-sources.md) |
| `Nash0984/og2` | 23 | [Source links](current-og2-sources.md); excluded sidecar archive not reopened |

All currently observed default branches are `main`. This list does not establish complete GitHub-account or Replit-account coverage. `Nash0984/ogqc1` was not queried or reopened.

Current supplements: [saved rule-record inspection](rule-export-inspection.md), [per-record ledger](rule-export-records.jsonl), [workbook cells and recovered-text statuses](workbook-content-inspection.json), and [dated current-review changes](current-review-change-record.md). Parsing and digest matching are not completed semantic or runtime assessment.

The [current formal-rule context](rule-source-context.md) distinguishes separate normalization/registry sources, generated aggregation indexes and actual Alabama predicates. A large-file model-assisted read remains explicitly pending analyst validation rather than counted complete.

1. [Plain-language BLUF report](report.md) / [downloadable HTML report](report.html).
2. [Capability and product atlas](atlas.md): individual applications, overlapping work and collective abilities.
3. [Current findings and exact GitHub sources](sources.md), also available as [structured evidence](source-evidence.json).
4. [Coverage, verification, decisions and limitations](review-record.md).
5. [Dated package change record](change-log.md), including the archive-findings recovery outcome and next resume point.
6. [Original amended task plan](task-plan.md) and [active reconciliation plan](reconciliation-plan.md). Their SHA-256 values are in [package checks](package-checks.json).
7. [Full 388-entry declared capability atlas](catalogue-atlas.md), [CSV](capability-catalogue.csv), and [original structured catalogue](declared-catalogue.json). These are repository declarations, not 388 verified features.
8. [All source-file metadata](source-files.jsonl), [all directory coverage](directory-coverage.csv), [repository register](repositories.json), and [workspace artifact register](workspace-artifacts.json).
9. [Integrated/standalone comparison leads](implementation-comparisons.csv) and [recorded reconciliation](reconciliation-summary.json).
10. [Sanitized 631-archive Drive register](drive-archive-register.json): source identifiers and metadata retained; names hashed for data minimization. Each record states that the prior review was user-confirmed but its detailed findings were not recovered. No new content classification is inferred from names.
11. [Preserved earlier assessment](prior/portfolio-repository-review.md), [external ecosystem research](prior/policy-systems-opportunities.md), and [all retained analysis notes](prior/notes-index.md).
12. [Current content-coverage state](coverage-state.json), [source identity verification](identity-verification.json), [approved access limitations](access-limitations.json), [schema-only local-state file statuses](workspace-state-files.json), [publication design disposition](catalogue-source-gap.json), [sidecar seed-source finding](sidecar-seed-gap.json), and [user-directed scope exclusions](scope-exclusions.json).
13. [Non-GitHub source/context list](non-github-sources.csv) and its [machine-readable record](non-github-sources.json). These distinguish primary material, archive metadata, prior derived analysis, design references, user confirmations and failed discovery attempts.
14. [Replit project access record](replit-project-identity-gap.json). You identified the separate Replit project as `jawnarch`; it remains inaccessible for content comparison in this session. The observed current GitHub branch matched all 5,343 saved file identities; an older snapshot is historical provenance, not the governing review baseline.
15. [Initial source-traced component map for `Nash0984/jawnarch`](jawnarch-component-map.md), based on ten complete entry-point and workspace files.
16. [Capability-catalog count discrepancy and user-directed handling](catalogue-count-inconsistency.json): record the 388 entries found, preserve the 389 statement in `replit.md`, and keep the separate rule-body search expectation unverified.
17. [Recovered rule-body inventory findings and scope boundaries](rule-body-recovery.md): four full historical report files now assessed; underlying rule bodies and external corpus remain separately unverified.

**13 November scope/access amendment:** `ogqc1` is excluded from further review by user direction; its 122 remaining files are explicitly unassessed, not dropped or counted as reviewed. The [Admin API request](replit-project-listing.json) returned HTTP 401. Following the user's correction, the separate built-in Agent discovery skill was found and read completely. Its documented `findResources` call failed because that function is not defined in this execution context. You directed me to continue using the saved inventory, so the research continues with this access gap explicit; there is no claim of account-wide project coverage.

## How to interpret the evidence

- **Direct source inspection:** behavior traced in implementation. It can support an implementation claim, not a production, legal, adoption or accuracy claim.
- **Tests inspected:** assertions exist; this does not mean they passed.
- **Executed check:** exact bounded result recorded in the verification log.
- **Declared catalogue / structural scan:** inventory or documentation evidence, not an independent functional review.
- **Prior analysis note:** retained work, including model-assisted summaries. Some line references refer to former combined inputs, not GitHub line numbers. Treat these notes as leads unless corroborated by the current source evidence.
- **User-confirmed prior review:** the prior Drive review is accepted as instructed, but its detailed archive-level findings were not recovered. Do not turn that confirmation into invented per-archive conclusions.
- **Unresolved:** evidence or access remains insufficient. It is not an exclusion or proof that functionality is absent.

## Acceptance and requirement checks

| Requirement | Record and result |
| --- | --- |
| Coverage | Six pinned software repositories, nine JAWN artifacts, four registered workspace artifacts, inventoried directories, and 631 archive records retained. Prior archive findings were not recoverable. Account-wide Replit project coverage remains unavailable and is not claimed. |
| Content-based assessment | Every pinned file now has an explicit inspection status and exact identity. Prior citations preserve their bounded scope; pending files are not promoted to reviewed. See `coverage-state.json`. |
| No lost work | Original assessment, all retained summaries, comparison leads, catalogue, source manifests and full amended plan preserved. Earlier conclusions are qualified in the review record rather than silently replaced. |
| Product/variant accuracy | JAWN channels treated as one product. Standalone and historical work retained. Only the embedded QC archive and `ogqc1` have established exact source identity. |
| Evidence | Direct inspection, declarations, tests present, executed checks and empirical validation kept distinct. |
| Short report | Current word count and report hash are checked in [current-review-verification.json](current-review-verification.json); under 1,500 words. Earlier `package-checks.json` results are historical. |
| Durable detail | This directory is not ignored by Git. Source clones and large archives remain outside it. SHA-256 checks and source revisions make the records reproducible. |
| Website handover | Recommendations for both sites are provided for approval; no website edits or publication performed by this task. Existing editorial work preserved. |
| Safe scope | No taxpayer, health, credential or unrelated personal document bodies collected for these outputs. No source installation scripts, filing calls or production data operations executed. |

**Task remains incomplete:** the mapping is not an exhaustive content review. All 11,549 pinned file identities were reconciled, but identity is not semantic assessment. Entries still declared-only or unassessed retain that status. Archive-level prior findings remain unrecovered; all 631 affected record IDs retain that limitation. The user authorized recording inaccessible account-wide Replit/GitHub scope and continuing with available sources. SQLite review was schema-only, with no stored rows read.

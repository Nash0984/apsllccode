# Software evidence assessment — owner-requested closeout

## Bottom line

**Research stopped at the owner's explicit instruction. The assessed evidence supports substantial implemented software, with important integration and readiness limits. It does not satisfy the original exhaustive-review acceptance criteria.**

This is the final closeout of this run, not another proposal or a request to continue. No further source research is authorized by this record. Neither website was edited, no application features were changed, and nothing was deployed.

## What the assessment established

The source assessment went beyond inventories and memory maintenance. Retained sessions explain implementation flows for:

- Staff benefit-parameter configuration, tenant database context and API coupling.
- JAWN's normal API, deliberately paused persistence entry, build/provisioning paths and preview boundaries.
- The policy-reference application from UI and API through publication, schema, grants, migrations and inspected tests.
- QC browser sign-in/MFA, product-local permissions and machine-key authorization.
- QC submission, CSV intake, persistence and result retrieval.
- Actual QC evaluation, parameter selection, shared SNAP tree execution, model governance UI/API, adapters and the IEE case-data provider.

These are source-grounded assessments, **not claims that every application was run or every file was reviewed**. Source tests read are distinguished from earlier tests actually executed.

## Material conclusions

**JAWN is not merely a tax calculator or a set of disconnected screens.** The evidence supports connected eligibility/casework, tax/VITA, QC and cross-channel implementations. IEE, Portal and Mobile remain parts of one JAWN product. Historical and standalone implementations retain distinct evidence and limitations.

**QC contains real operational code.** Submission, CSV parsing, tenant-scoped persistence, review results, configurable adapters, staff governance and a shared SNAP tree interpreter are implemented. They should not be reduced to a text heuristic merely because the separate cross-check endpoint is heuristic.

**The outputs have different meanings.** Procedural QC scores, hand-built proof labels and the SNAP tree's mean-error-dollar advisory are not interchangeable. The assessed procedural evaluator does not invoke Z3, and its fixed confidence value is not empirical predictive validation.

**Important integration defects and restrictions remain:**

- Lowercase/mixed-case program input can pass direct-submit membership validation but miss exact-uppercase evaluation dispatch. Conditional on successful model authorization and threshold loading, that path can return “verified” without program checks.
- The governance page's “Approve and activate” action only records approval. Activation exists as a separate API endpoint but is not called by that page. Inspected mocked tests do not establish activation.
- The native QC-to-IEE transport and provider are implemented, but their current shared contract registry marks the boundary unapproved. Configuration alone cannot enable it.
- The legacy evaluator's parameter assembly uses shared US-scoped federal values with its default current date; the production caller does not forward the case jurisdiction/date into that assembly.
- CSV intake retains parsed original row fields inside normalized metadata, despite an empty separate raw-payload map. Generic REST supplementary-read failures can become empty evidence rather than an unavailable case.
- Policy-reference grants, hard pause, deployment packaging and test boundaries limit claims of a working published authority service. Source existence does not establish legal accuracy.

Exact source identities, file ranges, caller/callee relationships and qualifications are in the detailed assessments below.

## Retained work

These eight implementation sessions supplement the earlier indexed findings:

1. [Staff configuration and tenant flow](assessments/staff-configuration-tenant-flow.json)
2. [Gateway, preview and governance](assessments/gateway-preview-governance.json)
3. [Database provisioning](assessments/database-provisioning-paths.json)
4. [Policy-reference implementation](assessments/policy-reference-implementation.json)
5. [Policy-reference schema, tests and configuration](assessments/policy-reference-schema-tests-config.json)
6. [QC identity and cross-check](assessments/qc-browser-identity-cross-check.json)
7. [QC submission, intake and persistence](assessments/qc-submission-intake-persistence.json)
8. [QC evaluation, governance and product integration](assessments/qc-evaluation-and-model-control.json)

Per-file assessments identify the observed current branch/revision and exact content hashes. Unconsolidated sessions remain explicitly marked; older base-ledger totals must not be represented as final reconciled totals. No extracted-ID count or inventory total is presented as assessed functionality.

## What remains unestablished

The original task required exhaustive contextual assessment and reconciliation across accessible files, applications, archives, versions and catalogue entries. That was **not achieved**. In particular, source coverage, account-wide discovery, the archive obligations, catalogue discrepancies, historical payload limitations and full cross-project reconciliation remain open at their preserved scopes.

Another agent's rule-body inventory was not duplicated or represented as completed contextual assessment here. Its completion or coverage is not assumed.

## Decision and verification

**No-go for an exhaustive-completion claim, application-release approval or downstream demo authorization.** Closing this run does not satisfy the missing prerequisite for demo work.

Recorded source identities and complete-read ranges were checked against local bytes and occurrence records. Assessment JSON and local closeout links receive document-integrity checks only; these checks do not establish semantic completeness.

Shipping gates: no application/runtime changes or new dependencies; no production mutation; no real case records or secret values read. Application authorization, privacy, dependencies, browser journeys and production readiness are **not globally certified by this review**. The findings above include explicit limitations rather than passing those gates by inference.

Further research requires a new explicit instruction. The preserved resume record is historical navigation, not an instruction to keep working.

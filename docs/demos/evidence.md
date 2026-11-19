# Public demo selection and fidelity evidence

## Selection

Reviewed November 12, 2026 against the completed
[capability atlas](../software-capability-review/atlas.md) and S11–S17 of its
[source register](../software-capability-review/sources.md). Read-only remote
HEAD checks confirmed the two reviewed revisions below were still current.

Select **income-verification-screens** and independent **qc_platform** because
they supply distinct, inspectable, synthetic applicant/caseworker and
reviewer/supervisor/director workflows. Use clearly labeled browser simulations
rather than embed source applications: no real identity, provider, agency,
scanner, database, household information or authorization is needed.

Do not add an integrated JAWN, tax/VITA, historical sidecar, Policy Reference
or internal tooling simulation in this change. The atlas distinguishes these
products and their unresolved integration and launch boundaries. They are not
represented by either selected demo, and excluding them here does not exclude
their capabilities from the portfolio. A faithful public journey for those
products needs its own source-specific scope and safety design. Retain all
three original APS experiments; they are not substitutes for those products.

## Current SNAP rule-period check — November 19, 2026

The APS browser calculator at
`artifacts/applied-policy-systems/src/demos/snapCalculation.ts` uses FY2026
tables, effective October 1, 2025 through September 30, 2026, and defaults to
January 15, 2026. That period has ended. The current date is outside the
calculator's supported range, so its result must not be described as a current
benefit estimate.

The USDA FNS [SNAP eligibility page](https://www.fns.usda.gov/snap/recipient/eligibility),
updated November 3, 2026, identifies FY2027 as October 1, 2026 through September
30, 2027. For a one-person household it lists monthly gross income of $1,729,
the standard deduction as $217, and maximum allotment as $306. The current demo
uses $1,696, $209 and $298 for those corresponding FY2026 values. The USDA COLA
page could not be retrieved during the source check, so the eligibility page was
used for these facts.

This comparison does not validate the full FY2027 schedule, deductions,
jurisdiction-specific rules or eligibility criteria. No rule code was changed.
Before presenting a current result, verify the complete authoritative table and
its effective date, update deterministic tests, and retain the limits that this
is not an official agency decision.

## Income journey mapping

Pinned revision: `0e00bf4b95c84a1f46c39fe9ca4471e2c8f2ed7b`.
Base URL: https://github.com/Nash0984/income-verification-screens/tree/0e00bf4b95c84a1f46c39fe9ca4471e2c8f2ed7b

| Demo behavior | Source | Boundary |
| --- | --- | --- |
| Applicant submits employer record or pay statement | `src/applications/applicationService.js`, `src/income/employerRecordSource.js` | Fixed fictional record, no live provider or actual upload. UI says pay stub; source method is pay_statement. |
| Worker confirms monthly pay, then ready state | `src/cases/caseService.js`, confirmIncome | Synthetic evidence only; original reported/evidence values remain separate from worker-confirmed wages. |
| Household facts, dated gross/net tests, deductions, shelter cap, minimum/initial-month benefit, rounding and citations | `src/calculation/calculateSnapBenefit.js`, `src/calculation/snapRules.js`, `rules/snap-fy2026.json`, `tests/calculation.test.js` (S11–S13) | Browser adaptation of FY2026 only. MD/PA fixture labels do not imply state policy tailoring. No current-date fallback, identity/work/residency eligibility, proration or arbitrary jurisdictions. |
| Matching approval/denial, escalation, supervisor return, reopen | `src/cases/caseService.js`, decide/escalate/releaseEscalation/reopen | Fixed synthetic reasons, no official determination or service submission; reopening retains previous decision snapshots in records. |
| Action history and decision snapshot download | `src/audit/auditLog.js` and decision record in case service | Browser sequence, not source database audit or cryptographic verification. Refresh loses data. |

Calculations are adapted, not copied as a live source dependency. A bounded
comparison executed 1,344 combinations of size, wages, shelter and flags against
the pinned calculator: benefit, gross, net, household share, outcome, eligibility,
allotment before minimum and step count matched. This proves parity for that
matrix, not independent legal accuracy. Seventeen source-test expectation rows
plus date, jurisdiction and malformed-input assertions are retained in the APS
tests without depending on ignored source checkouts.

## QC journey mapping

Pinned revision: `d605b31cdedf801409908c7721b84c933fe98e2f`.
Base URL: https://github.com/Nash0984/qc_platform/tree/d605b31cdedf801409908c7721b84c933fe98e2f

| Demo behavior | Source | Boundary |
| --- | --- | --- |
| Ordered assignment, field work, determination, assembly, supervisory review, cleared, released | `server/domain/stages.ts`, `server/domain/cases.ts`, `test/case_work_fixture.ts`, `test/workflow.test.ts` (S17) | Stage names follow the demo vocabulary; tasks and narratives condensed to fixed synthetic evidence and checklists. Not all source gates are simulated. |
| Human comparison and no-error finding | same workflow fixture and case service | Equal $144 figures are synthetic, not legally calculated. No thresholds, negative cases, statistical model scores or nonpayment findings are asserted. |
| Return with comment, re-review, supervisor clearance | `test/workflow.test.ts`, CaseService.clearance | Role switching is not source authorization; the source has real fresh-session checks while this has an explicitly simulated checkbox. Return clears simulated finding/assembly to require re-review. |
| Director drafts and releases only a cleared review | workflow test, draftTransmittal/approveTransmittal | Local JSON preview only, not an upload-format validation or submission to FNS. |
| Readiness disclosure | `README.md`, `docs/REAL_DATA_READINESS.md` (S16) | Preserve both the older unverified-placeholder warning and newer 16-figure checks; current applicability and agency approval are still unresolved. No production/real-data claim. |

The source's second-look code (S14–S15) exists but this demo does not call it,
invent a score or imply a validated model. Source QC tests were inspected; the
source's full database-dependent suite was not run as part of this APS change.

## Experiment corrections

- Document evaluation accepts only own keys in the five-rule prompt dictionary.
  All four unimplemented UI topics are labeled unavailable, never generic.
- Policy routing accepts only supported requested nodes and distinguishes
  valid `UNKNOWN` from failed requests and invalid model replies.
- Logic reference choices visibly affect labels only, never claimed model
  behavior. In-flight controls are locked and old results clear on changes.
- Audit-analysis UI requires explicit consent to send event contents and labels
  the returned report as a draft. New events invalidate reports; changing the
  case ID clears the previous log instead of relabeling it.

## Neuro-symbolic terminology and code boundary

The user's framing requires both implementation grounding and a technically
accurate relationship to the broader field, not a branding-only AI claim.
The public explanation maps learned models, explicit knowledge and actual
handoffs rather than classifying all automation as neuro-symbolic.

The narrow implemented hybrid is the policy router: Gemini receives the
authorized curated rule IDs, statutes and explanations, proposes an ID, the
server validates JSON and membership, and the browser looks up the preset entry.
It can suggest a wrong but allowed rule. Membership checking is not logical
entailment, retrieval is not solver reasoning, and a schema is not a truth test.
The deterministic income/QC simulations are separate from that neural path.
SMT-LIB2 draft output is not evaluated by a solver and document estimates do
not feed the calculator. No stronger research architecture is claimed here.

External framing checked November 12, 2026:

- Garcez and Lamb, *Neurosymbolic AI: The 3rd Wave*,
  https://arxiv.org/abs/2012.05876 — integration of neural learning with symbolic
  knowledge representation and logical reasoning.
- De Smet and De Raedt, *Defining neurosymbolic AI* (2025),
  https://arxiv.org/abs/2507.11127 — learning/reasoning integration, with a
  proposed formal definition; terminology is not a universal certification.

These sources establish context, not validation, adoption or endorsement of APS.
The [executable-code map](neurosymbolic-code-map.md) traces the broader repositories
and explicitly separates comments/names from calls, branches and return values.
The [audited eligibility research](audited-neurosymbolic-eligibility.md) distinguishes
external guidance, applicable program-law examples and recommended safeguards
from the subset implemented in these public demonstrations.

## Browser verification

The fixed public pay-stub fixtures require exact amount confirmation; the demo
does not model evidence correction even though the source worker interface is
broader. Contradictory confirmations are rejected without changing facts or
records. A QC supervisor return clears comparison, finding and assembly so
reviewers must repeat the comparison before a new finding. Regression tests
cover both directions of pay-stub mismatch and returned-case re-review.

One browser pass covered employer submission, pay-stub confirmation, matching
and mismatched human decisions, reopen/escalate/return, unsupported dates and
jurisdictions; QC evidence/review/return/rework/clearance/draft/release gates;
independent resets and nonempty synthetic JSON downloads. System-simulation
actions made no application API calls or external transmissions.

Keyboard role selection, focus, buttons, alerts and associated form labels were
checked. Phone widths 320/390, tablet 768 and desktop reflowed without document
horizontal overflow; calculation tables and JSON previews retain local scrolling.
The scrollable calculation region and JSON preview are labeled keyboard focus
targets. Representative text contrast samples exceeded AA thresholds; this
was not a full assistive-technology evaluation or WCAG certification.

The retained rule-to-logic interface rendered a mocked draft without calling
Gemini. Session-log analysis was verified by code/endpoint tests rather than
claimed as browser-tested; no live model or email was invoked.

## Verification

Focused APS tests cover calculator expectations and unsupported cases, both
income evidence paths, matching decision gates, escalation/return/reopen,
QC role separation, stage prerequisites, return/rework, fresh-session simulation,
draft/release and targeted AI request behavior. Gemini calls in tests are mocked;
no real documents, households, agency writes or emails are used.

Typecheck, affected builds, running preview logs and mobile/desktop visual and
keyboard verification are recorded in the task completion result. A browser or
automated accessibility check is not a WCAG certification; retain source and
human-review caveats in public copy.

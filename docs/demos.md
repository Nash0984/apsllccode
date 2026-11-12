# Demo tools

The `/demos` page leads with **two separate browser-only system simulations**.
They represent selected source-supported workflows, not the whole source
applications. The existing three AI experiments remain below them.

Use fictional data only. None of these prototypes is approved for production
or real household records. No result is an official decision or legal advice.

## Income verification

The applicant selects a fictional employer record or pay stub and bounded
household facts. An employer record supplies fixed wages of $1,200; a pay stub
requires worker confirmation. The worker inspects evidence, a deterministic
calculation with cited steps, and records a matching simulated approval or denial.
Escalation, supervisor return and worker reopening are included. Actions and
decision snapshots can be downloaded as synthetic JSON.

The calculation uses FY2026 source fixtures, October 1, 2025 through September
30, 2026. Only MD/PA demo jurisdictions are offered as supported; unsupported
dates and jurisdictions stop explicitly. The federal tables are not a complete
state eligibility model. Rounding follows the source; citations are not legal
validation. No nonfinancial eligibility or real employer/agency lookup occurs.

## SNAP quality control

This is the independent `qc_platform` system, not the income application or
JAWN's QC variant. A reviewer follows Open, Field investigation, Determination
and File assembly; a supervisor returns or clears the review; a director drafts
and simulates release. Evidence, comparison, finding and file assembly gates
cannot be skipped. Fresh authentication is simulated, not real authentication.

One active, equal-amount case supports a no-error finding: $144 certified and
$144 reviewed. These are fixed synthetic amounts, not a QC benefit calculation.
Negative cases, nonpayment errors, tolerances, learned second-look results,
cryptographic audit verification and real transmission are not simulated.

The source README labels thresholds unverified placeholders. Its newer
November 10, 2026 readiness note records checks of 16 figures but retains Kansas
period-applicability and agency-scanner approval gaps. Neither authorizes real data.

## Browser records

Each system has its own role state, records, reset and local JSON download.
It makes no requests and stores nothing on a server. Refreshing or leaving the
page loses the simulation; download first to retain it. Neither system uses the
AI experiments' case ID or session log.

## Focused AI experiments

These send submitted content to Google's Gemini model. Set a fictional case ID
in the experiments area before using them. The ID itself is not sent; it groups
local activity. Changing the ID clears the log, so download first to retain it.

- **Document analysis:** JPG, PNG or PDF under 5 MB. Five topics have targeted
  prompts: identity/citizenship, residency, earned income, assets and ABAWD work.
  Four unsupported topics are visible but disabled and rejected by the endpoint.
  Prompts contain unverified, simplified assertions. Persona changes wording,
  not security or statutory coverage. Scores are model estimates, not verification.
- **Policy questions:** Gemini suggests one of three curated rules (overtime,
  student exemptions or utility deductions), or `UNKNOWN`. Explanations are
  preset. Service and malformed-model failures report errors, not an unmatched
  question. Invalid requested node lists are rejected without fallback.
- **Rule to logic:** Gemini drafts SMT-LIB2 and JSON from the pasted text. The
  session-log reference selector labels the output and log only; it is not sent
  to the model. No solver checks the draft. The last 20 distinct trimmed-text
  requests are cached in memory; failures are evicted.
- **Session log review:** optional explicit request to `POST /api/ai/analyze-audit`
  after two events. Event contents go to Gemini, but the case ID does not.
  Possible conflicts are an AI draft, not an audit finding.

Session log download saves JSON locally and calls no endpoint.

See [source selection and fidelity evidence](demos/evidence.md) for pinned
sources, workflow mapping, exclusions and verification boundaries.

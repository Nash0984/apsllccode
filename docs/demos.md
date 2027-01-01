# Demo tools

On November 28, 2026, the `/tools` page replaced the former `/demos` page. Legacy
redirects from `/demos` were later removed, so `/demos` now returns HTTP `404`.
This page keeps the GitBook route alive as a current overview of `/tools` and an
archive note for the retired `/demos` page.

Use fictional or sample data only. None of the tools on `/tools` is an official
eligibility decision, legal advice, or approved for real household case records.

## Current public tools on `/tools`

Seven tools run directly in the visitor's browser without sending entries to
Applied Policy Systems or any agency:

- **Tax Help and Benefits in One Visit** (`/tools/tax-credits-and-benefits-screening`):
  tax year 2026 federal refund estimates plus SNAP, Medicaid, CHIP, WIC, LIHEAP,
  school meals, Summer EBT, and TANF checks.
- **Pay Raise and Benefit Change Calculator** (`/tools/benefit-cliff-explorer`):
  compares an hourly wage and schedule against a proposed raise or extra shift
  for SNAP, federal tax credits, and jurisdiction EITC (excludes Medicaid and
  child care).
- **Benefits by Immigration Status** (`/tools/benefits-by-immigration-status`):
  green card, I-94, and work-permit code lookup across 19 federal programs under
  H.R. 1 and T.D. 10064.
- **Medical Exemption Form Checker** (`/tools/medical-exemption-form-checker`):
  checks SNAP and Medicaid medical exemption forms against federal rules and
  offers a printable model form, provider letter, and offline HTML copy.
- **Cross-Enrollment Pathway and Privacy Planner** (`/tools/cross-enrollment-pathway-planner`):
  checks federal tax privacy boundaries across cross-enrollment channels, models
  Medicaid ex parte renewal gains, compares conversion tiers, and tracks 2027
  operational deadlines.
- **SNAP and Medicaid Denial and Hearing Deadlines** (`/tools/denial-cure-and-fair-hearing-calculator`):
  federal aid-paid-pending, reopening, and 90-day fair hearing windows with
  acceptable alternative proof and a printable hearing request.
- **Plain Language Benefits Glossary** (`/tools/plain-language-public-benefits-glossary`):
  plain-language term definitions, notice linting, SMS checks, IRS cure
  checklists, and an offline HTML copy.

Five linked systems open on their own sites (Tax and Benefits Policy Navigator,
Free Tax Prep Roundtable, VITA Tax Preparation Practice Site, Community Partner
Reporting System, and Benefits Quality Control System). The Benefits Program
Case System has walkthrough videos on `/tools` and no public address yet. See
the live `/tools` page and the [API reference](api.md) for current details and
hosting boundaries.

## Retired `/demos` AI endpoints

The former `/demos` page also linked to four browser actions backed by five
Cloudflare Pages Functions under the former `api/ai/` directory (`evaluate`,
`route`, `extract-logic`, `analyze-audit`, and `chat-detailed`). Those five
endpoints had no callers under `artifacts/applied-policy-systems/src/` and were
removed on December 31, 2026 along with the `aps-ai-rate-limits` Worker code
and Pages service bindings. See [source selection and fidelity evidence](demos/evidence.md)
for pinned sources, workflow mapping, exclusions, and historical verification
boundaries.

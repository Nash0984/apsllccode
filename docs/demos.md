# Demo tools

On November 28, 2026, the `/tools` page replaced the former `/demos` page. Legacy
redirects from `/demos` were later removed, so `/demos` now returns HTTP `404`.
This page keeps the GitBook route alive as a current overview of `/tools` and an
archive note for the retired `/demos` page.

Use fictional or sample data only. None of the tools on `/tools` is an official
eligibility decision, legal advice, or approved for real household case records.

## Current public tools on `/tools`

Four tools run directly in the visitor's browser without sending entries to
Applied Policy Systems or any agency:

- **Tax Help and Benefits in One Visit** (`/tools/tax-credits-and-benefits-screening`):
  tax year 2026 federal refund estimates plus SNAP, Medicaid, CHIP, WIC, LIHEAP,
  school meals, Summer EBT, and TANF checks.
- **Benefits by Immigration Status** (`/tools/benefits-by-immigration-status`):
  green card, I-94, and work-permit code lookup across 19 federal programs under
  H.R. 1 and T.D. 10064.
- **Medical Exemption Form Checker** (`/tools/medical-exemption-form-checker`):
  checks SNAP and Medicaid medical exemption forms against federal rules and
  offers a printable model form, provider letter, and offline HTML copy.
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
Cloudflare Pages Functions under `artifacts/applied-policy-systems/functions/api/ai/`:

- `POST /api/ai/evaluate`: document analysis (JPG, PNG, or PDF under 5 MB).
- `POST /api/ai/route`: policy question routing to a curated rule node or `UNKNOWN`.
- `POST /api/ai/extract-logic`: statutory text to SMT-LIB2 and JSON draft output.
- `POST /api/ai/analyze-audit`: session log conflict review.
- `POST /api/ai/chat-detailed`: multi-turn policy question endpoint.

Those five endpoints remain deployed and covered by automated tests, but no
current page under `artifacts/applied-policy-systems/src/` calls them. See
[source selection and fidelity evidence](demos/evidence.md) for pinned sources,
workflow mapping, exclusions, and historical verification boundaries.

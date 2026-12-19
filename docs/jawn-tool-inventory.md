# JAWN portfolio tool inventory

Taken on December 6, 2026 from a read of seven repositories and three live sites. Six readers went through each repository's routes, page components and navigation, not only the READMEs. I spot-checked the apsllccode tools and the three external sites in a browser, and the qc_platform program coverage in its code. The rows for the other repositories come from the readers' reports and are not independently verified.

## Scale

| Repository | What it is | Tools or pages | Database |
| --- | --- | --- | --- |
| apsllccode | appliedpolicysystems.com | 7 tools listed on the Tools page | none |
| graham-oneill-website | grahamoneill.com | the same 7 tools | none |
| tax-benefits-policy-system | Hosted policy site | 24 registered tools | seed data in SQL migrations |
| partner-change-reporting | Live partner API and staff console | 10 screens, 1 public API | Postgres on Neon |
| benefit-and-tax-rules | Planned shared rules library | none, one README | none |
| qc_platform | SNAP quality control platform | 49 registered pages, 444 API paths | Postgres |
| agency-benefits-and-tax-platform-jawn | White-label benefits and tax platform | about 22 named screens, 1 MCP server | SQLite, one file per agency |
| jawnarch | Benefits and casework suite | 9 artifacts, 461 portal routes | Postgres |
| JAWNmono1 | Benefits app with 4 satellite apps | about 400 pages | Postgres |

## apsllccode and graham-oneill-website, the 7 listed tools

| Name today | What it does, checked live | Programs |
| --- | --- | --- |
| Tax credits and SNAP screening | Estimates what a family may get back, shows who counts for each credit, then screens for SNAP | EITC, CTC, other dependents credit, SNAP |
| Benefits by immigration status | Takes a card code or a chosen status, answers for 18 federal programs and 9 jurisdictions | 18 federal programs |
| Medical exemption form checker | Checks a form, answers "Do I need a form?", makes a letter and a model form | SNAP, Medicaid |
| Plain language benefits glossary | 201 terms in 22 groups, plus a "Check text" tab that checks a notice for plain language | Benefits and tax terms, including EITC, CTC and VITA |
| Tax and Benefits Policy Navigator | The hosted policy system, which calls itself "Tax and Benefits Policy System" | See the next table |
| QC Platform | SNAP quality control, signed in only | SNAP, plus Medicaid and CHIP renewal review |
| Partner change reporting | Partners send monthly hours or exemption reports, staff review them | SNAP, Medicaid |

## tax-benefits-policy-system, 24 tools in one SQL seed

Programs evaluated: SNAP, Medicaid, CHIP, LIHEAP, EITC, CTC, ACTC, VITA, state EITC, Pennsylvania rent rebate, Homestead, LOOP and the Philadelphia wage tax refund. TANF, WIC and SSI appear only as glossary terms.

| Group | Card titles |
| --- | --- |
| Household rules | Check household program rules; Analyze an income change; Convert pay to monthly income; Prorate initial SNAP benefits; Check a SNAP denial proof |
| Next steps and tax help | Find official next steps; Compare Philadelphia property relief |
| Documents | Scan and review documents; Scan and review staff documents |
| Policy questions | Ask a grounded policy question; Look up rules and terminology; Browse the plain-language glossary; Compare rule versions; Prepare English or Spanish notice drafts |
| Quality control | Run pre-issuance quality checks; Review sampled cases and corrections; Prepare USDA SNAP quality-control exports |
| Partners | Submit partner certifications; Verify partners and review certifications |
| Policy upkeep and access | Check policy dates and federal sources; Compare imported policy source records; Draft, check and publish policy revisions; Use the API, MCP and operational interfaces; Choose product-area branding |

Name conflicts: 22 of the 24 tools have a different card title, nav label and page heading. Five tools share one page titled "Analysis and scanning". The MCP server is still called "Public Service Policy MCP", and "Living Policy Manual" survives in the tool id `search_living_policy_manual`.

## partner-change-reporting, 10 screens and 1 API

Send a report; Review reports; Case ledger; Monthly results; Consent; Audit log; Partners and keys; Staff accounts; API guide; and the person's own page, "Who can send your information". It covers SNAP and Medicaid only. The page title says "Partner Change Reporting", the API says "Partner Change Reporting API", and the README calls the review screen a "review queue".

## qc_platform, 49 pages in 11 groups

My queue; Casework; Quality control; Performance and improvement; Policy and guidance; Administration (with Eligibility system, SNAP QC Review Prioritization and AI governance); My account.

- SNAP has the full workflow: cases, review, sampling, letters, hearings, disputes, federal upload and reports.
- Medicaid and CHIP have one screen, renewal review inside "Eligibility system".
- EITC and education credits are rule data only. No page, route or portal text mentions EITC, VITA or tax returns.
- The product has six names across its files: "QC Platform", "White-label SNAP Quality Control platform", "qc-platform", "portal", "qc-platform-dev-tools" and "SNAP QC Review Prioritization" for one page.

## agency-benefits-and-tax-platform-jawn, about 22 named screens

Find programs; Your applications; Benefits application; Your consent; Find free tax preparation; VITA test workflow; Case manager; Program cases; Partner Review; Community partner portal; Contact center; SNAP QC follow-up; Cited SNAP rules; Dated jurisdiction rules; agency admin screens; platform owner console; and a partner API. It has 10 name conflicts. EITC and CTC are catalog entries only, and tax return preparation is not built.

## jawnarch, 9 artifacts

One flagship, jawn_iee with jawn_portal, plus jawn_qc (a standalone quality control console), jawn_vita_efile_diy (tax filing with e-file), jawn_policy_reference, jawn_architecture_review, jawn_mobile, jawn_canvas and jawn-north-star. Conflicts: the screener has 4 names, quality control has 5 and VITA has 3 name families. "Navigator" appears 261 times, mostly as a staff role and dashboard.

## JAWNmono1, about 400 pages

One app plus four satellites: qc-sidecar, pe-sidecar, mobile and a design sandbox. Tool groups: 4 screeners, Apply for Benefits (13 forms), applicant dashboard, caseworker workspace (33 pages), supervisor (16), call center (11), Navigator (6), quality control (12), training (15), VITA (13), policy and rules (16), admin (101). The registry label differs from the page title on 106 of 315 matched paths.

## What overlaps

- JAWNmono1, jawnarch and agency-benefits-and-tax-platform-jawn cover the same functions: screener, apply, quality control, VITA and policy manual. agency-benefits-and-tax-platform-jawn took rule data from the other two.
- qc_platform overlaps JAWNmono1's qc-sidecar and quality control pages. jawnarch only reads qc_platform for rule sources.
- The policy system, partner-change-reporting and qc_platform each hold a tool of the same kind: partner certifications, quality control exports and a glossary.

# Software work: what both websites should communicate

> **Closeout notice:** The owner stopped this run before exhaustive review was achieved. The [final assessment](closeout.md) supersedes continuation/status statements below; this earlier report is retained for its substantive findings and provenance, not as a current completion claim.

## Bottom line

**Task 36 review and handoff:** This report is the single review starting point. The retained source evidence, inventories, analysis, remaining-work ledger, and continuation requirements are organized in this same `docs/software-capability-review/` folder. The preservation handoff explains its contents and limits. No ZIP is required for review; the earlier archive receipt referred to a generated file that was not included after merge.

**Current-review correction:** Review follows current repository branches, not pinned GitHub snapshots. Current default branches of five known in-scope repositories have been fetched and inventoried; complete content and semantic assessment remain unfinished. Earlier findings retain their original evidence limits.

**Your software supports a broader story than tax-time assistance: you connect public policy, program operations, people, and working software.** The portfolio should demonstrate that through real applications and specific engineering decisions. Applied Policy Systems should explain how that combination can help organizations improve public services.

Use JAWN as one integrated flagship, supported by distinct examples from tax preparation and VITA operations, quality-control review, transparent benefit calculations, and predictive work. Do not turn its browser and mobile channels into separate products, or describe every overlapping repository as an unrelated application.

These are recommendations for your review, not new website claims already published.

## What the software demonstrates

**The strongest evidence is your ability to translate complicated public-program work into understandable, traceable workflows.**

- **Policy into calculations:** The standalone SNAP application calculates income tests, deductions and benefits with dated rule sets and explanations for each step. Its 26 calculation tests passed in the earlier review. That demonstrates domain modelling and testing, not proof that every jurisdictional policy is covered.
- **Tax preparation and administration:** The VITA application contains intake, preparation, tax-document generation, site and volunteer administration, certification checks, consent, signatures, independent quality review, and filing-queue logic. These are substantial examples of operational software, not merely a tax calculator.
- **Services across programs:** JAWN contains household-based and tax-linked cross-enrollment screening, including energy assistance. The tax-linked pathway checks consent. Source-dependent screening can request manual review rather than fabricate missing policy values.
- **Applied prediction:** The QC platform contains code for learning readable review rules, testing them against later-period cases, and producing a worklist with a blinded comparison group. JAWN also contains churn prediction, forecasting, and an interpretable administrative-burden index. These are different methods and should be described separately.
- **Connected delivery:** JAWN combines a shared eligibility and casework core with browser and mobile experiences. That supports an integration and service-design story, not just a list of technologies.

## How the products and versions fit together

**JAWN is one software package; its related standalone and historical implementations explain additional work and design choices.**

The inspected JAWN architecture connects IEE, Portal, and Mobile. It also identifies standalone tax/VITA and QC applications as product candidates with separate boundaries. Those candidates remain valuable engineering examples without being described as established commercial offerings.

The separate QC platform has its own review, supervisory and director workflow. Its second-look implementation is more specific than a generic “AI risk score”: it records missing inputs, preserves model and code identity, and separates suggestions from human findings.

The standalone SNAP application offers a particularly clear, self-contained calculation example.

The older JAWN repositories retain architectural and policy work. The user excluded `ogqc1` from further review. Its inventory and completed findings remain preserved, including the exact match to the QC archive in `og2`; neither origin is now a route to additional sidecar review. Other `og2` material remains in scope. This exclusion does not imply complete content coverage.

The internal policy-reference, architecture, specification and design tools remain in the detailed record. They show research and engineering support work, but should not be advertised as live public-service products.

## What the personal portfolio should communicate

**Show what you built, why the problem was difficult, and how the code handles it.** A reader should be able to understand each example without visiting the LLC site.

Lead with the integrated JAWN case study, then offer focused examples drawn from the other implementations. Each should explain the problem, your role, the working behavior, one or two significant technical decisions, and its limitations.

Suggested emphasis:

1. Building connected public-service software across channels.
2. Turning tax and benefit rules into testable calculations.
3. Designing review workflows with consent, role separation and auditability.
4. Developing interpretable prediction and evaluation methods.

Use real source links or verified demonstrations. Do not substitute the portfolio itself, LLC-branded versions, unexplained screenshots, or unsupported performance statistics for evidence.

## What Applied Policy Systems should communicate

**Describe an ability to connect policy, operations and implementation—not a narrowly seasonal service or an undifferentiated software catalogue.**

Integrate tax filing, VITA, SNAP, LIHEAP and cross-enrollment as examples throughout the service story. They illustrate a wider ability to clarify requirements, connect systems and people, prototype useful tools, and make rules and decisions easier to inspect.

Potential service examples include policy-to-build requirements, workflow redesign, traceable calculation prototypes, cross-program referral design, and evaluation plans for decision-support tools. Label these as proposed offerings where delivery experience has not been established.

Keep the company voice distinct from the portfolio's first-person account. External research projects and draft outreach documents are possible learning or collaboration leads, not established partners or endorsements.

## Limits and decisions

**The engineering is demonstrable; live filing, reliable predictions and official approval require different evidence.**

The VITA transport is not a completed IRS MeF connection: its source explicitly leaves the required agency transport and credentials unfinished. It must not be described as an IRS-authorized filing service or an IRS Direct File integration.

The QC platform's newer readiness record documents checks of 16 policy figures, updating the earlier blanket description of unverified parameters. It still requires synthetic-only use, additional policy confirmation and agency approval before real-data use.

The Administrative Churn Index uses hand-set weights. Some failed data queries become numeric defaults, which can distort its score. That limits reliability claims; it does not erase the work represented by the implementation.

Five branches: 11,401 occurrences, 37 full-file reviews, 22 bounded scopes. Formal-seed model validation remains incomplete; its historical assessment is missing, not the current source. BenefitParameters maps to its API; two writes return 410. Twenty contextual body assessments cover 18 formula texts. AL resource and child-Medicaid bodies differ across repositories; neither separate TANF calculator checks months. JAWNmono1's normal runner omits Group D. In jawnarch, projection UUIDs differ from logical IDs used by resource matching, and prefixed benefit programs lack canonical FPL normalization. Correction: `assert true` reaches a named-Boolean parser branch, not a visibly unsupported/skipped branch. Earlier SSI, input-binding and AZ 12/24-month limitations remain recorded. No live row, solver result or test was verified. Sixteen exports contain 1,552 records. Three workbooks retain 389 JSON payloads and 10,599 third-party YAML texts; parsing/digests prove neither correctness nor use/authorship. PolicyEngine remains unavailable; 5,000–10,000 bodies remain a discovery target, not a count.

The catalog contains 388 unique entries despite a declaration of 389; the discrepancy remains visible. All 631 Drive archive IDs remain listed, but earlier archive-by-archive findings are unrecovered. Four workspace artifacts are registered. GitHub account-wide enumeration and complete Replit-project coverage remain unavailable; the separate Replit project `jawnarch` is not assumed identical to GitHub. `Nash0984/ogqc1` remains excluded, with 122 files explicitly unreviewed. Two declarations retain design intent without implementation evidence. Full content and semantic coverage are unfinished. No website was changed.

## Recommended next steps

**Approve the source-backed examples before they become new public claims.** Then use the evidence package to develop distinct case studies and service examples for the two sites.

Start with the integrated product, tax/VITA workflow, QC review and learned rules, and transparent SNAP calculation. Review missing-data behavior before making predictive-reliability claims. Add other projects when their source is supplied.

The [evidence index](README.md) and [preservation handoff](handoff/README.md) retain earlier research, file-level records and exact remaining work. Task 94 resumes bounded source work using retained findings; no broad recovery searches are implied. Database readers and staff-write handlers are traced separately, including retired endpoints; complete UI-to-calculation behavior remains unverified. This handoff does not certify exhaustive coverage or silently remove unfinished requirements.

## Final task disposition

Task 36 remains incomplete. The body records do not establish active rows, executed results or policy correctness. Most file content, other rule bodies, 631 archive findings, catalogue gaps and access limits remain unresolved.

The reviewable deliverable is the contents of this project folder, starting with this report and the evidence index above. The old `handoff/package.json` ZIP receipt was not a delivered file; it is reconciled in the current [delivery-status record](handoff/delivery-status.json). Five auxiliary source payloads referenced in the historical manifest are not present in the merged workspace, and are listed there without substituting other files. The historical package-verification record is retained as historical—not represented as a current ZIP check.

No subsequent website task has started. Task 94 continues the original review; completion and owner approval remain prerequisites for demo work.

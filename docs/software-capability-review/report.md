# Software work: what both websites should communicate

## Bottom line

**Your software supports a broader story than tax-time assistance: you connect public policy, program operations, people, and working software.** The portfolio should demonstrate that through real applications and specific engineering decisions. Applied Policy Systems should explain how that combination can help organizations improve public services.

Use JAWN as one integrated flagship, supported by distinct examples from tax preparation and VITA operations, quality-control review, transparent benefit calculations, and predictive work. Do not turn its browser and mobile channels into separate products, or describe every overlapping repository as an unrelated application.

These are recommendations for your review, not new website claims already published.

## What the software demonstrates

**The strongest evidence is your ability to translate complicated public-program work into understandable, traceable workflows.**

- **Policy into calculations:** The standalone SNAP application calculates income tests, deductions and benefits with dated rule sets and explanations for each step. Its 26 calculation tests passed in this review. That demonstrates domain modelling and testing, not proof that every jurisdictional policy is covered.
- **Tax preparation and administration:** The VITA application contains intake, preparation, tax-document generation, site and volunteer administration, certification checks, consent, signatures, independent quality review, and filing-queue logic. These are substantial examples of operational software, not merely a tax calculator.
- **Services across programs:** JAWN contains household-based and tax-linked cross-enrollment screening, including energy assistance. The tax-linked pathway checks consent. Source-dependent screening can request manual review rather than fabricate missing policy values.
- **Applied prediction:** The QC platform contains code for learning readable review rules, testing them against later-period cases, and producing a worklist with a blinded comparison group. JAWN also contains churn prediction, forecasting, and an interpretable administrative-burden index. These are different methods and should be described separately.
- **Connected delivery:** JAWN combines a shared eligibility and casework core with browser and mobile experiences. That supports an integration and service-design story, not just a list of technologies.

## How the products and versions fit together

**JAWN is one software package; its related standalone and historical implementations explain additional work and design choices.**

The current JAWN architecture connects IEE, Portal, and Mobile. It also identifies standalone tax/VITA and QC applications as product candidates with separate boundaries. Those candidates remain valuable engineering examples without being described as established commercial offerings.

The separate QC platform has its own review, supervisory and director workflow. Its second-look implementation is more specific than a generic “AI risk score”: it records missing inputs, preserves model and code identity, and separates suggestions from human findings.

The standalone SNAP application offers a particularly clear, self-contained calculation example.

The older JAWN repositories retain architectural and policy work. An actual content comparison also confirmed that the QC archive inside `og2` exactly matches all 148 tracked files in `ogqc1`. Both origins are preserved; that exact match is not generalized to the other QC applications.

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

The review covers six current software-repository snapshots, all nine JAWN artifacts and the retained archive register. Your confirmation of the prior Drive review is preserved without repeating it. A complete live inventory of all your other development projects was not available. Structural coverage is not a claim that every function was independently tested.

## Recommended next steps

**Approve the source-backed examples before they become new public claims.** Then use the evidence package to develop distinct case studies and service examples for the two sites.

Start with the integrated product, tax/VITA workflow, QC review and learned rules, and transparent SNAP calculation. Review missing-data behavior before making predictive-reliability claims. Add other projects when their source is supplied.

The [evidence index](README.md) preserves the complete plan, capability catalogue, source references, directory coverage, version comparisons, earlier findings, verification results and unresolved questions.

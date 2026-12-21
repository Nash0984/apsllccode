# Demo comparison: working software and engineering evidence

Reviewed: 13 November 2026.

## Bottom line

The sites demonstrate software-development skills, but they expose only part of the engineering in the underlying applications. The LLC has executable calculation logic, guarded workflow transitions, exports, and server-side AI integrations. The portfolio has interactive explanations of source-backed capabilities, not running instances of those source applications.

Those statements can both be true. An illustration is not a defect, and limited website exposure is not evidence of limited underlying software. The owner's requirement is that working demonstrations use the existing application code; explanations can accompany them, not substitute for them.

The strongest reference is an isolated demonstration environment running the application with synthetic records. This does not require production household data, live filing, official determinations, or granting visitors operational access.

The owner subsequently clarified that both websites represent the same software work. Their capability descriptions, evidence, limitations and working demonstrations should therefore agree by default. Different voice, branding and emphasis do not justify conflicting substance or reduced functionality; any substantive difference needs a specific reason.

## Relevant external examples

These are comparison references, not a claim that all are direct competitors or that their legal, security, accuracy, or impact claims have been independently validated.

| Reference | What was verified | Why it matters here |
| --- | --- | --- |
| [MNbenefits current example environment](https://mnbenefits-atst.mn.gov/) | Accessible state-hosted page explicitly marked for example purposes; application and document-upload entry points. The older [Code for America demo](https://demo.mnbenefits.org/) links to this version, and its application entry opens a county-selection form. | Closest pattern for a running public-benefits application separated from operational service. Show the real intake and application flow, rather than reconstructing its appearance in a portfolio component. |
| [PolicyEngine CliffWatch](https://www.policyengine.org/us/cliffwatch) | Accessible five-step household-input interface and results area. Published page describes tax/benefit breakdowns, resource cliffs, and comparisons as income changes. | Closest calculation/analytics reference: a visitor supplies facts to a computational tool and has a meaningful result to inspect. Chart results were not independently reproduced during this review. |
| [GetYourRefund flow explorer](https://demo.getyourrefund.org/en/flows/gyr) | Accessible tax-intake flow listing with conditional controller logic and links to individual application steps. A direct qualifications-page visit instead displayed the seasonal landing page. | Strong reference for making real application routing inspectable, including branches and demonstration-environment warnings. Do not promise an unrestricted currently traversable filing journey from this observation. |
| [MyFriendBen Washington screener](https://screener.myfriendben.org/wa/step-1) | Accessible first step of a twelve-step screening flow with language selection. Its [product page](https://www.myfriendben.org/) describes combined benefits/tax-credit screening and follow-up navigation, while identifying Ben Manager as coming soon. | Useful cross-enrollment and progressive-disclosure reference. It is a public service, not a confirmed disposable sandbox; no household was submitted. Do not treat announced manager features as verified live functionality. |
| [TaxSlayer Practice Lab](https://vita.taxslayerpro.com/IRSTraining/en/Account/Access) | Access page explains practice-return preparation for VITA/TCE volunteers, but requires an IRS/site-coordinator password. | Relevant real-software training model, but not an ungated portfolio-demo benchmark. No sign-in attempted. |

### References not promoted to working examples

- [Salesforce Benefits Management](https://www.salesforce.com/government/guided-tours/benefits-management): a relevant product tour covering applicant, worker, decisions, disbursement and reporting views; not verified as a freely usable application sandbox.
- [Beam](https://www.bybeam.co/solutions) and [Findhelp](https://company.findhelp.com/products/benefits): useful descriptions of lifecycle coverage, not independent demonstrations that every advertised feature works.
- The old GetCalFresh demonstration URL returned an application error at review time.
- An outdated PolicyEngine calculator URL failed DNS resolution; its current homepage links to [app.policyengine.org](https://app.policyengine.org/us), which loaded a reform-building interface.
- Parallel returned additional rules-engine, tax, QC and eligibility leads. These remain unverified leads, not endorsed examples. Mortgage QC is not SNAP quality control.

## What our visitors can actually exercise

### LLC

- **Income verification:** executable browser calculation adapted from a pinned source revision; input/date/jurisdiction validation; deductions, rounding and a citation-bearing trace; workflow guards, income confirmation, escalation, return, reopening and JSON export. This demonstrates domain logic, state modeling, validation and explainability.
- **Limits of that demonstration:** a dated FY2026 MD/PA fixture, fixed employer evidence, no nonfinancial eligibility, identity, shared persistence or live employer connection. The supported rule period ended on 30 September 2026. It is honestly a historical fixture, not a current benefits service.
- **QC:** executable local state transitions across reviewer, supervisor and director stages; prerequisites, rework, simulated fresh authentication and downloadable records. This demonstrates workflow engineering, not actual server authorization.
- **Limits of QC exposure:** certified and reviewed amounts are both fixed at $144; only a no-error finding is supported. Recording a comparison does not recalculate entitlement, and the demo does not execute learned prioritization or actual transmission.
- **AI experiments:** genuine server-side Gemini request paths, request/output validation and controlled errors are present. Policy questions route among three curated rules; document prompts cover five of nine topics; rule-to-logic drafts are not solver-executed. These are separate experiments, not proof that AI consults the integrated eligibility engine.

### Personal portfolio

The four “Try it” components are explicitly local illustrations. JAWN uses three toggles to select explanatory outcomes; VITA advances an integer stage and changes messages; QC selects predefined case outcomes; SNAP runs an invented small calculation instead of the source calculator. Source links and tradeoff explanations provide technical evidence, but these controls do not themselves demonstrate execution of the corresponding product's backend, learned model, filing controls or canonical rules engine.

They demonstrate frontend implementation and communicating technical decisions. They do not yet let a visitor directly verify those deeper product capabilities. That is a statement about the showcase, not an assessment that the source products lack them.

## Recommended standard

Use the existing product and its actual executable logic in an isolated, resettable environment with synthetic records. For each supported journey:

1. Let the visitor change meaningful inputs and inspect the computed or persisted result.
2. Show the relevant source/version and the relationship between UI, engine/API and record.
3. Include a supported failure or rework path, not just successful progression.
4. Distinguish simulated identity/external services from actual authorization/integration behavior.
5. Expose a useful artifact: calculation trace, reviewed case, filing package, model explanation or audit record, as supported by the source.

Select complete journeys from verified existing code before adding any new functionality. The website should introduce those journeys concisely and offer technical detail on demand. Retain the useful explanations without allowing them to stand in for executing the software.

## Evidence and limits

Local source inspection covered:

- `graham-oneill-website/artifacts/personal-portfolio/src/components/software-demos.tsx`
- `graham-oneill-website/artifacts/personal-portfolio/src/components/software-atlas.tsx`
- `graham-oneill-website/artifacts/personal-portfolio/src/pages/work.tsx`
- `artifacts/applied-policy-systems/src/pages/Demos.tsx`
- `artifacts/applied-policy-systems/src/demos/workflows.ts`
- `artifacts/applied-policy-systems/src/demos/snapCalculation.ts`
- Income/QC component controls, source-boundary notes, existing workflow test cases, AI component disclosures and the policy-routing handler.

Both local pages were visually inspected in running previews. External pages and flow definitions were fetched, and selected entry screens were visually inspected. This was not an end-to-end test of the source applications, external services or paid AI outputs. No application, tax return, email, real household data or production decision was submitted; no production configuration was changed.

Context.dev and Parallel supplied research evidence. Lazyweb's earlier read-only health response was blocked by security screening and was not bypassed or retried. A subsequent integration-status lookup found an already-authorized Lazyweb connection awaiting session attachment; that connection was attached successfully and reports ready. This does not establish that the earlier output restriction has been resolved. Miro returned no boards for the targeted “Applied Policy” search; no board was created or updated. This repository report is the confirmed durable record; no external synchronization is claimed.

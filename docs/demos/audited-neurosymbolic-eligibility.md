# Audited neuro-symbolic assistance for eligibility

Research date: November 12, 2026. This is an architectural recommendation,
informed by the primary sources below and the
[executable-code assessment](neurosymbolic-code-map.md). It is not a legal
opinion, deployment authorization or claim that all safeguards are implemented.
Use agency counsel, program owners, security/privacy officers and affected
users to determine applicable rules and acceptable risks for a specific use.

## The useful meaning in this setting

A neuro-symbolic eligibility system can combine:

- **Neural assistance:** natural-language interaction, candidate fact
  extraction, retrieval/rule suggestions, draft explanations and questions
  about missing evidence.
- **Explicit symbolic operations:** typed facts, source-backed policy
  representations, date/jurisdiction resolution, deterministic calculations,
  workflow constraints and, where actually implemented, constraint solving.
- **Controlled connections:** the neural output becomes a proposal; explicit
  validation and authorized review determine what may enter a rule evaluation.
  The explanation is generated from recorded results, not used to replace them.

This is a practical, loosely coupled neuro-symbolic architecture, not a claim
to joint neural/logical training. There is no single universally adopted
definition in the research literature. An LLM beside a calculator with no
implemented handoff is not the same thing as an integrated reasoning pipeline.

## What is established practice versus our recommendation?

The research supports risk management across the lifecycle: documented intended
use, predeployment evaluation, provenance, appropriate oversight, monitoring and
remediation. It does **not** prescribe one universal software architecture.
The boundary below is our recommended implementation of those principles for
consequential public-benefit workflows.

NIST AI RMF and its generative-AI profile are voluntary frameworks, not an
eligibility statute or certification. OMB M-25-21 applies to covered federal
agencies; do not automatically apply it as binding law to every state/county
deployment or private prototype. Program regulations, state plans, authorized
options/waivers, local responsibilities, contracts and data agreements must be
assessed separately.

Human review does not automatically remove an AI use from a high-impact
category. An apparently helpful recommendation may materially influence the
facts or rule choice on which a decision rests.

## Recommended architecture

Two project requirements are not optional:

1. Every eligibility determination requires an accountable human in the loop.
   A calculated recommendation is not the authorized determination.
2. Any integrated eligibility LLM must obtain governing rules, parameters,
   applicability and evaluation results through the **same versioned canonical
   deterministic engine used across the integrated eligibility system**.
   A separate vector database, prompt copy, small curated ontology or
   independently reimplemented calculator cannot substitute for that engine.

The engine must publish its actual coverage and unsupported jurisdictions,
programs and dates. “Entire integrated system” is a coverage requirement to
verify—not a claim to infer because one SNAP path works. If the governing
engine cannot resolve a request, the assistant must expose the gap and route
it for human handling instead of inventing a rule.

```text
Approved, dated sources + applicant evidence
               |
               v
Bounded LLM assistance -> candidate facts / rule IDs / explanation drafts
               |
               v
Server-side schemas, provenance, scope and authorization checks
               |
               v
Accepted fact record + approved policy snapshot
               |
               v
Deterministic rules/calculation [+ actual solver where applicable]
               |
               v
Recorded result, checks, unresolved issues and mandatory human review
               |
               v
Controlled notice / action + case record + appeal/reconsideration path
```

The LLM can call a narrow, permission-checked evaluation tool; it should not
silently change the authoritative rules, accepted case facts, benefit amount,
review state or notice. Tool authorization belongs on the server, independent
of the prompt. Explain the authoritative result after evaluation; do not let a
fluent explanation redefine it.
The authoritative rule-inspection and evaluation tools must expose the same
policy bundle ID, applicability resolution and evaluator version. Retrieval
may help locate source passages but may not create a second policy authority.
Human approval must be an explicit recorded action, not an inferred acceptance,
an unchecked default or merely the fact that a caseworker opened the screen.

### Natural-language assistance without surrendering rule authority

| Requested assistance | Safe boundary to implement | Evidence to retain |
| --- | --- | --- |
| “Which rule applies?” | Retrieve only authorized, dated sources; return candidate IDs and exact passages; validate scope and applicability; ask/abstain on ambiguity | Source/version/section, selected candidates, scope checks, final selection and reviewer |
| “Read this pay statement” | Produce proposed fields with document/page/span references; validate currency, period and units; do not infer missing facts as true; confirm disputed values | Original protected evidence, extracted proposals, accepted/rejected changes and actor |
| “Calculate this case” | Call the deterministic evaluator with accepted facts and pinned policy; do not ask the model to supply the final arithmetic | Exact inputs, policy snapshot, engine version, calculation steps and result |
| “Explain why” | Generate a draft from the recorded trace and verified citations; check numbers/reasons against it; preserve required notice language | Trace/result reference, draft, fidelity checks and final approved wording |
| “Turn policy into rules” | Generate a restricted intermediate representation for review; parse/type-check, test and, if applicable, solve it before approval | Source passage, draft versions, tests, approval, effective interval and rollback history |
| “Change or transmit this case” | Require explicit authorized action through a transactional workflow, not model text or a tool-name string | Authenticated actor/role, command, authorization result, state transition and external receipt if actually sent |

An allowlist or JSON schema controls structure, not legal correctness. Model
confidence is not calibrated proof that a household fact or policy interpretation
is true. Retrieval does not itself establish that a source is current,
applicable or correctly interpreted.

Do not execute arbitrary model-produced Python, JavaScript or solver commands.
Use a constrained representation, parser and resource limits. Record skipped
rules and missing bindings. Solver SAT/UNSAT is about the encoded constraints
under the supplied assertions—not all real-world law, evidence or facts.
An unsatisfiable set does not make every individual rule a separately proven
violation; use actual solver evidence and scope.

## Two records are needed

### 1. Reproducible decision record

Store the exact accepted facts with their evidence and confirmation history,
program and jurisdiction, relevant policy/transaction dates, rule bundle and
source versions, resolved parameters, evaluator version, intermediate
calculations, final result, unsupported/skipped rules and human actions.

Replay the **recorded accepted inputs and policy snapshot** through the
deterministic evaluator. Do not depend on rerunning the LLM to reproduce a case.
Temperature zero does not make a remotely served model or its future version
a reproducible decision engine.

### 2. Auditable AI interaction record

For each relevant model interaction, capture a correlation/decision ID,
authenticated caller and authorized purpose, provider/model version where
available, prompt/template version, bounded context and retrieved source IDs,
tool names/arguments/results, model response, validation results, refusals,
timeouts, retries, acceptance/rejection and subsequent human edits.

Store necessary sensitive content only in an authorized, access-controlled
evidence store; ordinary telemetry should use references/redaction and must
not duplicate unrestricted household data. A hash can detect a changed object
when the original is retained appropriately; a hash alone cannot replay lost
content, prove lawful use or establish who approved it.

Audit the observable inputs, outputs and actions—not claimed access to a
model's hidden chain-of-thought. A model-written rationale is an artifact,
not a substitute for the deterministic trace or source evidence.

Use protected append-only event records with ordered event IDs, actors,
timestamps and versioned transitions. Define correction/supersession, access,
retention and legal-hold policies. If tamper-evidence or signatures are needed,
implement and verify them; a browser JSON download is not that control.
Keep retention program-specific rather than assuming one duration for all data.

## Federal, state and local provenance

Resolve rules from approved authority, not whichever document the model finds
most convincing. A policy bundle should identify program, authority level,
source section, jurisdiction, population/scope, effective/expiration dates,
authorized state option or waiver, approval and supersession history.

Federal baselines, authorized state policy choices and delegated local
procedures have different roles. A state/local rule must not silently override
federal law merely because it is more specific or newer. Conflicting or missing
authority must be surfaced for program/legal review. Local workflow authority
is not automatically authority to change benefit calculations.

USDA's State Options Report confirms that SNAP has state options and waivers,
including some limited to populations/geographies; its historical snapshot is
not a current policy bundle for a case. Select sources using the applicable
policy date as well as the decision date, not just today's date. Preserve the
source snapshot actually used for later audit and appeal.

Do not collapse distinct programs into one generic outcome. For example, the
SNAP processing rule in 7 CFR 273.2 states that denial of another program alone
is not a separate SNAP eligibility determination.

## Government requirements that shape the design

These are examples, not an exhaustive compliance matrix.

- **SNAP confidentiality and records — 7 CFR 272.1(c), (e), (f):** disclosure is
  purpose-restricted; program records are retained for audit/review, generally
  at least three years from origin, with specific exceptions. Do not transmit
  household evidence to an external model merely because it can parse it.
- **SNAP notices and hearings — 7 CFR 273.13 and 273.15:** applicable adverse
  notices must explain the action/reason and hearing rights; hearing records
  and accessible contestable evidence matter. These provisions have exceptions
  and procedure-specific timing, not a generic “AI approved” checkbox.
- **Medicaid case records — 42 CFR 431.17:** the record includes the basis and
  evidence for determinations/adverse actions, notices, verification disposition
  and hearing records; the general retention period is the active case plus
  at least three years, with estate-recovery exceptions.
- **Medicaid verification — 42 CFR 435.952:** reasonably compatible information,
  discrepancy resolution and an opportunity to supply information matter;
  the rule limits adverse action without additional-information procedures and
  proper notice/hearing rights. A model-detected mismatch is not automatic
  authority to deny coverage.
- **Medicaid notices — 42 CFR 431.210:** applicable notices identify the action,
  reasons, supporting regulations and hearing/continuation information.
- **Federal high-impact AI — OMB M-25-21 §4:** for covered uses, requirements
  include predeployment testing, impact assessment, ongoing monitoring,
  appropriate human oversight and remedies/appeals. The memo has scope,
  determinations and waiver provisions; read it in context.
- **NIST AI 600-1:** addresses confabulation, privacy, information integrity and
  human-AI risks, with suggested practices for provenance, evaluation,
  governance, monitoring and incident response.

Check the actual program, state plan/options, current amendments and
implementation/compliance dates with the responsible agency before turning
these examples into production requirements.

## Failure behavior and acceptance checks

The assistant must be optional to the deterministic core. On model outage,
malformed output, missing source or ambiguous jurisdiction/date, return a
bounded unavailable/needs-review state and offer the authorized non-AI path.
“Fail safely” must not mean automatically deny, suspend or delay a person's
benefits because AI is unavailable. Existing program timeliness, continuation,
notice and escalation requirements still apply.

Before production, evaluate at least:

- Wrong jurisdiction/date and stale, withdrawn or conflicting policy sources.
- Fabricated facts/citations, wrong units/pay periods and incomplete evidence.
- Prompt injection in uploaded documents, retrieved text and tool responses.
- Unauthorized tool requests, cross-case/tenant access and stale/concurrent edits.
- Model outage, partial output, retries and duplicate action submission.
- Solver unavailable/UNKNOWN, empty/partial rule coverage and missing parameters.
- Boundary arithmetic, policy effective-date transitions and replay equivalence.
- Explanation fidelity, required notice content, accessible interaction,
  language support, representative user testing and error-rate differences
  across affected populations.
- Independent review of consequential changes, model/source updates,
  monitoring, incident handling, rollback and appeal evidence retrieval.

## What is and is not established in this workspace

The public demos implement deterministic synthetic calculations, workflow
checks, bounded neural experiments and downloadable local records. The rule
router now validates model-selected IDs against an explicit small rule set.
They do **not** implement the protected production ledger, agency authority
resolution, approved model/data contracts or complete appeal/notice system
recommended here. The broader JAWN code has actual solver calls and other
non-solver paths; inspect each entry point rather than inherit its name.
The retained AI experiments are disconnected small-scope research examples;
they do not satisfy the required canonical full-system engine connection
and are not offered as eligibility assistance. The adapted income calculator
is a clearly labeled simulation, not an alternate governing engine for an LLM.

No real household data, production provider integrations, source business-rule
changes or live agency actions were added for this work.

## Primary sources consulted

1. Garcez & Lamb, [Neurosymbolic AI: The 3rd Wave](https://arxiv.org/abs/2012.05876).
2. De Smet & De Raedt, [Defining neurosymbolic AI](https://arxiv.org/abs/2507.11127).
3. NIST, [Generative AI Profile, AI 600-1](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf)
   and [publication/scope](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence).
4. OMB, [M-25-21](https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf).
5. USDA, [SNAP State Options Report](https://www.fna.usda.gov/snap/waivers/state-options-report).
6. eCFR, [7 CFR 272.1](https://www.ecfr.gov/current/title-7/section-272.1),
   [273.2](https://www.ecfr.gov/current/title-7/section-273.2),
   [273.13](https://www.ecfr.gov/current/title-7/section-273.13),
   [273.15](https://www.ecfr.gov/current/title-7/section-273.15).
7. eCFR, [42 CFR 431.17](https://www.ecfr.gov/current/title-42/section-431.17),
   [431.210](https://www.ecfr.gov/current/title-42/section-431.210),
   [435.952](https://www.ecfr.gov/current/title-42/section-435.952).

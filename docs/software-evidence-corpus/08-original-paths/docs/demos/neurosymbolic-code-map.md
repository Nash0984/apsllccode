# Neuro-symbolic meaning: external definition and executed code paths

Reviewed November 12, 2026. This is a bounded code-path assessment extending the
existing capability review, not a new full repository inventory. Repository
findings below are **static inspection of executable statements**, not proof of
a deployed configuration or a passing end-to-end run. Comments, class names,
trace labels and README assertions are not counted as implementation evidence.

## Outside these repositories

Neuro-symbolic AI integrates neural learning/representations with explicit
symbolic knowledge or reasoning. The integration can take different forms:
the important question is which information crosses the boundary and which
operations actually execute on each side. It is not synonymous with an LLM,
an ontology, a deterministic calculator, a database lookup or an SMT solver in
isolation.

Garcez and Lamb's *Neurosymbolic AI: The 3rd Wave*
([2020 survey](https://arxiv.org/abs/2012.05876)) frames the field around neural
learning integrated with symbolic knowledge representation and logical
reasoning. De Smet and De Raedt's
[*Defining neurosymbolic AI*](https://arxiv.org/abs/2507.11127) (2025) explicitly
notes the lack of a generally accepted formal definition, and proposes one in
terms of logical and belief functions. A practical pipeline should therefore
describe its actual coupling rather than imply it implements every formalism
in this field.

Neither source evaluates these repositories. There is no claim of learned
logical inference, differentiable reasoning, joint neural/symbolic training,
scientific novelty or benchmark superiority from the mere use of this term.

## Evidence criteria

For each path inspect:

1. Real provider/runtime calls, not an imported library or named service.
2. Values passed into the next function, including transformations and merges.
3. Executed validation and rejection branches, not desired guarantees.
4. Actual solver construction, asserted constraints and a solver check.
5. Failure, fallback and unavailable branches, including whether they still
   produce something labeled eligible, verified or SAT.
6. Returned and persisted values. A field named proof or legally grounded is
   still just data unless its derivation supports the claimed meaning.

## APS public site

| Path | Executable evidence | Defensible classification |
| --- | --- | --- |
| Policy question → rule | `route.ts` calls `generateContent`, sends curated rule descriptions, parses structured model output, rejects IDs outside selected supported nodes; `PolicyManual.tsx` indexes `STATE_RULES_ONTOLOGY` with the resulting ID | A limited neural-to-explicit-knowledge handoff / loosely coupled hybrid. No logical entailment, application proof or solver. |
| Document → evidence draft | `evaluate.ts` selects one of five own-key prompts, calls the model, validates returned field/value/score structure | Neural extraction/assessment under explicit prompt context. A prompt or schema is not deterministic statutory reasoning. |
| Rule text → SMT-LIB2/JSON draft | `extract-logic.ts` calls the model and parses two strings; no solver call follows | Neural generation of a symbolic representation, **not** executed symbolic verification. |
| Income browser simulation | `snapCalculation.ts` performs numeric tests and arithmetic using FY2026 fixture tables; `workflows.ts` checks role and case state | Rule-based calculation/state machine, no neural inference. |
| QC browser simulation | `workflows.ts` checks evidence/comparison/finding/assembly flags, roles and simulated freshness before transitions | Human-review workflow simulation, not a neural or SMT engine. |

## Income verification source

Revision: [`0e00bf4b95c84a1f46c39fe9ca4471e2c8f2ed7b`](https://github.com/Nash0984/income-verification-screens/tree/0e00bf4b95c84a1f46c39fe9ca4471e2c8f2ed7b).

The inspected main income path resolves an employer record from an in-memory
record map or holds a pay statement for worker confirmation. The case service
passes household facts and selected rules into `calculateSnapBenefit`, then
checks a proposed decision against its returned eligibility and amount.
`calculateSnapBenefit.js` uses arithmetic, comparisons and branch logic, not a
neural call or solver. These demonstrated paths are deterministic; the presence
of separate provider configuration does not make them neural.

## Independent QC platform source

Revision: [`d605b31cdedf801409908c7721b84c933fe98e2f`](https://github.com/Nash0984/qc_platform/tree/d605b31cdedf801409908c7721b84c933fe98e2f).

The inspected workflow calls case-service role/state checks, review tasks,
clearance and transmittal operations. Those are explicit workflow rules.
`second_look_train.ts` separately searches candidate rule tests, measures their
support/precision, applies false-discovery selection and later-period
confirmation, and returns readable learned rules/model-card evidence. That is
learning explicit rule lists; this inspected path does not implement a neural
network merely because it is learned or predictive. The APS QC simulation does
not execute that training path or show invented predictions.

## Integrated JAWN source: stronger machinery, path-specific limits

Revision: [`a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89`](https://github.com/Nash0984/jawnarch/tree/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89).
Paths below are under `artifacts/jawn-iee/source/`.

### Neural facts → explicit rules, but not a solver in this path

[`engine/hybrid/neuroSymbolicGateway.service.ts`](https://github.com/Nash0984/jawnarch/blob/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/engine/hybrid/neuroSymbolicGateway.service.ts#L117-L255)
executes `extractFactsWithNeural`, merges returned facts after household facts,
and calls `rulesEngine.evaluate`. It assigns `proofGenerated: false` and
`decision.source: 'rules_engine'`; no solver call occurs in this method.
When the provider key is missing or extraction fails, it returns locally
derived poverty-level facts instead. Even a trace field named neural can
therefore represent a non-neural fallback.

Following the actual callee
[`api/infrastructure/geminiClass.service.ts`](https://github.com/Nash0984/jawnarch/blob/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/api/infrastructure/geminiClass.service.ts#L70-L116),
`extractFacts` calls `getTextProvider().generateText`, extracts a JSON object and
returns its parsed properties, with fallback on failure. This establishes a
provider-dependent neural-to-rule composition, not legal soundness of the
parsed facts.

### Formal-rule drafting has heuristic validation, not a solver check

[`engine/z3/ruleExtraction.service.ts`](https://github.com/Nash0984/jawnarch/blob/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/engine/z3/ruleExtraction.service.ts)
passes generated logic into `validateZ3Syntax`. The body counts parentheses,
tests the initial shape and checks for operator substrings. The storing path
sets `pending_review` or `draft` from that result. These operations do not
parse all SMT semantics or run Z3. A result called valid in this path must not
be reported as a solver proof.

### Actual Z3 execution does exist elsewhere

[`engine/hybrid/neuroSymbolicEngine/index.ts`](https://github.com/Nash0984/jawnarch/blob/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/engine/hybrid/neuroSymbolicEngine/index.ts#L901-L1007)
calls resolution, rule loading, snapshot, assertion building, verification,
calculation and cross-validation in sequence. `stageVerify` passes assertions
and resolved verification rules to `z3SolverService.verifyCaseEligibility`.
The top-level result selects `pending_review` for UNKNOWN/TIMEOUT/ERROR or a
circuit-breaker bypass. Its `isLegallyGrounded` value is a code-derived flag,
not an independent legal conclusion. That evaluated method's main sequence
does not itself establish a neural provider call.
In `stageVerify`, the `proofChain` map assigns the same global SAT/UNSAT label
to every mapped rule. That is not independent proof of each rule's satisfaction
or violation; do not describe it as individually established solver evidence.

The executable body of
[`engine/z3/z3Solver.service.ts`](https://github.com/Nash0984/jawnarch/blob/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/engine/z3/z3Solver.service.ts#L1410-L1605)
constructs a context and `new ctx.Solver()`, builds constraints, sets a timeout,
awaits `solver.check()` against a deadline, and maps the answer to
SAT/UNSAT/UNKNOWN. This is evidence of an actual solver implementation.
Rule parsing also records skipped constraints; a successful solver result must
be interpreted with rule coverage and fallback metadata, not as universal
policy correctness.

`hybridGateway/index.ts` independently calls that solver service and contains a
branch for `ruleBasedFallback`/error, flagging applicable cases for supervisor
review and returning an unsatisfied symbolic layer. This is branch-specific
implementation evidence, not proof that every entry point/configuration is
fail-closed.

### Two misleading names must not become claims

- [`engine/hybrid/hybridGateway/symbolicLayer.ts`](https://github.com/Nash0984/jawnarch/blob/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/engine/hybrid/hybridGateway/symbolicLayer.ts#L27-L142)
  contains `runZ3IncomeVerification`, but its body checks a 10% discrepancy
  threshold and a 10,000-cent absolute threshold using comparisons, writes a
  record, and labels the Boolean result SAT/UNSAT. No `solver.check()` executes
  in that function. These are implemented threshold checks, not a demonstrated
  Z3 proof or independently validated statutory thresholds.
- [`engine/z3/z3SolverAdapter.ts`](https://github.com/Nash0984/jawnarch/blob/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/engine/z3/z3SolverAdapter.ts)
  really delegates `verifyCaseEligibility` to the solver service, but
  `runBenefitGuardrail` simply returns `eligible: true`, `confidence: 1.0`,
  `guardrailTriggered: false`. That method is not itself an evaluated benefit
  guardrail.

## Implication for the demos

Do not reduce the wider repository to three LLM widgets, but do not upgrade
the public simulations into a live integrated solver product either. Show
which demonstrated steps are neural, which are explicit rules, and where they
actually connect. Keep the larger JAWN architecture distinct from independent
income and QC systems. This review did not execute JAWN's services, connect
providers, test policy completeness or authorize real-data use.

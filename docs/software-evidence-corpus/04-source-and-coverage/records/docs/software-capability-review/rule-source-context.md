# Current formal-rule source context

Use [current branch-following citations](current-jawnarch-sources.md) and the [per-file current register](current-jawnarch-source.json). These findings concern inspected source, not executed behavior, legal correctness or publication approval.

## Two source paths must not be collapsed by export name

`formalEligibilityRules.ts` imports `STATE_ENERGY_AXIOMS` from `sources/seedZ3FormalRules.ts`. The separate `rulesAsCodeSourceRegistry.ts` imports the same export name from `source/engine/policy/governedRules/state-energy-index.ts`. These are distinct source origins. Matching names do not establish identical records or interchangeable lifecycle behavior.

The 78-line energy index was read completely. It concatenates 24 imported groups, including SNAP, Medicaid and TANF as well as LIHEAP. The 144-line LIHEAP/CCDF index likewise concatenates 46 groups and preserves nine separately named second variants. Neither index defines a new evaluator or establishes its child records' correctness. Every imported child remains a separate source occurrence awaiting its own assessment.

## Program-reference normalization preserves unknown authority

The complete `benefitProgramReferences.ts` maps the imported jurisdiction-program corpus and descriptions into a common reference shape. Missing dates, citations and authority metadata stay null; unknown approval is not converted into a draft decision. Validation counts missing evidence and duplicate program codes. This module does not open a database or write rows. Its imported corpus and lifecycle writer require their own assessments.

## Alabama literals show the boundary between a rule and its supplied facts

The complete `al.rules.ts` contains five rule records: three income comparisons, one resource-cap comparison and one lifetime-limit comparison. The resource predicate compares supplied resource cents with `snapApplicableResourceLimitCents`; the dollar figures in its prose are not themselves constants in that predicate. Actual cap selection and unit preparation must be traced in the evaluator rather than inferred from the description.

Four records use an imported fiscal-year date. The child Medicaid record has an explicit 1 February 2026 date and two documentary evidence objects. Those citations and stored digests are provenance declarations, not independent proof of current law or proper runtime application.

The file retains two older `server/...` comment references. The [reference record](alabama-source-reference-gap.json) and current resume ledger distinguish their subsequently inspected counterparts from unproven historical rename lineage. These comment/provenance limitations do not block accessible body assessment and are not claims that an old path exists.

## Large monolithic source: partial analyst validation

All 4,332 lines of `seedZ3FormalRules.ts` were supplied to the focused model reader without truncation, with contact values redacted. Its notes are retained in [the pending assessment](assessments/seed-formal-model-review.json), bound to the exact source hash. They are leads, not completed direct review or a substitute for checking declarations and source wiring.

The retained source copy was checked against the current `Nash0984/jawnarch` `main`-branch per-file identity: 224,344 bytes and SHA-256 `fe143a9c8c74a826569b8547ee47cd93b3ee1af21e72a28d11989ad3b7f04d03`. Selected model findings about the module's data-only role, declaration names, array sections, integer-cent IEVS example, and one constant were checked against the source; adjacent normalization and RAC query code was also inspected. See [the bounded validation record](assessments/seed-formal-source-validation.json).

**Current progress: 20 contextual logical-rule/body assessments, covering 18 formula texts.** Repeated origins of the same logical body share credit; shared arithmetic in different jurisdiction contexts is disclosed separately, not called a new formula. The [body ledger](assessments/rule-body-context.json) preserves the federal and Arizona findings and the completed Alabama body batch. JAWNmono1's normal runner omits the Group D seeder; AL's resource expression is a fixed 275,000-cent cap, while jawnarch's is parameterized. Child-Medicaid expressions differ at 312% versus 146%; both are separate from local calculators and require actual case facts. Neither AL TANF calculator checks month history.

The [runtime supplement](assessments/alabama-runtime-context.json) traces two important boundaries. The canonical RAC loader supplies projection UUIDs as `id`, but the resource resolver suffix-matches logical IDs; approved snapshots preserve those logical IDs instead. The FPL normalizer does not translate AL/AZ-prefixed source program strings to canonical benefit programs. Case-insensitive comparison is not prefix normalization, and neither is an enum prerequisite for discovering source bodies.

**Correction:** the earlier assertion that `(assert true)` was visibly unsupported/skipped was incorrect. The bare-identifier parser accepts the token and calls `ctx.Bool.const('true')`. No solver run establishes the semantics of that named-symbol construction here. Likewise, a matching resource resolver in isolation does not prove that canonical projection IDs reach its suffix branch. These corrections do not change source hashes or imply app repairs.

No active row, direct formal-body-to-calculator invocation, executed test result or legal priority was established. The [mechanical search](assessments/az-tanf-pattern-search.json) earns no body credit. The overall formal-seed and file reviews remain incomplete; the next body is Arkansas's `fr_ar_snap_gross_income_130fpl`.

The separately indexed historical file `generated-artifacts/software-review/seed-z3-formal-assessment.json` (3,680 bytes) remains unavailable. The validated source and retained assessment are related evidence, not replacement copies; no old hash or identity was changed.

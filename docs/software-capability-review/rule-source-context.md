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

The file also retains two older `server/...` comment references. The first, line 21, names a seed source absent at both exact current product-root and repository-root paths. Work [paused at that reference](alabama-source-reference-gap.json); the second reference has not been checked. No similarly named file is presumed equivalent.

## Large monolithic source remains pending analyst validation

All 4,332 lines of `seedZ3FormalRules.ts` were supplied to the focused model reader without truncation, with contact values redacted. Its notes are retained in [the pending assessment](assessments/seed-formal-model-review.json), bound to the exact source hash. They are leads, not completed direct review or a substitute for checking declarations and source wiring.

# Current-branch Nash0984/JAWNmono1 sources

These links follow `Nash0984/JAWNmono1` **main**, not a pinned commit. The observed identity and exact per-file reuse check are recorded in [the current-source register](current-JAWNmono1-source.json). A branch may change later; old evidence is not automatically evidence of later changes.

## S18

[docs/vision/CURRENT-STATE-BRIDGE.md](https://github.com/Nash0984/JAWNmono1/blob/main/docs/vision/CURRENT-STATE-BRIDGE.md#L1-L215)

Earlier current-state and strategy gaps

Scope: direct document inspection.

## S19

[docs/open-standards/rules-format/SPEC.md](https://github.com/Nash0984/JAWNmono1/blob/main/docs/open-standards/rules-format/SPEC.md#L1)

Community-draft rule format and metadata conventions

Scope: selective document inspection; not adoption evidence.

## LIVE-MONO-GROUP-D-SEED

[api/db/seeds/seedMnWiOrWvKyMoLaScAlArZ3Axioms.ts](https://github.com/Nash0984/JAWNmono1/blob/main/api/db/seeds/seedMnWiOrWvKyMoLaScAlArZ3Axioms.ts#L1-L145)

Imports ten state axiom arrays, concatenates them, and exports an async function that upserts each record into formalRules. New records explicitly receive isVerified=true, isValid=true and status=approved; these assignments are not independent verification or approval evidence. Conflict handling targets formalRules.id and updates only z3Logic, description, statutoryCitation and ruleName, leaving the other inserted fields outside the update set. The function was not run and database row presence is unverified. All ten imported source paths exist, but their contents have not been assessed in this pass. This database-writing implementation is not equivalent to the same-named current jawnarch reexport module.

Scope: direct full-file contextual assessment; source only; not executed.

# Policy-reference implementation: current source assessment

## Bottom line

This artifact contains a real publication-management UI and a substantial reference-data service. It is not merely a set of identifiers or a plan. It is also **not currently an available calculation service on the inspected source path**: its Python middleware deliberately pauses business operations. The implementation, dormant defects, historical example and unverified deployment state must remain separate.

Evidence: fifteen complete-file assessments, hashes and inspection boundaries are in the [companion source record](policy-reference-implementation.json). The branch was refreshed as described in the preceding [implementation-flow record](staff-configuration-tenant-flow.json); the observed revision identifies the reviewed bytes, not a historical pin substituted for current source. No source application or source test was run.

**Follow-on source assessment:** [Schema, grants, remaining tests and configuration](policy-reference-schema-tests-config.json) now closes twenty-three further whole-file assessments, including the previously pending authority/migration dependency. The current account below incorporates those findings; the retained earlier session record remains a dated-scope record, not a substitute for this follow-on evidence.

## What is implemented and how it connects

```text
React console
  ├─ lifecycle directory → workflows owned by Portal / QC / IEE / VITA
  └─ authority forms → /jawn-policy-reference-api/authority/*
                         ├─ trusted session → IEE /api/auth/user
                         ├─ product-local roles + assurance + owner checks
                         └─ separate authority connection → publication records

Read-only service connection → publication / revision / locator / snapshot / limits
  → byte and provenance checks → period/overlap validation
  → explicitly dated program/jurisdiction lookup → parameters + provenance

Current HTTP persistence boundary: business routes return 503 before those flows.
```

The [React console](https://github.com/Nash0984/jawnarch/blob/main/artifacts/jawn-policy-reference/source/App.tsx#L33-L131) mounts an [authority workspace](https://github.com/Nash0984/jawnarch/blob/main/artifacts/jawn-policy-reference/source/components/AuthorityWorkspace.tsx#L20-L380), not a household calculator. Forms submit source drafts, publication decisions, appointment activation and role changes. Member lists and visible controls depend on returned roles; server checks remain authoritative.

The [workflow registry](https://github.com/Nash0984/jawnarch/blob/main/artifacts/jawn-policy-reference/source/rules-surface-registry.json#L1-L331) supplies nineteen linked declarations across the owning applications. It is useful evidence of intended relationships, not nineteen independently verified features. Its descriptions, access labels and expected source snippets do not inspect the destination implementations. Machine-contract links do not grant browser access.

The [session/authority layer](https://github.com/Nash0984/jawnarch/blob/main/artifacts/jawn-policy-reference/service/main.py#L255-L621) forwards the existing cookie to a configured IEE identity endpoint and checks product-local role assignments. It does not accept a caller's role header as authority. Curators require AAL2; publication requires AAL3. Owner-only membership changes have further restrictions. A separately keyed operator appointment route and subject/AAL3 activation implement onboarding. This is delegated assurance from the configured identity service, not an independent demonstration of passkey verification.

The [draft/publication handlers](https://github.com/Nash0984/jawnarch/blob/main/artifacts/jawn-policy-reference/service/main.py#L624-L769) retain bounded source bytes and hashes, require separated author/reviewer/publisher identities, check reviewer membership and record decisions transactionally. A supplied reviewer identifier and approval reference are not proof that the reviewer independently signed or performed a review. These handlers do not populate parameter-limit rows; the inspected SQL fixture supplies such rows separately.

The [reader](https://github.com/Nash0984/jawnarch/blob/main/artifacts/jawn-policy-reference/service/main.py#L1105-L1378) uses this artifact's own publication tables, not IEE's `program_parameters`. It verifies retained bytes and provenance, rejects conflicting periods and builds coverage. [Parameter lookup](https://github.com/Nash0984/jawnarch/blob/main/artifacts/jawn-policy-reference/service/main.py#L1659-L1785) requires an explicit historical date and timezone, normalizes program/jurisdiction case without requiring enums, requires explicit non-US coverage and overlays jurisdiction values on federal values. This is reference lookup, not a determination of benefit eligibility or tax liability.

## Execution and readiness limits

1. **Deliberate hard pause.** [The source constant, lifespan and middleware](https://github.com/Nash0984/jawnarch/blob/main/artifacts/jawn-policy-reference/service/main.py#L56-L252) prevent business-route use and database warmup. Environment settings do not silently unpause it. Documentation and process liveness remain accessible. This differs from IEE's separately assessed real development API and paused package-start choice.
2. **Dormant preflight defect.** [The database preflight](https://github.com/Nash0984/jawnarch/blob/main/artifacts/jawn-policy-reference/service/main.py#L1049-L1086) binds `role` but passes unbound `runtime_role`. Static name inspection confirms the missing binding. If ordinary unpaused execution reaches it, this fails before the catalog helper and is classified as a dependency error. No source fix or execution was authorized.
3. **Read-only and writer authority differ.** The reader has extensive connection, schema, privilege, RLS and provenance checks. The separate writer connection does not receive that same preflight in this module. [Actual baseline grants](https://github.com/Nash0984/jawnarch/blob/main/artifacts/jawn-policy-reference/service/migrations/001_jawn_policy_reference.sql#L273-L359) give it source/publication/authority writes, but not parameter-limit writes. Runtime RLS read predicates allow all reference rows; approved-only filtering is in the application queries. Snapshot immutability is implemented by [the second migration](https://github.com/Nash0984/jawnarch/blob/main/artifacts/jawn-policy-reference/service/migrations/002_policy_publication_provenance.sql#L171-L198), while authority can update audit records. Do not call the whole audit stream immutable.
4. **Period containment has a conditional hole.** Validation permits a limit with no expiry under an expiring revision; later selection checks the limit's dates. Whether an installed row exercises this shape is unknown. Separately, readiness requires a current revision per represented publication, so historical-date support is not unconditional access to expired-only publications.
5. **UI feedback can misdiagnose the pause.** Identity-fetch failures are presented as sign-in failures; POST handling expects a string error although paused responses use structured detail. No browser result is claimed.
6. **Packaging paths differ.** The [artifact configuration](https://github.com/Nash0984/jawnarch/blob/main/artifacts/jawn-policy-reference/.replit-artifact/artifact.toml#L9-L52) runs separate repository-based UI/API services. The [standalone container recipe](https://github.com/Nash0984/jawnarch/blob/main/artifacts/jawn-policy-reference/service/Dockerfile#L14-L36) copies only `main.py` and requirements, omitting its required support modules and repository/governance layout. That recipe does not package the current service; this is not a claim that the separate artifact launch was tried or failed.

## Historical data and test evidence

The [fixture](https://github.com/Nash0984/jawnarch/blob/main/artifacts/jawn-policy-reference/service/fixtures/approved_snap_fy2026.sql#L1-L205) declares three SNAP/US amounts for the period ending **1 October 2026, exclusive**. It is not current FY2027 coverage. The [release record](https://github.com/Nash0984/jawnarch/blob/main/governance/policy-reference-publication-release.json#L1-L76) records September approval/checks, not checks performed by this assessment.

Safe extraction confirmed that the fixture's retained HTML is 1,803 bytes and matches its declared SHA-256 and release metadata. Those HTML bytes contain none of the three numerical limit strings. This supports retained-byte integrity, **not numerical derivation from the retained extract or independent legal validation**.

[Publication-gate tests](https://github.com/Nash0984/jawnarch/blob/main/artifacts/jawn-policy-reference/service/test_publication_review_gates.py#L1-L102) inspect separation, reviewer membership and missing evidence using mocked authority/database calls; one HTTP case explicitly disables the pause. [Fixture tests](https://github.com/Nash0984/jawnarch/blob/main/artifacts/jawn-policy-reference/service/test_publication_fixture.py#L1-L55) assert digest agreement and specified source values. They were read, not executed, and do not prove live publishing, current agency connectivity or legal accuracy.

The [remaining service-test module](https://github.com/Nash0984/jawnarch/blob/main/artifacts/jawn-policy-reference/service/test_main.py#L1-L937) has now also been read in full. It covers data/URL/date/provenance/expiry/authorization behavior, including lowercase codes, but relies heavily on fake data and connections. Its successful warmup test replaces the implementation; its preflight entry test fails at connection setup. It therefore does not cover the successful-connection path containing the unbound name. Routing tests deliberately skip warmup. None was executed.

The [migration runner](https://github.com/Nash0984/jawnarch/blob/main/artifacts/jawn-policy-reference/scripts/migrate.py#L67-L112) commits each migration and records/checks its stem, not its current source hash. It cannot prove an older installed baseline matches today's modified SQL. The synthetic rehearsal fixture is separate from the expired approved example and is not statutory evidence.

## Scope and next assessment

The current inventory's non-primitive artifact files now have retained body assessments, including migrations/authority grants, service tests and configuration. Reusable `source/components/ui` bodies remain pending, **not silently excluded** or credited from their generator configuration. The wider application, version, archive, catalogue and whole-body assessment remains required. This record authorizes no website claim, demo selection, deployment or source-code repair.

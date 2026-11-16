The `ExParteRenewalService` (L159) implements an automated renewal lifecycle for programs including SNAP, Medicaid, TANF, and LIHEAP (L16-L20) based on H.R.1 and IEE standards.

### Core Workflow and Capabilities
- **Batch Processing**: `processExParteRenewals` (L163) processes a batch of cases nearing their certification expiration (default 60 days, L167). It mandates a minimum 10-day notice period per 7 CFR 273.13 (L170).
- **Data Verification**: Uses `verifyDataSources` (L1087) and `resolveIncomeHierarchy` (L859) to check sources (MAGI, SNAP wage, SSA). If required sources are not 'live', it defaults to 'pending_review' (L154, L477).
- **Hierarchy Resolution**: Income is resolved via: `MAGI (federal_data_hub)` > `SNAP wage database` > `SSA wage record` > `Reported income` (L848-L852).
- **CHIP Partitioning**: `partitionByProgramCode` (L998) separates CHIP-eligible members from SNAP/Medicaid members (based on age <19) to ensure accurate household trace compliance with 42 CFR 457.10 (L291-L293).
- **Eligibility Engine**: Uses `verifyEligibilityViaZ3` (L1465) to run formal determinations via the `eligibilityEngineFacade`.

### Safeguards and Procedural Protections
- **IEVS Cross-Match**: Runs a cross-match against federal IEVS records (L786). A >10% income discrepancy or adverse finding blocks automated approval and triggers a manual review (L370, L401, L443).
- **Due Process**: Required notices (NOMI/ADVERSE_ACTION) and fair hearing rights are integrated (L39, L131, L484).
- **NOMI Invariant ("The Shield")**: `assertNomiDelivered` (L1991) acts as a hard gate for denials, ensuring a Notice of Missed Interview was delivered ≥10 days prior (L2017). If violated, the case is routed to `pending_notice` (L2049).
- **Auditability**: All decisions are recorded via `persistRenewalLog` (L1719) and `createAuditLog` (L1744).

### External Dependencies
- **Data Sources**: Relies on `fdshAdapterService` (L59) and `ievsCrossMatchAdapter` (L64).
- **Persistence**: Uses `drizzle-orm` (L36) for database interaction (cases, households, auditLogs, noticeLogs).
- **Configuration**: `getConfigForProgram` (L1537) fetches program-specific logic from the `ex_parte_renewal_configs` database table.

### Explicit Stub Behavior
- **VERIFICATION_STUB_MODE**: Verification is checked at runtime rather than module load to support test stubs (L155, L1222).
- **Stub Fallback**: If a data source is unconfigured, it returns a stub response (L1253, L1436), preventing the pipeline from failing, but blocking auto-renewal (L473).
- **Logging**: Stub queries are explicitly logged, and income values are redacted to comply with IRS Pub 1075 §4.2 (L888, L920, L951, L975).

### Missing Context
- The provided code contains truncated content indicated by standard file limits (implied by the `[... middle omitted ...]` warnings in the prompt structure, though not explicitly present in the provided file content lines, the code itself is a complete class definition). The content is complete for the `ExParteRenewalService` class.
The provided source code implements a standalone VITA tax engine, e-file submission workflow, and benefits referral service with the following capabilities and constraints:

### Tax Computation and Filing Lifecycle
*   **Tax Calculation:** The `PolicyEngineTaxCalculationService` performs deterministic federal tax calculations using a local `vitaTaxRulesEngine` [L133, L170]. External HTTP integration is explicitly removed, and the service throws errors for unsupported jurisdictions (only Maryland 'MD' is supported) or filing statuses like 'qualifying_widow' [L5-L8, L136-L147].
*   **Tax Credit Verification:** The `neuroSymbolicHybridGateway` provides local, rule-based verification for credits (EITC, CTC, AOC) against statutory bounds [L300-L307]. It explicitly rejects network calls, AI, or Z3 solvers [L306, L347-L355].
*   **E-File Generation:** The `Form1040XmlGenerator` produces IRS MeF schema-compliant XML [L501]. It includes structural validation for taxpayer/spouse personal info, SSNs, and direct deposit details [L642-L738].
*   **Submission Workflow:** `EFileQueueService` manages the e-file state machine (`draft` → `ready` → `queued` → `transmitted` → `accepted`/`rejected`) [L1309-L1314]. It utilizes row-level locking via PostgreSQL advisory locks to prevent concurrent transmission [L1708-L1709].

### Capabilities and Inputs/Outputs
*   **Document Extraction:** Automated document AI is disabled; `taxDocumentExtractionService` returns a `review_required` status, requiring manual data entry by a qualified preparer [L1193-L1196, L1251].
*   **Inputs:** `TaxHouseholdInput` accepts demographic data, dependents, various income streams (W-2, 1099, interest, etc.), and deductions [L21-L83].
*   **Outputs:** `TaxCalculationResult` provides comprehensive tax totals, credit breakdowns, and refund/owed amounts [L86-L115].

### External Dependencies and Safeguards
*   **Configuration:** The system requires specific production credentials (EFIN, MeF API) not present in the code [L514-L519]. The `ieeBenefitScreeningReferral.service` requires an environment-defined `JAWN_IEE_BENEFIT_REFERRAL_URL` and a secret for HMAC signing [L3143-L3144].
*   **Safeguards:**
    *   **Retention:** `retentionService` implements 7-year tax record retention with a sweep mechanism that respects `legalHold` and requires explicit coordinator approval for purging [L2865-L2870, L3015].
    *   **Audit Logging:** Every administrative action in the operations routes (sponsors, sites, volunteers, certifications) is recorded via `recordAudit` or `recordRequiredDenialAudit` [L2462, L2835].
    *   **Consent:** Benefits referrals are strictly bound to valid, non-revoked taxpayer consent records [L3386-L3407].
    *   **Separation of Duties:** `queueForTransmission` requires verified signature, preparer attestation, and quality review [L1712, L1775].

### Explicit Stub/Disabled Behavior
*   **Benefits Estimation:** The `calculateCombinedBenefitsTax` method flags benefit estimation as unavailable and returns a tax-only result with zeroed-out benefits [L233, L242].
*   **Placeholder XML:** `EFileQueueService` contains placeholder XML generation methods for Form 1040 and 502, noted for future implementation [L2313, L2344].
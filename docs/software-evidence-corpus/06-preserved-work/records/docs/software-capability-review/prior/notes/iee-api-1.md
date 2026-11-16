Based on the provided source index, the functional capability families and their associated repository-relative file paths are categorized below. Note: The source content provided was truncated during serialization.

### Functional Capability Families

**1. IEE API (Core Eligibility & Determination)**
*   **Eligibility & Screening:** `artifacts/jawn-iee/source/api/routes/eligibility.routes.ts`, `artifacts/jawn-iee/source/api/routes/eligibilityCheck.routes.ts`, `artifacts/jawn-iee/source/api/routes/publicScreening.routes.ts`, `artifacts/jawn-iee/source/api/routes/screener.routes.ts`
*   **Case Determinations:** `artifacts/jawn-iee/source/api/routes/eligibilityDeterminations.routes.ts`, `artifacts/jawn-iee/source/api/routes/caseDataContract.routes.ts`
*   **Rule Engine/Policy:** `artifacts/jawn-iee/source/api/routes/zenRuleEngine.routes.ts`, `artifacts/jawn-iee/source/api/routes/rulesAsCode.routes.ts`, `artifacts/jawn-iee/source/api/routes/policyManual.routes.ts`

**2. Administrative Routes (Platform Management)**
*   **Tenant & Jurisdiction Config:** `artifacts/jawn-iee/source/api/routes/adminJurisdictionConfig.routes.ts`, `artifacts/jawn-iee/source/api/routes/adminTenantAiConfigs.routes.ts`, `artifacts/jawn-iee/source/api/routes/adminTenantReadiness.routes.ts`, `artifacts/jawn-iee/source/api/routes/platformConfig.routes.ts`
*   **Security & Audit:** `artifacts/jawn-iee/source/api/routes/adminSecurityPosture.routes.ts`, `artifacts/jawn-iee/source/api/routes/audit.routes.ts`, `artifacts/jawn-iee/source/api/routes/casework/auditLogs.routes.ts`, `artifacts/jawn-iee/source/api/routes/securityExceptions.routes.ts`
*   **System & Governance:** `artifacts/jawn-iee/source/api/routes/adminSchemaGraph.routes.ts`, `artifacts/jawn-iee/source/api/routes/dataGovernance.routes.ts`, `artifacts/jawn-iee/source/api/routes/system.routes.ts`

**3. Persistence & Casework**
*   **Case Management:** `artifacts/jawn-iee/source/api/routes/casework/cases/caseCore.routes.ts`, `artifacts/jawn-iee/source/api/routes/casework/cases/caseMutations.routes.ts`, `artifacts/jawn-iee/source/api/routes/casework/cases/caseDetail.routes.ts`
*   **Document Management:** `artifacts/jawn-iee/source/api/routes/documents/documents.routes.ts`, `artifacts/jawn-iee/source/api/routes/documents/caseDocuments.routes.ts`, `artifacts/jawn-iee/source/api/routes/documents/intelligentUpload.routes.ts`
*   **Persistence Layers (Shared):** `artifacts/jawn-iee/source/api/shared/base.repository.ts`, `artifacts/jawn-iee/source/api/startup/operationalDatabaseGuard.ts`

### UI/Source Declarations & Testing
*   **UI Declarations:** Documentation and labels are frequently embedded in files via `@apiDoc` comments (e.g., `artifacts/jawn-iee/source/api/routes/apiDocs.routes.ts`, `artifacts/jawn-iee/source/api/routes/casework/applicationProgress.routes.ts`).
*   **Tests:** Every major functional family has associated contract/integration tests (e.g., `artifacts/jawn-iee/source/api/routes/caseDataContract.routes.integration.test.ts`, `artifacts/jawn-iee/source/api/routes/eligibility.routes.integration.test.ts`).

### Constraints and Unknowns
*   **Fail-Closed Logic:** Many routes (e.g., `adminJurisdictionConfig.routes.ts` [L6, L8], `eligibility.routes.ts` [L1392]) strictly fail-closed when RLS context or specific configurations are missing.
*   **Synthetic Data:** Several routes (e.g., `caseloadTwin.routes.ts` [L574], `ml.routes.ts` [L2435]) rely on placeholders or synthetic generation when production data is unavailable.
*   **Configuration Dependency:** Dependencies like `AV_SCAN_URL` [L89-90] or `DOCASSEMBLE_WEBHOOK_SECRET` [L1108] define the availability of subsystems; if not set, these remain non-functional.
*   **Data Availability:** Multiple services (e.g., `policyManual.routes.ts` [L2854]) explicitly state that AI or retrieval engines are unavailable and require manual fallback or intervention.
This analysis covers the "Standalone quality-control artifact" (jawn_qc) based on the provided source index.

### 1. Functional Capability Families

#### **A. Audit & Quality-Control (QC) Verification**
*   **Capability:** Automated state-agency SNAP/programmatic quality control and compliance verification.
*   **Source Paths:** `source/api/qcEvaluator.ts` [L373], `source/routes/qc.routes.ts` [L1722], `source/routes/crossCheck.routes.ts` [L1695].
*   **Evidence:**
    *   **Code Signature:** `evaluateCase` [L400], `crossCheckRouter` [L257, L1696].
    *   **Test Definition:** `tests/integration/predict.livedb.integration.test.ts` [L2219], `tests/unit/qcEvaluator.snap.abawd.test.ts` [L2901].

#### **B. Machine Learning (ML) & Predictive Analytics**
*   **Capability:** Administrative churn indexing, error rate forecasting, drift detection, and fairness analysis.
*   **Source Paths:** `source/ml/administrativeChurnIndex.service.ts` [L791], `source/ml/driftDetection.service.ts` [L938], `source/ml/fairnessAnalysis.service.ts` [L984], `source/ml/forecasting.service.ts` [L1069].
*   **Evidence:**
    *   **Code Signature:** `computeAdministrativeChurnIndex` [L809], `runDriftDetection` [L949], `runFairnessAnalysis` [L1009].
    *   **Test Definition:** `tests/unit/administrativeChurnIndex.test.ts` [L2471], `tests/integration/predict.drift.smoke.test.ts` [L2206].

#### **C. Corrective Action Plans (CAP)**
*   **Capability:** Management and workflow for program corrective action plans.
*   **Source Paths:** `source/services/correctiveActionPlan.service.ts` [L1858], `source/routes/cap.routes.ts` [L1691], `source/pages/CorrectiveActionPlansPage.tsx` [L1452].
*   **Evidence:**
    *   **Code Signature:** `correctiveActionPlanService` [L1868], `capRouter` [L1692].
    *   **UI Route:** `/api/cap` [L1683].
    *   **Test Definition:** `tests/unit/cap.routes.mutations.test.ts` [L2515].

#### **D. Data Ingestion & Normalization**
*   **Capability:** Intake of agency case data (CSV, REST) into standardized internal schemas.
*   **Source Paths:** `source/adapters/CsvBatchAdapter.ts` [L312], `source/adapters/GenericRestAdapter.ts` [L318], `source/services/ingestion.service.ts` [L1870].
*   **Evidence:**
    *   **Code Signature:** `CsvBatchAdapter` [L314], `GenericRestAdapter` [L319], `qcIngestionService` [L1874].
    *   **Test Definition:** `tests/integration/adapterPipeline.integration.test.ts` [L2087].

#### **E. Model Governance & Administration**
*   **Capability:** Lifecycle management, approval events, and versioning of machine learning models.
*   **Source Paths:** `source/pages/ModelGovernancePage.tsx` [L1499], `source/services/qcModelConfig.service.ts` [L1945], `source/routes/admin.routes.ts` [L1624].
*   **Evidence:**
    *   **Code Signature:** `ModelGovernancePage` [L1507], `qcModelConfigService` [L1957].
    *   **UI Route:** `/admin/model-governance` [L310].
    *   **Test Definition:** `tests/unit/adminModelGovernance.routes.test.ts` [L2416].

---

### 2. Constraints, Synthetic Behavior, and Absent Evidence

*   **Mock/Synthetic Behavior:**
    *   Many tests (`tests/integration/adapterPipeline.integration.test.ts`) use `vi.mock` for `PolicyControlDb` and API clients to simulate production environments without live connections [L2116-L2119].
    *   The `vitest.config.ts` and `playwright.config.ts` setup defines synthetic test environments.
    *   `source/routes/health.handler.ts` [L1701] and `tests/integration/health.methodologyNote.test.ts` [L2123] demonstrate checking for required documentation phrases in a simulated environment.
*   **Constraints:**
    *   The `persistencePausedServer.mjs` [L285] indicates a "paused" state where reads and writes are unavailable [L177, L146, L286, L3160].
    *   Fail-closed behavior is enforced across API routes and ML evaluations (e.g., `UnsupportedProgramError` [L271], `CaseDataContractUnavailableError` [L671]).
    *   Security is enforced via RLS (Row Level Security) and auth gates checked at startup [L657, L2108-L2110, L2341].
*   **Absent Evidence:**
    *   No implementation of the "white-label ingestion capability" is advertised in the UI/manifest [L2549].
    *   Actual production database connectivity is strictly controlled by environment-specific config files (`artifacts/jawn-quality-control/.replit-artifact/artifact.toml`) and is absent from unit/integration tests [L3-L37].
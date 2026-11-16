The provided repository index defines functional capabilities through services, schemas, and analytical reporting tools. Below are the capability families identified, their associated files, and relevant constraints.

### 1. IEE Casework & Program Implementations
These files manage logic for program-specific eligibility, error prediction, and casework evaluation.
*   **SNAP:** `artifacts/jawn-iee/source/quality-control/prediction/snapErrorPrediction.service.ts` [L162], `artifacts/jawn-iee/source/quality-control/prediction/snapQcEligibilitySignal.ts` [L192], `artifacts/jawn-iee/source/quality-control/prediction/snapQcFeatureVector.ts` [L197], `artifacts/jawn-iee/source/quality-control/prediction/snapQcTrees.ts` [L214]
*   **TANF:** `artifacts/jawn-iee/source/quality-control/prediction/tanfErrorPrediction.service.ts` [L229]
*   **SSI:** `artifacts/jawn-iee/source/quality-control/prediction/ssiErrorPrediction.service.ts` [L221]
*   **Section 8/SEBT:** `artifacts/jawn-iee/source/quality-control/prediction/section8ErrorPrediction.service.ts` [L155], `artifacts/jawn-iee/source/quality-control/prediction/sebtErrorPrediction.service.ts` [L149]
*   **VITA:** `artifacts/jawn-iee/source/quality-control/prediction/vitaErrorPrediction.service.ts` [L245]
*   **WIC:** `artifacts/jawn-iee/source/quality-control/prediction/wicErrorPrediction.service.ts` [L257]
*   **Cross-Enrollment:** `artifacts/jawn-iee/source/quality-control/prediction/schema/eligibilityEngineEvaluation.schema.ts` [L59] (specifically `crossEnrollmentOpportunities` at [L90])

### 2. Tax, Analytics, and Reporting
These files handle performance metrics, statistical compliance, and audit logging.
*   **Statistical Reporting (FNS 810/811):** `artifacts/jawn-iee/source/quality-control/review/qcStatisticalReport.service.ts` [L298], `artifacts/jawn-iee/source/quality-control/review/qcReportSerializer.ts` [L294]
*   **ML/Analytics Platform:** `artifacts/jawn-iee/source/quality-control/prediction/schema/mlPlatform.schema.ts` [L100] (covers model performance, drift checks, and predictive profiles)
*   **Audit/Logging:** `artifacts/jawn-iee/source/quality-control/prediction/schema/ai.schema.ts` [L46] (covers `transactionLogs` and `hybridGatewayAuditLogs`)

### 3. Capability Evidence & Test Declarations
*   **Parity/Determinism Testing:** `artifacts/jawn-iee/source/quality-control/qcCapabilityParityOutcomes.ts` [L276], `artifacts/jawn-iee/source/quality-control/qcModelParityOutcomes.ts` [L286], `artifacts/jawn-iee/source/quality-control/thinWrapperParity.evaluator.test.ts` [L241]
*   **Policy Thresholds:** `artifacts/jawn-iee/source/quality-control/prediction/qcThresholds.loader.ts` [L17], `artifacts/jawn-iee/source/quality-control/prediction/qcThresholds.policy-parameters.test.ts` [L30]
*   **Role-Based Access (Documentation/Config):** `artifacts/jawn-iee/source/quality-control/review/roleProgramAccess.service.ts` [L309]

### 4. Constraints and Unknowns
*   **Prediction Availability:** Many services implement a `predictionStatus` flag (e.g., `available` | `unavailable`) [L14, L179, L238, L254]. A status of `unavailable` is a functional output and does not imply an error, but rather a lack of data or model coverage [L15, L180].
*   **Implementation Status:** Presence in a schema file (e.g., `pgTable`) indicates database structure, but does not guarantee the existence of active business logic for that table [L47, L60].
*   **Testing vs. Behavior:** Files like `qcCapabilityParityOutcomes.test.ts` [L272] serve as contract tests; they confirm the current implementation of logic but should not be conflated with the underlying business services.
*   **Data Completeness:** The provided index contains truncation notes (e.g., [L95, L195]), meaning some schema definitions and enumeration values for program-specific logic may be incomplete.
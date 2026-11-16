The provided source code implements Standalone QC ingestion, evaluation, corrective action planning, and churn forecasting services.

### Standalone QC Ingestion and Evaluation
*   **Ingestion Pipeline:** Handled by `QcIngestionService` [L48]. Capabilities include single case ingestion (`ingestSingleCase`) [L52-L96], batch ingestion from an adapter (`ingestCases`) [L101-L177], and ingestion from CSV strings (`ingestCsvString`) [L186-L210].
*   **Workflow:** Ingestion involves detecting the tenant's adapter [L57, L107, L195], fetching raw case data [L58, L114], normalizing data [L7-L8], and running QC evaluation via `evaluateCaseWithCurrentParameters` [L62, L121, L250].
*   **Input/Output:** Ingestion inputs include `tenantId`, `caseId` (or CSV content). Outputs are `IngestionResult` objects containing parsed and failed records [L38-L46].
*   **Evaluation:** `evaluateCase` processes submissions against program-specific rules (e.g., SNAP, TANF, WIC, SSI, CCDF) [L3108-L3232]. It generates a `QcResult` [L4070] containing flags, a proof trace (with SHA-256 audit hash) [L4231-L4238], and error predictions [L4241-L4247].
*   **Safeguards:** `evaluateCaseWithCurrentParameters` enforces a model executable check [L4286] and handles `QC_POLICY_PARAMETERS_UNAVAILABLE` errors by routing to manual review [L4298, L4335].

### Corrective Action Planning (CAP)
*   **Regulatory Basis:** Implements 7 CFR § 275.16 and NIST-800-53 controls [L313-L315].
*   **Capabilities:** 
    *   **Auto-flagging:** Checks error rates against `FNS_ERROR_RATE_THRESHOLD` (0.06) and automatically creates draft CAPs [L514-L582].
    *   **Export:** Generates XML submissions for FNS, including HMAC-SHA256 integrity signatures [L857-L894].
    *   **Administration:** Lifecycle management including creating, listing, updating status (submitted, approved), closing, and adding action items [L584-L855].
*   **Workflow:** Relies on `PolicyControlDb` for persistence [L329].

### Forecasting Service
*   **Capabilities:** Provides time-series forecasting for caseload, error rates, and backlogs [L5066].
*   **Algorithms:** Uses exponential smoothing (`exponentialSmoothing`) [L5127] and linear regression (`linearRegressionForecast`) [L5136] with seasonal adjustments [L5290].
*   **Integration:** Aggregates and stores forecasts in `analyticsAggregations` [L5309-L5315].

### Administrative Churn Index (ACI)
*   **Purpose:** Predicts "why" a household churns [L4364].
*   **Subscales (Weights):** 
    *   Historical Churn (0.3) [L4844]
    *   Administrative Event Burden (0.25) [L4848]
    *   FPL Cliff Proximity (0.2) [L4852]
    *   Outreach Non-Response (0.15) [L4856]
    *   Cross-Program Isolation (0.1) [L4860]
*   **Workflow:** Aggregates subscale scores to compute a composite ACI score and classifies churn type (`administrative`, `cliff_effect`, `life_event_driven`, `uncertain`, `low_risk`) [L4871-L4925].

### External Dependencies & Configuration
*   **Database:** Uses `drizzle-orm` and a custom `PolicyControlDb` [L329, L4400].
*   **Integration:** Relies on `jawnApiCaseContract` [L4404, L5077] and external model registry `QC_MODEL_IDENTITIES` [L5598-L5652].
*   **Disabled/Stub Behavior:** `evaluateLiheap` is explicitly unimplemented, throwing a `QC_POLICY_PARAMETERS_UNAVAILABLE` error [L3603-L3606].
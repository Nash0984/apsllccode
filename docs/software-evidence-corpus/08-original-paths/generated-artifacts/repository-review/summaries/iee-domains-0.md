The repository contains functional capabilities across IEE casework, program implementation, tax/analytics, and quality control. Below are the capability families with file paths and context.

### 1. IEE Casework Capabilities
*   **Case Management & Lifecycle:** Manages applications, households, transitions, and ownership [L3-L14, L16-L19, L41-L42, L141-L153, L333-L334, L356-L371, L415-L418, L434-L439].
*   **Hearings & Appeals:** Manages fair hearing intake, compliance, continuances, and interpreters [L14, L1012-L1083, L848-L892].
*   **Cross-Enrollment & Routing:** Triggers and routes between programs [L58-L139, L79-L83, L85-L98].
*   **Documentation & Evidence:** Links documents, manages screening, and performs verification [L16-L19, L184-L190, L192-L210].
*   **Idempotency & Auditing:** Manages submission contracts and audit trails [L21-L26, L28-L46].

### 2. Program Implementations
*   **ACA Marketplace:** SBM adapters, APTC estimation, and plan search [L1263-L1272, L1274-L1310, L1311-L1488, L1490-L1504].
*   **Medicaid/CHIP:** Rules engine, MCO encounters, MAGI calculation, and foster care triggers [L1268-L1270, L1665-L1796, L1797-L1816].
*   **SNAP:** Rules engine, ABAWD verification, and benefit configuration [L1271-L1272, L1910-L1979, L2007-L2062].
*   **TANF:** Rules and benefit configuration [L2089-L2121].
*   **SSI:** Rules and configuration [L2060-L2088].
*   **Lifeline:** Application processing and eligibility [L1265, L1587-L1616].
*   **LIHEAP:** Energy rules and ET program management [L1266-L1267, L1618-L1663].
*   **VITA/Tax:** Federal/State tax return generation, XML/PDF builds, and tax calculations [L1273, L2123-L2469].

### 3. Analytics & Quality Control
*   **Predictive Analytics:** Churn prediction, risk scoring, and drift detection [L2601-L2638, L2639-L2676, L2688-L2726, L2929-L2940].
*   **Performance Reporting:** Accuracy reports, outcome labeling, and fairness analysis [L3046-L3054, L3063-L3070, L2734-L2770].
*   **CAP/Compliance:** Corrective Action Plan management and monitoring [L2477-L2504].
*   **Synthetic Data:** Caseload simulation and environment testing [L220-L244, L750-L774].

### Evidence/Declaration Labels
*   **Documentation:** `INDEX.md` and `README.md` files describe subdirectories [L3, L1260, L1274, L1587, L1618, L1675, L1889, L1910, L2060, L2089, L2123].
*   **Source:** Service and repository files implementing business logic [L16, L28, L48, L58, L155, L1085, L2084, L2188].
*   **Tests:** Files suffixed with `.test.ts` (e.g., `applicationSubmission.idempotency.contract.test.ts`, `caseOwnership.service.test.ts`) [L21, L420, L511, L522, L679, L1505, L1557].
*   **UI/Schema:** Schema definitions (`pgTable` declarations) and DTOs [L732-L847, L848-L884, L894-L904, L938-L958, L1953-L2006].

### Constraints & Unknowns
*   **Fail-Closed Mandate:** Many services (e.g., `BenefitsCrossEnrollmentService`, `CrossEnrollmentTriggerService`, `ImmigrationScreenerService`) are explicitly designed to "fail-closed" on database unavailability or missing configuration [L74-L77, L136-L139, L199-L202, L440, L463-L466, L487-L489, L659-L663, L777-L780, L1777-L1780, L1806-L1809].
*   **Stub Patterns:** Several services (ACA, MCO, VITA) return "stubs" or "placeholders" when environment variables (e.g., `SLCSP_API_URL`, `MCO_DIRECTORY_API_URL`) are not configured [L1291-L1293, L1318-L1319, L1767-L1769].
*   **Synthetic Data:** Predictive models and simulations use synthetic data for production-representative testing; some explicitly warn that results should not be used as official eligibility evidence [L99-L103, L240-L244, L976-L979, L1193-L1195, L1794-L1796].
*   **Not Implemented/Legacy:** Some services include placeholders, manual review fallbacks, or mention task numbers indicating ongoing implementation [L43-L46, L202, L209-L210, L644].
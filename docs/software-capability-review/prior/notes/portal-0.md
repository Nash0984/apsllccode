This capability catalogue extracts business workflows and functional domains from the JAWN browser portal code index.

### 1. Functional Domain: Applicant & Public Services
*   **Public Portal & Program Discovery:** Public landing [L442], program screening [L447], and eligibility/benefits finder [L1189].
*   **Benefits Application Workflow:** SNAP [L451], Medicaid [L454], TANF [L457], Energy/OHEP/LIHEAP [L459-L462], CHIP [L465], WIC [L467], and Summer EBT [L836]. Includes multi-benefit submissions [L1355].
*   **Identity & Onboarding:** Authentication via Clerk [L43], MFA [L1168], and user welcome tour [L1585].
*   **Self-Service Management:** Document uploading [L2033], status tracking [L2222], and VITA site locator [L2372].

### 2. Functional Domain: Eligibility Worker & Case Management
*   **Case Handling:** Case data grids [L1216], case record management [L1927], and case delegation [L2522].
*   **Eligibility Verification:** Income [L1001], deductions [L2001], categorical eligibility [L1936], ABAWD status [L1140], and wage evidence (SWICA integration) [L3139].
*   **Integration Checks:** IEVS cross-matches [L2944], CSEA match reviews [L2887], and health exchange logs [L2927].
*   **Program-Specific Administration:** CCDF [L2808], Philadelphia-specific programs (BSRP/UESF/Tax Freeze) [L3039], and appeal contestability panels [L2728].

### 3. Functional Domain: Quality Control (QC) & Compliance
*   **QC Review Workflow:** QC supervisor dashboards [L1391], risk attribution panels [L1406], and sample review workflows [L2531].
*   **Audit & Explainability:** Automated audit trails [L729], regression tree deep-linking for decision logic [L1235], Z3-solver based verification [L1425], and fairness analysis [L1693].
*   **Policy Governance:** Decision table authoring [L1307, L3396], manual policy ebooks [L2226], and citation resolution [L407].

### 4. Functional Domain: Admin & Operational Support
*   **Platform Configuration:** Jurisdiction and agency settings [L550], feature flag/mode toggles [L1470], and RBAC (Role-Based Access Control) user history [L2423].
*   **Operational Monitoring:** System status dashboards [L1526, L1994], integration status streaming [L1662], and performance metric tracking [L3306].

### 5. Cross-Cutting Capabilities
*   **Chat & Intelligent Copilot:** Unified chat surface [L2582], copilot drawer [L1954], and policy chat assistance [L2207].
*   **Communication & Support:** Notification systems [L2171], phone call indicators [L2198], warm handoffs for community navigators [L2641], and language selectors [L2139].
*   **Accessibility & Security:** A11y tests [L43, L1461, L1585], secure loaders [L2313], and Turnstile security challenges [L2350].

### Note on Verification & Stubbing
*   **Synthetic/Stubbed Data:** State adapters [L2409] and SWICA status panels [L2415] return synthetic data. Certain UI components, such as `StubBadge` [L3275] and `FeatureNotYetActive` [L2078], mark non-production functionality.
*   **Mock Verification:** Unit tests for features like the `DeskAidEditor` [L1311], `MultiBenefitApplication` [L1355], and `RegressionTreeView` [L1443] rely on mocked services. Test definitions [L1637] explicitly distinguish between route metadata and actual backend auth guards [L1650].

[Truncated: The provided content was parsed as a complete index; no data loss reported.]
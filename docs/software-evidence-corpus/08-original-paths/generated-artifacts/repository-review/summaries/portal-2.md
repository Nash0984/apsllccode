This capability catalogue summarizes the business workflows and functional domains identified in the JAWN browser portal code index.

### Administrative & Platform Operations
*   **Command Center & Monitoring:** Dashboard-level monitoring for system health, environment crashes, and platform metrics [L492–L592]. Includes `AlertBanners`, `CrashHistoryModal`, and `MetricsGrid` [L493–L510].
*   **User & Agency Management:** Platform-wide user management, including role assignments and tenant reassignment [L342–L363]. Features include `ResearcherManagement` for API keys and data sharing agreements [L1–L24].
*   **Rules & Policy Engine:** Workspace for writing/authoring rules (`RuleAuthoring`) and managing policy sources [L53–L70, L2640–L2727]. Includes Z3 engine health monitoring and rule coverage analysis [L205, L444–L458].
*   **Infrastructure & Security:** Security posture management (HMAC auditing, encryption architecture) [L103–L142]. `TrustBadgeManager` handles compliance and accessibility indicators [L319–L341].
*   **Master Control:** System-wide configuration of jurisdictions, thresholds, and outreach pipelines [L612–L685, L708–L744].

### Eligibility & Case Management
*   **Worker Workspace:** Case-worker focused dashboards and queues, including `DocumentReviewQueue`, `DigitalMailroom` (AI-assisted document routing), and `EligibilityWorkerCases` [L1979–L2023, L2071–L2080].
*   **Benefit Planning:** Specialized tools like `CliffCounselingSession` for analyzing the impact of income changes on benefit eligibility [L1919–L1945].
*   **Compliance & Audit:** `TestingComplianceDashboard` [L294–L318] and `PolicyCoverageGapHistory` [L788–L816] track federal reporting requirements and policy gaps (e.g., 7 CFR 275).

### Applicant Services
*   **Application & Intake:** Multi-benefit application portals for SNAP, TANF, LIHEAP, CHIP, and various tax credits (e.g., EITC, Phl Homestead) [L2906, L3028, L3057, L3217, L3291, L3326, L3334, L3357, L3389, L3413, L3436, L3446, L3469, L3482, L3525].
*   **Document Management:** `DocumentChecklist` for uploading and verifying required documents for compliance [L2962–L2974, L3552–L3618].
*   **Notifications & Correspondence:** `NotificationCenter` and `NoticeVault` for citizen-facing updates and document storage [L1462, L2528, L2576].

### Legal & Adjudication
*   **Fair Hearings:** Portals for legal aid partners and hearing officers, including `FairHearingRequest`, `ALJPortal` (adjudication record), and `HearingOfficerDocket` [L833–L867, L1081–L1088, L2259–L2311].
*   **Policy & Legal Documents:** Static access to legal policies (Privacy, Terms, Breach Notification) via `LegalHub` [L2459–L2476].

### Analytics & Data Research
*   **Data Analysis:** `DataAnalystPortal` and `PredictiveAnalytics` (churn models, processing time forecasts) [L910–L924, L960–L972].
*   **Research & Methodology:** Public-facing AI disclosure pages and methodology transparency regarding administrative burden and algorithmic impact [L2771–L2789, L3107–L3143].

### Community Navigator
*   **Workforce Support:** Tools for community navigators, including `CommunityNavigatorWorkspace` for tracking client interactions, performance goals, and cross-enrollment metrics [L1733–L1803].

### Indicators of System State
*   **Available/Unavailable Markers:** The system explicitly distinguishes between active and unavailable features across many UI components.
    *   **Stubs:** Many charts and data grids use `STUB` or `placeholderData` markers during initial fetch cycles [L905, L955, L982].
    *   **Unavailable Markers:** Frequent alerts exist for when specific backend integrations (e.g., AV scan, Z3 graph) are not configured [L139, L1000, L1522, L2171, L2423, L3156].
    *   **Security Bounds:** Tests (e.g., `StaffAccessReview.security.test.tsx`) explicitly verify identity-only session boundaries and prevent unauthorized access to registration or staff-access routes [L173, L1212, L1253, L1299, L1331].
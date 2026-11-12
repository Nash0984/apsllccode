This capability catalogue is extracted from the provided JAWN browser portal code index.

### 1. Applicant & Benefit Workflows
*   **Application Submission:** Multi-program applications for SNAP [L56], SSI [L81], Summer EBT [L90], TANF [L118], and WIC [L168]. Features include household/income steps, eligibility pathway selection, and electronic signatures [L21, L109, L190].
*   **Unified Eligibility:** Multi-benefit screening tool [L394-L481] to assess multiple programs via a single intake workflow [L469].
*   **Taxpayer Services:** E-file dashboard [L1556], tax preparation tools [L134, L1101], document management [L1120, L1126], and EITC interactive atlas [L1574].
*   **Pre-screening:** Anonymous pre-check and eligibility signals [L498-L507].

### 2. Operational & Analyst Workflows
*   **Quality Control (QC):** Case review [L578, L639], compliance monitoring [L784], and risk assessment [L598]. Statistical reporting for FNS-810/811 reports [L651].
*   **Supervisor Operations:** Caseload management, worker performance dashboards (KPIs) [L942], accuracy sampling [L909], approval workflows [L876], and team/staff management [L962].
*   **Data & Integration:** Database outage incident management [L931], integration usage tallies [L816], and webhooks settings [L806].
*   **Simulation & Planning:** Policy simulation tools [L740] and comparison charts for scenario modeling [L708].

### 3. Specialized Admin & Operational Features
*   **Platform Governance:** Tenant onboarding [L1852], API key management [L1853], and system-level configuration [L1862-L1879].
*   **Accessibility & Translation:** Statutory translation/IT enablement [L33] and accessibility boundaries [L34].
*   **Training & Knowledge:** Desk-aid editor [L1218], training dashboard for staff modules [L1383], and video tutorials for various roles [L1153-L1176].

### 4. Status, Stub, and Mock Markers
*   **Unavailable Markers:** System availability is signaled via specific labels or flags when backend services are missing or disconnected:
    *   *Data/Database:* "Saved information temporarily unavailable" [L449], "NSTR queue unavailable" [L621], "Sign-off queue unavailable" [L622], "DATABASE_UNAVAILABLE" [L938, L940].
    *   *Policy:* "Approved SNAP parameters are unavailable" [L596], "EITC policy data is unavailable" [L1582].
    *   *Modules/Training:* "Module metadata unavailable" [L1151, L1201, L1307, L1344, L1365].
*   **Tests and Mocks:** Functional tests (e.g., `quickScreenerPrecheck.test.ts` [L486], `IntegrationSettings.security.test.tsx` [L806]) utilize mocks to simulate API responses. The training subsystem uses animated mockups (e.g., `ApplicantVideoAnimated` [L1193], `SpecialistVideoAnimated` [L1354]) to ensure UI surfaces are never blank during development or training [L1181, L1195, L1210].

### 5. UI Surfaces & Declarations
*   **Routing:** Organized by domain in `source/routes/` including `applicantRoutes.tsx` [L1722], `eligibilityRoutes.tsx` [L1783], `supervisorRoutes.tsx` [L1949], and `platformAdminRoutes.tsx` [L1849].
*   **State Management:** Data structures defined in `types/eligibilityWorker.ts` [L2255] and `types/callcenter.ts` [L2242].
*   **Brand Tokens:** Theme and layout variables are managed in `styles/tailwind.brand-tokens.ts` [L2056].
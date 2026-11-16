This capability catalogue categorizes the JAWN browser portal features based on the provided code index.

### 1. Functional Domain: Quality Control (QC) & Compliance
*   **Case Review & Adjudication:**
    *   `QCReviewDocumentsTab` [L186], `QCCaseReviewSection` [L155].
    *   SNAP Arithmetic/Allotment/Income: `QCBenefitCalculation` [L129], `QCCalcSheetGenerate` [L146], `QCIncomeSection` [L209], `QCNonFinancialElements` [L215].
    *   Modern Wizard: `QCCaseReviewModern` [L306], `QCStepProgressBar` [L320], `StepBenefitCalc` [L331], `StepIncome` [L364].
*   **Risk & Hold Management:**
    *   Error Holds: `QcRiskHoldsSection` [L234].
    *   Policy Reviews: `UnverifiedDeterminationsSection` [L282], `snapPolicy.ts` [L394].
    *   Error Jurisdiction Alerts: `HighErrorJurisdictionAlert` [L112].
*   **Compliance & Audit:**
    *   `FFYComplianceCard` [L46], `PermComplianceTab` [L58], `QCAuditLogTab` [L192].
    *   `ADAComplianceManager` [L2196], `ConsentManagement` [L2779].

### 2. Functional Domain: Administrative & Operational
*   **System Oversight:**
    *   DB Health: `DbHealthDashboard` [L2918].
    *   Z3 Engine/Rules: `AxiomTriagePage` [L2565], `AxiomReviewQueue` [L2551], `AxiomCoverageDashboard` [L2541].
    *   Deployment/Monitoring: `Monitoring` [L3322], `IntegrationControlCenter` [L3155].
    *   AI & Data: `AgencyAiSettings` [L2494], `DataGovernanceDashboard` [L2894], `PlainLanguageManager` [L3445].
*   **Config & Parameters:**
    *   Benefits/Rates: `BenefitParameters` [L2600], `CountyTaxRates` [L2831], `ChipIncomeLimits` [L2697].
    *   Jurisdiction Config: `JurisdictionConfigEditor` [L3230], `AdminJurisdictionsPage` [L2379].
    *   Program Logic: `AdminProgramsPage` [L2423], `DocRequestSettings` [L2943], `CitationRegistry` [L2730].
*   **User/Org Management:**
    *   `CountyManagement` [L2803], `PartnerOrgManagement` [L3410], `RbacAuditDashboard` [L3652].

### 3. Functional Domain: Applicant & Public Services
*   **Program Intake/Application:**
    *   General: `SnapFormData` [L644], `SsiFormData` [L686], `TanfFormData` [L783].
    *   Wizard Steps: `AdditionalInfoStep` [L573], `HouseholdStep` [L606], `EmploymentStep` [L732], `DisabilityStep` [L662].
*   **Tools & Support:**
    *   Restaurant/Asset Locator: `RestaurantLocator` [L429].
    *   Language/Accessibility: `LanguageSelector` [L104], `AccessibleComponent` [L1764].
    *   Forms/Signature: `SignatureWidget` [L558], `Form8879Panel` [L1144].

### 4. Functional Domain: Staff & Training
*   **Training Modules:**
    *   `TrainingImpactTracing` [L11], `TrainingQuiz` [L836], `AdminTraining` [L2458].
*   **Coaching & Reporting:**
    *   `CoachingActionDialog` [L32], `PerDashboard` [L3439], `APTReportingManager` [L2281].

### 5. Cross-Cutting UI & Infrastructure
*   **UI Primitives:** `Button` [L877], `Dialog` [L923], `Drawer` [L926], `Toast` [L1109], `LoadingSpinner` [L1000], `Chart` [L898].
*   **Runtime Markers:**
    *   *Unavailable/Stub Markers:* `SNAP policy unavailable` [L291], `data unavailable` [L116], `intentionally static display stubs` [L1466], `registry stream unavailable` [L3182].
*   **Test Definitions:**
    *   `UnverifiedDeterminationsSection.test.tsx` [L272], `useAuth.security.test.ts` [L1573], `snapPolicy.test.ts` [L389], `queryClient.cache.test.ts` [L2040].

*Note: The content provided contains truncation markers [e.g., L22, L23, L24, L25, L30, L35, L36, L69, L102, L116, L141, L142, L143, L144, L153, L158, L159, L164, L165, L166, L172, L173, L174, L175, L204, L205, L206, L207, L212, L213, L218, L219, L220, L270, L277, L278, L279, L280, L289, L290, L291, L292, L314, L334, L339, L340, L341, L342, L347, L348, L349, L354, L355, L356, L361, L362, L367, L368, L369, L370, L375, L376, L377, L434, L435, L468, L469, L470, L471, L526, L569, L570, L571, L575, L576, L577, L582, L583, L584, L585, L590, L591, L592, L593, L597, L598, L599, L600, L609, L610, L611, L612, L617, L618, L623, L624, L625, L626, L635, L659, L660, L664, L668, L678, L708, L709, L716, L722, L727, L728, L729, L730, L735, L736, L737, L738, L742, L743, L744, L745, L749, L750, L751, L752, L759, L764, L765, L766, L770, L771, L772, L773] which indicate some UI placeholder definitions and specific API logic details were omitted.*
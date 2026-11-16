The functional capability families within the provided source index are categorized below by their primary domain, along with representative file paths and labels.

### 1. Communications
*   **Channels (IVR/Telephony/Messaging):**
    *   `artifacts/jawn-iee/source/communications/channels/callIntelligence.service.ts`
    *   `artifacts/jawn-iee/source/communications/channels/ivrCallFlow.service.ts`
    *   `artifacts/jawn-iee/source/communications/channels/phoneSystemAdapter.service.ts`
    *   `artifacts/jawn-iee/source/communications/channels/twilioConfig.service.ts`
    *   `artifacts/jawn-iee/source/communications/channels/twilioVoiceAdapter.service.ts`
    *   `artifacts/jawn-iee/source/communications/channels/screenPop.service.ts`
    *   `artifacts/jawn-iee/source/communications/notifications/webPush.service.ts`
    *   `artifacts/jawn-iee/source/communications/notifications/websocket.service.ts`
*   **Notices (Generation/Delivery/Management):**
    *   `artifacts/jawn-iee/source/communications/notices/noticeGeneration.service.ts`
    *   `artifacts/jawn-iee/source/communications/notices/printDispatch.service.ts`
    *   `artifacts/jawn-iee/source/communications/notices/renewalReminder.service.ts`
    *   `artifacts/jawn-iee/source/communications/notices/workRequirementNotices.service.ts`
    *   `artifacts/jawn-iee/source/communications/notices/noticeDeliveryAuthorization.ts` [Source/Test: `artifacts/jawn-iee/source/communications/notices/noticeDeliveryAuthorization.test.ts`]
    *   `artifacts/jawn-iee/source/communications/notices/noticeStorage.ts`
    *   `artifacts/jawn-iee/source/communications/notices/noticeIssuedHandler.ts`
*   **Interpreter Services:**
    *   `artifacts/jawn-iee/source/communications/interpreter/interpreterBooking.service.ts`

### 2. Evidence Processing
*   **Document Management & Classification:**
    *   `artifacts/jawn-iee/source/documents/classification/documentClassification.service.ts`
    *   `artifacts/jawn-iee/source/documents/classification/documentStateMachine.service.ts`
    *   `artifacts/jawn-iee/source/documents/verification/UnifiedDocumentService.ts`
*   **Extraction & Verification:**
    *   `artifacts/jawn-iee/source/documents/extraction/fns310Elements.service.ts`
    *   `artifacts/jawn-iee/source/documents/extraction/fns380XmlService.ts`
    *   `artifacts/jawn-iee/source/documents/verification/documentProofValidation.service.ts`
    *   `artifacts/jawn-iee/source/documents/verification/documentVerdictEngine.service.ts`
*   **PQA (Policy/Quality Assurance):**
    *   `artifacts/jawn-iee/source/documents/pqa/pqaAuditor.service.ts`
    *   `artifacts/jawn-iee/source/documents/pqa/pqaAnalytics.service.ts`
    *   `artifacts/jawn-iee/source/documents/output/qcCaseReview.service.ts`

### 3. Compliance
*   **Auditing & Security:**
    *   `artifacts/jawn-iee/source/compliance/audit/auditLog.service.ts`
    *   `artifacts/jawn-iee/source/compliance/pii/encryption.service.ts`
    *   `artifacts/jawn-iee/source/compliance/pii/piiRedaction.service.ts`
    *   `artifacts/jawn-iee/source/compliance/security/securityExceptionExpiry.service.ts`
*   **Regulatory & Policy Compliance:**
    *   `artifacts/jawn-iee/source/compliance/notices/adaCompliance.service.ts`
    *   `artifacts/jawn-iee/source/compliance/notices/plainLanguageCompliance.service.ts`
    *   `artifacts/jawn-iee/source/compliance/reporting/dataGovernance.service.ts`
    *   `artifacts/jawn-iee/source/compliance/dsa/dsaReviewer.service.ts`

### 4. People (Users/Organization/Auth)
*   **User Management:**
    *   `artifacts/jawn-iee/source/users/auth/auth.service.ts`
    *   `artifacts/jawn-iee/source/users/management/ieeStaffAccessRequest.service.ts`
    *   `artifacts/jawn-iee/source/users/management/organization.service.ts`
*   **Gamification/Workforce:**
    *   `artifacts/jawn-iee/source/users/management/gamification/badgeEvaluation.service.ts`
    *   `artifacts/jawn-iee/source/users/management/workforceIntelligence.service.ts`

***

### Constraints and Unknowns
*   **Fail-Closed/Open:** Multiple services implement explicit "fail-closed" logic (e.g., `NcoaVerification` [L44], `EmailService` [L341], `EncryptionService` [L1151]) or fail-open (e.g., `IVRCallFlow` [L34]).
*   **Availability:** Several modules (e.g., `DsaReviewer` [L1005], `EncryptionService` [L1152]) contain logic to handle unavailable external APIs or missing configurations via logged warnings or status flags.
*   **Placeholders:** The repository contains internal placeholders marked as "TRANSLATION PENDING" [L186-L188] or `.error.txt` placeholders in extraction services [L515-L517].
*   **Missing Metadata:** Some configurations or documentation files (e.g., `restore-exercise-report.json`) lack detailed source line definitions.
*   **Testing Status:** The index includes various test suites (e.g., `auth.initialAdmin.test.ts`), which utilize `node:test` mocks; however, actual production readiness is not inferred.
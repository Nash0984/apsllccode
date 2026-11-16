Based on the provided source index, the functional capability families are categorized below with their respective repository-relative file paths and evidence types.

### Functional Capability Families

**1. Text Analysis and Readability Metrics (IEE API)**
*   **Purpose:** Calculation of readability scores and text statistics.
*   **File Path:** `artifacts/jawn-iee/source/api/types/text-readability.d.ts` [L1-L11]
*   **Evidence:** Source declaration.

**2. API Submission and Lifecycle Management**
*   **Purpose:** Handling external adapter submission logic, timeout management, and race conditions.
*   **File Paths:**
    *   `artifacts/jawn-iee/source/api/utils/adapterSubmit.ts` [L14-L19]
    *   `artifacts/jawn-iee/source/api/utils/pooledAllSettled.ts` [L57-L59]
*   **Evidence:** Source declarations.

**3. API Standardization, Response, and Error Handling**
*   **Purpose:** Defining API response envelopes, standardizing error formats, and ensuring secure message sanitization for external consumption.
*   **File Paths:**
    *   `artifacts/jawn-iee/source/api/utils/apiResponse.ts` [L22-L24]
    *   `artifacts/jawn-iee/source/api/utils/apiStandardization.ts` [L26-L28]
    *   `artifacts/jawn-iee/source/api/utils/errorHelpers.ts` [L46]
    *   `artifacts/jawn-iee/source/api/utils/safeErrorMessage.ts` [L71-L72]
    *   `artifacts/jawn-iee/source/api/utils/safeErrorMessage.test.ts` [L66-L68]
*   **Evidence:** Source declarations and tests.

**4. Configuration and Environment Integration**
*   **Purpose:** Managing application URLs and base environment paths.
*   **File Paths:**
    *   `artifacts/jawn-iee/source/api/utils/appUrl.ts` [L35-L38]
    *   `artifacts/jawn-iee/source/api/utils/appUrl.test.ts` [L31-L32]
*   **Evidence:** Source declarations and tests.

**5. Data Persistence, Parsing, and Validation**
*   **Purpose:** Database row casting, Excel parsing, PII masking, and requirement mapping.
*   **File Paths:**
    *   `artifacts/jawn-iee/source/api/utils/piiMasking.ts` [L51-L55]
    *   `artifacts/jawn-iee/source/api/utils/requirementTypeMap.ts` [L61-L63]
    *   `artifacts/jawn-iee/source/api/utils/secureExcelParser.ts` [L74-L78]
    *   `artifacts/jawn-iee/source/api/utils/typeUtils.ts` [L89-L92]
*   **Evidence:** Source declarations.

**6. Security, Auditing, and Identity**
*   **Purpose:** Generating secure IDs (Audit/Request/Trace) and hashing session tokens.
*   **File Paths:**
    *   `artifacts/jawn-iee/source/api/utils/secureId.ts` [L80-L84]
    *   `artifacts/jawn-iee/source/api/utils/sessionTokenHash.ts` [L86-L87]
*   **Evidence:** Source declarations.

**7. Utility Operations**
*   **Purpose:** Generic casting, header string handling, and value conversion.
*   **File Paths:**
    *   `artifacts/jawn-iee/source/api/utils/castTo.ts` [L43]
    *   `artifacts/jawn-iee/source/api/utils/headerStr.ts` [L49]
*   **Evidence:** Source declarations.

### Constraints and Unknowns
*   **Implementation Status:** This index lists exported symbols; it does not confirm the presence of operational backend implementations, business logic, or successful runtime execution.
*   **Dependencies:** External dependencies required for `SecureExcelParser` [L74] and `adapterSubmit` [L13] are not provided.
*   **Configuration:** The functionality related to `appUrl` [L35] is explicitly dependent on external configuration (`APP_URL`) and fails if unset [L33].
*   **Data Integrity:** The PII masking and Luhn check [L52] capabilities are provided as utility functions; their implementation coverage and compliance level are unknown.
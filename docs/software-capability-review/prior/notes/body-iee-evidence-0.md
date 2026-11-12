The provided content details three distinct service components within the JAWN-IEE platform.

### 1. Mailroom Service (`mailroom.service.ts`)
Manages a document OCR pipeline, including classification, routing, and batch ingestion.
*   **Capabilities**: Provides methods to retrieve queues [L20], classify/route documents [L43, L50], and perform batch database inserts [L86]. The `verdictAndRoute` method [L127] integrates a `documentVerdictEngine` to route documents to a case if `ACCEPTED` or to `hitl_review` if otherwise [L133-L146].
*   **External Dependencies**: `drizzle-orm` for database operations, custom `logger.service` [L7-L13].
*   **Workflow**: Document classification/status updates are triggered by administrative or automated actions on document records [L36, L43, L50].

### 2. Document Proof Validation Service (`documentProofValidation.service.ts`)
A neuro-symbolic hybrid architecture (Gemini + Z3) for validating document proofs against statutory requirements.
*   **Neural Layer**: Uses `documentVisionService` to extract facts [L612, L663] or accepts `preClassifiedResult` to bypass vision extraction [L595].
*   **Symbolic Layer**: Uses `runZ3Verification` [L774] to evaluate document facts against constraints [L314, L328-L500] defined for categories like `INCOME_VERIFICATION` or `IDENTITY_VERIFICATION`.
*   **Safeguards**:
    *   **Pre-submit gate**: Validates if the proof type is supported [L535-L549].
    *   **Quality gate**: Routes documents with < 0.4 classification confidence to manual HITL review [L631].
    *   **Legal Logging**: Logs results to `hybridGatewayAuditLogs` [L1230] to satisfy 7 CFR 273.2(f) and 42 CFR 435.952 compliance.
*   **Outputs**: Returns a `ProofValidationResult` containing status (`SAT`/`UNSAT`), validity boolean, human-readable explanations, and legal citations [L256-L285].

### 3. Interpreter Booking Service (`interpreterBooking.service.ts`)
Schedules telephonic interpretation sessions via LanguageLine Solutions.
*   **Capabilities**: Communicates with LanguageLine API for session booking [L144].
*   **Stub Behavior**: If `LANGUAGELINE_API_KEY` is missing, the service returns a structured stub confirmation [L1311, L1425] containing a placeholder phone number [L1412].
*   **Resilience**: Implements a circuit breaker [L1344] and retry logic for API calls [L1332, L1442].
*   **Workflow**: Creates a database record in `interpreterBookings` [L1531], updates the associated `cases` table [L1536], and logs compliance actions to `auditLogService` [L1542].

### 4. IVR Call Flow Service (`ivrCallFlow.service.ts`)
Manages inbound telephony via Twilio to handle case lookups.
*   **IVR Flow**: 
    1.  `handleInboundCall`: Greets user, offers language selection [L1797], and redirects to case-number gather [L1805].
    2.  `handleGatherResult`: Resolves `caseId` via either direct 8-digit identifier or SSN-last4/DOB blind-index lookup [L1945, L1978].
    3.  `handleEnqueueEvent`: Bridges the call [L2174] and re-emits a "screen-pop" intelligence payload to the eligibility worker [L2200-L2215].
*   **Data Integrity**: Uses `_activeCallContexts` (a TTL-limited `Map`) to store temporary call context for bridge-time screen-pop re-emission [L1713-L1720].
*   **Safeguards/Fail-open**: Returns a service-unavailable TwiML if Twilio credentials are missing [L1773-L1784]. Intelligence enrichment (Gemini brief) is "best-effort"; the service continues to standard screen-pop even if intelligence generation fails [L2035-L2048].
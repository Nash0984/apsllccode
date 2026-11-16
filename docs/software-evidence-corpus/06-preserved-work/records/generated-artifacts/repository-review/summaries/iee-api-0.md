The following functional capability families are represented in the provided JAWN IEE source index:

### 1. IEE API & Infrastructure
*   **Express Server & Routing:** Core framework orchestration [L87], middleware for security headers [L89], XSS [L105], and CORS [L91].
*   **Identity & Auth:** Clerk integration [L92], role-based access control (RBAC) [L70], session management [L201], and IEE authority enforcement [L2415].
*   **Service Metadata:** System availability and public endpoints [L96, L84].

### 2. Administrative Routes & Management
*   **Administration:** Service-wide management routes [L47, L2836] for user administration [L3004], feature flagging [L2870], and role provisioning [L17, L2849].
*   **Dashboard & Analytics:** Analytics reporting [L14, L2876] and metrics tracking [L2005, L2014].
*   **Observability:** Health checks [L1968], database health reporting [L2637], and environment health alerts [L2654].

### 3. Database Persistence & Integrity
*   **Governance & Authority:** Database authority contracts [L373], RLS policy management [L319], and triggers for record immutability [L326].
*   **Rules-as-Code (RAC):** Formal rule validation [L400], Z3 solver axioms [L572, L802], and reference reconciliation [L491].
*   **Tenant Isolation:** Tenant-specific database contexts [L312, L1786] and RLS verification [L1083].
*   **Operations & Migrations:** CLI for lifecycle operations [L876, L968], schema migration management [L905], and backup services [L1927].

### 4. Domain Capabilities (Research & Legacy)
*   **Benefit Programs:** Federal [L149] and state [L164, L167] benefit program tables, EITC/CTC configuration [L127, L131], and SNAP policy sources [L1742].
*   **Jurisdiction & Contacts:** Jurisdiction profiles [L194] and contact mapping [L188].
*   **Research Assets:** Embedding backfill services [L1012] and AI provider models (Gemini/OpenAI) [L1845, L1961].
*   **Legacy Authority:** Support for retired legacy rules [L77] and program descriptions [L822].

### Evidence Labels
*   **UI/Source:** Controllers/Routers (e.g., `admin.routes.ts`) [L2836], Services (e.g., `admin.service.ts`) [L23].
*   **Tests:** Files suffixed with `.test.ts` (e.g., `cases.repository.test.ts`) [L2689].
*   **Documentation:** `INDEX.md` files (e.g., `db/authority/sources/axiomData/INDEX.md`) [L572].

### Constraints & Unknowns
*   **Fail-Closed Behavior:** Many services (e.g., AV scanning, DB connectivity, Rules-as-Code) explicitly implement "fail-closed" logic to handle unavailable external services or missing configuration [L323, L1222, L2262, L2522].
*   **Placeholder Usage:** Certain data sets (e.g., demographics, credentials, SMTP) use placeholders or demo identifiers [L1180, L1452, L1680]; production readiness is never inferred [L1181].
*   **External Integrations:** Functionality is dependent on external environment variables (e.g., `GEMINI_API_KEY`, `SMTP_HOST`) which may be absent in development [L123, L1974].
*   **Serialization:** [Note: The provided content was truncated during serialization, potentially omitting further sub-domains or complex object schemas.]
Based on the provided source index, the functional capabilities for the two artifacts are as follows:

### **Artifact: `jawn-canvas`**
*Status: Retired [L6-L7].*

**1. Mockup Preview System**
*   **Evidence:** Code signatures [L25-L41, L144-L149, L158], config [L42, L457-L459].
*   **Details:** Facilitates discovery of components from `source/components/mockups` and generates a module map for previewing [L32-L33, L147].
*   **Constraints:** Retired project; database and services are unavailable [L7].

**2. Database Connection Security**
*   **Evidence:** Test definitions [L48-L60], code signatures [L62-L71].
*   **Details:** Validates product-scoped database URLs, restricts port usage, prevents identity overrides, and fails closed on binding unavailability [L49-L59, L70].
*   **Constraints:** Relies on environment-provided secrets [L63].

**3. Authorization & Identity Management**
*   **Evidence:** Test definitions [L76-L80, L97-L102], code signatures [L81-L94, L104-L116].
*   **Details:** Manages HTTP route authorization, AAL (Authentication Assurance Level) validation, and tenant-specific owner appointment [L77-L79, L84, L113-L114].
*   **Constraints:** Owner administration routes fail closed [L115].

**4. WebAuthn Security Contract**
*   **Evidence:** Test definitions [L127-L137], code signatures [L139-L142].
*   **Details:** Enforces transactional verification, origin/RP ID binding, and prevents challenge replay [L128-L132].

---

### **Artifact: `jawn-north-star`**
*Status: Active data-app [L465].*

**1. North Star Model & Content Specification**
*   **Evidence:** Code signatures [L912-L960], test definitions [L1044-L1052].
*   **Details:** Manages complex schemas for architecture targets, research lenses, handoffs, and standards crosswalks [L913-L914, L943-L960].
*   **Constraints/Mocks:** Uses synthetic fixtures for tests [L1074]. Simulation results are not government authority [L980]. Missing/conflicting data is marked "unavailable," not guessed [L981-L982].

**2. Publication & Database Lifecycle**
*   **Evidence:** Test definitions [L1053-L1063, L1068-L1077], code signatures [L534-L545].
*   **Details:** Validates published revisions via canonical digests; enforces strict connection security for the `jawn_north_star` database and `jawn_north_star_runtime` role [L535-L536, L1054-L1058].
*   **Constraints:** The system is explicitly configured to fail closed on database errors or malformed/tampered responses [L1055-L1056, L1071].

**3. Source Scope Inspection**
*   **Evidence:** Code signatures [L497-L502], test definitions [L1079-L1089].
*   **Details:** Inspects source files, walks directories, and generates fingerprints [L498-L500, L1088].
*   **Constraints:** Explicitly distinguishes between file fingerprints and TypeScript symbols; excludes generated files and test documentation [L1086-L1088].

**4. Layout Management**
*   **Evidence:** Code signatures [L616-L622], test definition [L1048].
*   **Details:** Parses and loads layout coordinates (x/y points) for the dashboard [L620-L621].

**Note:** Both artifacts contain shared UI component libraries (e.g., `sidebar.tsx`, `button.tsx`) [L351, L810, L662]. These are presentation-only implementations and do not contain business logic. "[... middle omitted: N bytes ...]" and "[... structured content truncated during serialization ...]" notes acknowledge missing details from full config/JSON files.
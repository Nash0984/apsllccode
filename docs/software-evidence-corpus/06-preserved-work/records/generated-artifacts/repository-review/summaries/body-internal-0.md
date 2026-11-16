### North-Star Architecture and Operational Assurance

The provided source code implements a portfolio-wide assurance mechanism and database management logic for the "JAWN" suite of products.

#### 1. North-Star Specification and Governance
*   **Technical Specification:** The repository includes a formal technical specification [L211-L1090] defining product profiles, user journeys, data contracts, and current findings. It establishes that code-captured records reflect observations, not authoritative legal certification [L287].
*   **Capability Catalog:** The inventory is defined in `governance/jawn-capability-catalog.json` [L1317]. The `CapabilityScope` component provides a portfolio-wide explorer for these granular capabilities [L1315-L1531].
*   **Retired Architecture:** The artifacts `jawn_canvas` and `jawn_architecture_review` are explicitly identified as retired assets within the catalog inventory [L1357, L1499].

#### 2. Database Assurance and Connectivity
*   **Verified Connection:** The `verifiedConnectionString` function [L8-L22] strictly enforces database naming, role naming, and TLS requirements (e.g., `sslmode=verify-full`). It rejects any configuration containing standard SSL file parameters (`sslcert`, `sslkey`, etc.) to enforce URI-based TLS [L16].
*   **Database Boundary:** The `publishedQuery` enforces a read-only "boundary" by checking PostgreSQL permissions and system user status (e.g., ensuring the user is not a superuser and lacks destructive table privileges like `TRUNCATE` or `DELETE`) [L56-L70].
*   **Lifecycle Control:** The `ModelStore` provides `read` and `close` operations [L72]. The `read` operation executes `BEGIN READ ONLY` and sets a statement timeout of `5000ms` [L87-L88] to limit database resource usage.

#### 3. Portfolio Assurance Logic
*   **Assurance Evaluation:** The `evaluatePortfolioAssurance` function [L123-L126] projects a read-only `PortfolioAssurance` state from filesystem manifest and evidence files (`governance/staged-launch/manifests/` and `governance/staged-launch/evidence/`) [L138-L141].
*   **Verification:** The system computes SHA-256 hashes of manifest artifacts and configurations to ensure they match recomputed filesystem values [L153-L154]. It validates that required controls (e.g., `database_boundary`, `owner_approval`) are met [L1601-L1607, L1732-L1739].
*   **Authorization:** Administrative assurance is restricted to actors with the `product_owner` role who utilize MFA and WebAuthn [L1581-L1584].

#### 4. Canvas/Development Tools
*   **Mockup Preview Plugin:** The `mockupPreviewPlugin` [L16-L180] is a Vite plugin that automates the generation of a TypeScript module (`source/.generated/mockup-components.ts`) [L1825]. It watches the `source/components/mockups` directory for new or deleted files using `chokidar` [L1951] and triggers an auto-refresh of the generated component map [L1858-L1926].

#### 5. Explicit Safeguards
*   **Path Injection Prevention:** In `handler.ts`, paths are resolved against a realpath-validated root, with explicit checks for null bytes (`\0`) and parent-directory traversal (`..`) [L178-L181].
*   **Error Masking:** Database error messages, URLs, headers, and model content are explicitly excluded from logs [L162-L166].
*   **Service Readiness:** The system flags as "blocked" any product missing mandatory evidence (e.g., `production_readiness_evidence_missing`) [L1710] or holding expired evidence [L1703].
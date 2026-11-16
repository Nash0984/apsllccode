### Policy Reference Authority and Workflows

The `jawn-policy-reference` service acts as a read-only publication reference service, managing approved, date-effective policy rows [L4-L7].

#### Authority and Publication Workflows
*   **Initialization & Persistence:** The service strictly enforces database readiness. A dedicated preflight check verifies database identity, schema existence, RLS enforcement, and migration history [L6-L7, L940-L1047]. Persistence is currently paused via `PERSISTENCE_PAUSED` [L61, L180].
*   **Role-Based Access Control (RBAC):** Authority actions require active roles (`reference_curator`, `reference_publisher`) and specific Assurance Levels (AAL2 or AAL3) [L296-L330, L431, L512-L514].
*   **Draft Creation:** Curators can create drafts via `/authority/drafts` [L624]. This captures metadata (title, URL, revision), calculates a SHA256 digest of the source snapshot [L631-L640], and inserts records into `publication`, `publication_revision`, and `source_snapshot` tables [L644-L699].
*   **Publication:** Publishers with AAL3 status can promote drafts to `approved` status via `/authority/publications/{revision_id}/publish` [L702-L768]. This requires an independent reviewer (different from the owner) and approval evidence [L708-L712, L729-L730].
*   **Appointment & Activation:** An operator can create appointments via header-protected endpoints [L354-L360]. Appointed subjects must activate their account through a trusted IdP [L511], which upgrades their status to `active` and assigns them the `reference_curator` role [L528-L557].

#### Capabilities and Inputs/Outputs
*   **Data Retrieval:** Public-facing endpoints like `/params/{program}/{jurisdiction}/{year}` return filtered policy data based on the provided date and timezone [L1707-L1765].
*   **Monitoring:** An hourly background task (`_expiry_monitor`) checks for upcoming publication expirations and logs warnings [L1523-L1531].

#### External Dependencies & Configuration
*   **Database:** Configured via `JAWN_POLICY_REFERENCE_DATABASE_URL` [L791]. The service validates that this is a PostgreSQL connection targeting the specific `jawn_policy_reference` database [L815, L861]. It enforces that the login must not be privileged and must be a direct login [L930-L937].
*   **Auth:** Relies on an external organization IdP for user sessions [L272, L1838].
*   **Governance Metadata:** Reads warning windows from `policy-reference-publication-release.json` [L105-L109, L122].

#### Safeguards & Integrity
*   **Integrity Checks:** The system validates data against release manifests [L143-L174] and ensures source snapshot integrity by recalculating and comparing SHA256 digests [L1233-L1247].
*   **Separation of Duties:** Publication requires an independent reviewer distinct from the publication owner [L729-L730].
*   **Constraint Enforcement:** Publication limits are rejected if they contain overlapping effective periods [L1362-L1365].
*   **Snapshot Limits:** Source snapshots are limited to 1 MiB [L638, L1225].
*   **Database Hardening:** Preflight checks ensure the runtime role cannot perform unauthorized modifications (e.g., `INSERT`, `UPDATE`, `DELETE` are denied by privilege checks) [L958-L961].

#### Frontend Implementation
*   The `AuthorityWorkspace` component provides a UI for curators and publishers [L1814-L2174]. It uses browser-side `credentials: 'include'` to pass cookies for authentication [L1838, L1860] and performs form submissions for the aforementioned workflows [L1953, L2015, L2077]. It hides/shows actions based on role membership [L1949, L2011, L2105].
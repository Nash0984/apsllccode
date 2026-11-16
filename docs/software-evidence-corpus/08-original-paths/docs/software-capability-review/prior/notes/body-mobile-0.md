The Mobile component of the JAWN product implements authentication, biometric locking, push notifications, document uploads, and case management interfaces.

### Authentication & Authorization
*   **Workflow:** Managed via `AuthContext`. It requires a `turnstileToken` for login [L56, L111-L112]. Sessions are verified against `/api/auth/user` [L76].
*   **Capabilities:** Uses a server-side "authorization projection" (`AuthUser.capabilities`) for UI navigation [L30-L31]. Concrete capabilities include `capture:submit`, `status:read`, `mobile:staff:access`, and `sync:execute` [L214-L217].
*   **Staff Authorization:** `hasFreshStaffCapability` mandates an assurance level (AAL) of 2 or 3 and requires `mobile:staff:access` [L246-L256]. The `isStaffRole` function is a stub that always returns `false` [L189-L194].
*   **Safeguards:** Auth checks fail closed [L90-L92]. CSRF tokens are required for requests [L340, L352].

### Biometric Lock
*   **Functionality:** Uses `expo-local-authentication` [L1777] to lock the app after 30 seconds of background inactivity [L1763, L1812-L1815].
*   **Input/Output:** `authenticate` returns a boolean success status [L1828, L1843].

### Document Upload
*   **Workflow:** Supports camera capture or file selection (PDF/image) [L766, L787].
*   **Integration:** POSTs form-data to `/api/documents/intelligent-upload` [L831, L842].
*   **Algorithm Details:** Includes `Idempotency-Key` headers generated via `createRequestId` [L344, L838-L840].
*   **Safeguards:** Uploads are disabled when offline [L806, L1028]. Provides UI feedback on confidence scores and explicitly states that automated extraction is pending worker review [L995, L1001].

### Case Management (Staff)
*   **Workflow:** Fetches case details from `/api/cases/${id}` [L1294].
*   **State Transitions:** Allows `approve`, `deny`, `request_documents`, and `schedule_interview` actions [L1275].
*   **Input/Output:** Actions send a POST to `/api/cases/${id}/transition` with the selected action [L1306-L1309].

### External Dependencies & Configuration
*   **API Base:** Controlled by `EXPO_PUBLIC_API_BASE_URL` or `EXPO_PUBLIC_DOMAIN` (default `http://localhost:5000`) [L295-L298].
*   **External Libraries:** Relies on `expo-camera`, `expo-document-picker`, `expo-local-authentication`, and `expo-notifications` [L709-L717, L1771, L1875].

### Push Notifications
*   **Behavior:** Uses `expo-notifications` to register tokens [L1930] and handle incoming notifications [L1946].
*   **Workflow:** `getDeepLinkPath` maps notification types (`case_updated`, `document_requested`, `notice_available`) to specific screen routes [L1897-1900].

*Note: The content provided appears to be complete as per the line numbers indicated.*
/**
 * English strings for the demo components, moved out of i18next when the site went English-only.
 * t("simulators.policyManual.header.title") returns the string at that path, or the path if missing.
 */
const STRINGS = {
  "simulators": {
    "policyManual": {
      "header": {
        "title": "Policy & Determination Assistant",
        "subtitle": "Authoritative Case Querying & Legal Citations"
      },
      "bindCase": {
        "title": "Bind & Query Case",
        "description": "Securely link a Case ID to retrieve deterministic, statute-backed answers with legal citations.",
        "placeholder": "Enter Case ID (e.g., TX-9942)",
        "button": "Bind Case & Authorize"
      },
      "processing": {
        "analyzing": "Analyzing Request...",
        "querying": "Searching Policy Rules...",
        "verifying": "Verifying Legal Boundaries..."
      },
      "chat": {
        "userRole": "Caseworker Query",
        "systemRole": "System Retrieval",
        "activeCase": "Active Case",
        "authoritativeRetrieval": "Policy Retrieval",
        "statutoryAuthority": "Legal Authority",
        "policyParameters": "Policy Rules",
        "systemLogic": "System Logic",
        "unknownResponse": "Unable to match query to a clear policy rule. Escalate to manual review.",
        "inputPlaceholderActive": "Enter eligibility question...",
        "inputPlaceholderIdle": "Bind a case ID to interact."
      }
    }
  }
} as const;

function lookup(path: string): unknown {
  return path.split(".").reduce<unknown>(
    (node, key) => (node && typeof node === "object" ? (node as Record<string, unknown>)[key] : undefined),
    STRINGS,
  );
}

export function t(path: string): string {
  const value = lookup(path);
  return typeof value === "string" ? value : path;
}

/** Drop-in for react-i18next's hook in the demo components. */
export function useStrings() {
  return { t };
}

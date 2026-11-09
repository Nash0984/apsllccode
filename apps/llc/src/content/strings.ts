/**
 * English strings for the demo components, moved out of i18next when the site went English-only.
 * t("simulators.policyManual.header.title") returns the string at that path, or the path if missing.
 */
const STRINGS = {
  "simulators": {
    "caseField": {
      "label": "Sample case ID",
      "hint": "Make up an ID, such as TX-9942. It groups what you do in the 3 demos into one session log.",
      "button": "Use this case ID",
      "error": "Enter at least 5 letters or numbers.",
      "active": "The demos are using case"
    },
    "caseNote": {
      "before": "To use this demo,",
      "link": "enter a sample case ID",
      "after": "at the top of the page."
    },
    "policyManual": {
      "header": {
        "title": "Policy & Determination Assistant",
        "subtitle": "Authoritative Case Querying & Legal Citations"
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

/** Every string keyed by its dotted path, built once. A Map never resolves "__proto__" to a prototype. */
const FLAT = new Map<string, string>();

function flatten(prefix: string, value: unknown): void {
  if (typeof value === "string") {
    FLAT.set(prefix, value);
    return;
  }
  if (value && typeof value === "object") {
    for (const [key, child] of Object.entries(value)) {
      flatten(prefix ? `${prefix}.${key}` : key, child);
    }
  }
}

flatten("", STRINGS);

export function t(path: string): string {
  return FLAT.get(path) ?? path;
}

/** Drop-in for react-i18next's hook in the demo components. */
export function useStrings() {
  return { t };
}

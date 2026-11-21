/**
 * English strings for the demo components, moved out of i18next when the site went English-only.
 * t("simulators.policyManual.header.title") returns the string at that path, or the path if missing.
 */
const STRINGS = {
  "simulators": {
    "caseField": {
      "label": "Sample case ID",
      "hint": "Make up an ID, such as TX-9942. It groups what you do in the AI experiments into one session log.",
      "button": "Use this case ID",
      "error": "Enter at least 5 letters or numbers.",
      "active": "The demos are using case"
    },
    "caseNote": {
      "before": "To use this demo,",
      "link": "enter a sample case ID",
      "after": "in the experiment setup."
    },
    "aiDraft": "AI draft. Check it against the cited rule.",
    "policyManual": {
      "header": {
        "title": "Ask about a rule",
        "subtitle": "The demo suggests a rule from a limited set and shows its source for you to review."
      },
      "processing": {
        "analyzing": "Reading your question…",
        "querying": "Looking for the rule…",
        "verifying": "Waiting for a suggested match…"
      },
      "chat": {
        "userRole": "Your question",
        "systemRole": "Suggested match",
        "activeCase": "Case",
        "authoritativeRetrieval": "Rule",
        "statutoryAuthority": "Legal source",
        "policyParameters": "What the rule says",
        "systemLogic": "Steps to apply it",
        "unknownResponse": "No likely rule matched your question. Try asking about one of the three example topics."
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

import {
  evaluateDocument,
  extractFormalLogic,
  routePolicyQuery,
  useCase,
  useToast
} from "/assets/chunk-T6UJYC2Z.js";
import {
  Seo
} from "/assets/chunk-PQNJJLK2.js";
import {
  __toESM,
  da,
  ko,
  require_focus_trap_react,
  require_jsx_runtime,
  require_react
} from "/assets/chunk-ORYBY4LN.js";

// src/pages/Demos.tsx
var import_react8 = __toESM(require_react(), 1);

// src/components/Sandbox.tsx
var import_react = __toESM(require_react(), 1);

// src/config/ontology.ts
var UNIFIED_VERIFICATION_ONTOLOGY = [
  {
    workerCategory: "1.0 Demographics & Identity",
    clientCategory: "Personal Information",
    protocols: [
      { id: "id-citizenship", workerLabel: "1.1 Identity and Citizenship, 6 CFR Part 37", clientLabel: "ID or Citizenship Documents", statutoryDetail: "The REAL ID Act, 6 CFR Part 37, sets the security standards a state-issued ID must meet for federal use. SNAP and Medicaid rules at 7 CFR 273.2 require the agency to verify the identity of every applicant." },
      { id: "residency", workerLabel: "1.2 Residency Verification, 42 CFR 435.403", clientLabel: "Proof of Address", statutoryDetail: "42 CFR 435.403 defines state residence for Medicaid. For SNAP, 7 CFR 273.2(f)(1)(vi) requires verification of residency, typically through documents showing the intent to remain in the state." }
    ]
  },
  {
    workerCategory: "2.0 Financial Means Testing",
    clientCategory: "Income & Assets",
    protocols: [
      { id: "earned-income", workerLabel: "2.1 Earned Income, 7 CFR 273.9 and 42 CFR 435.603", clientLabel: "Pay Stubs or Proof of Income", statutoryDetail: "7 CFR 273.9 defines countable earned income for SNAP. 42 CFR 435.603 establishes the Modified Adjusted Gross Income, or MAGI, method for Medicaid eligibility." },
      { id: "unearned-income", workerLabel: "2.2 Unearned Income, 7 CFR 273.9(c)", clientLabel: "Unemployment or SSI Letters", statutoryDetail: "Covers income not derived from employment, such as Social Security, Unemployment Insurance, and Child Support. 7 CFR 273.9(c) lists specific exclusions and inclusions." },
      { id: "asset-verification", workerLabel: "2.3 Resource and Asset Test, 7 CFR 273.8", clientLabel: "Bank Statements", statutoryDetail: "7 CFR 273.8 sets the resource limits for SNAP households. While many states have implemented Broad-Based Categorical Eligibility to waive asset tests, it remains a federal requirement for certain populations." }
    ]
  },
  {
    workerCategory: "3.0 Statutory Compliance",
    clientCategory: "Work & Medical Info",
    protocols: [
      { id: "abawd-work", workerLabel: "3.1 Work Compliance Logs, 7 CFR 273.24", clientLabel: "Work Hours Log", statutoryDetail: "7 CFR 273.24 outlines the time limit and work requirements for Able-Bodied Adults Without Dependents, or ABAWDs, requiring 80 hours of work or qualifying activity per month." },
      { id: "medical-exemption", workerLabel: "3.2 Medical Exemption, 42 CFR 435.541", clientLabel: "Medical Exemption Form", statutoryDetail: "42 CFR 435.541 provides the framework for state agencies to determine disability status for Medicaid eligibility when not already established by the Social Security Administration." }
    ]
  },
  {
    workerCategory: "4.0 Deductions & Expenses",
    clientCategory: "Household Expenses",
    protocols: [
      { id: "shelter-utility", workerLabel: "4.1 Shelter and Utility Costs, 7 CFR 273.9(d)", clientLabel: "Utility Bills or Rent Receipts", statutoryDetail: "7 CFR 273.9(d)(6) allows for deductions of excess shelter costs and standard utility allowances to determine net income for SNAP eligibility." },
      { id: "dependent-care", workerLabel: "4.2 Dependent Care, 7 CFR 273.9(d)", clientLabel: "Child Care Expenses", statutoryDetail: "7 CFR 273.9(d)(4) allows a deduction for payments for the actual costs for the care of children or other dependents when necessary for a household member to accept or continue employment." }
    ]
  }
];
var LOGIC_PIPELINES = [
  { id: "financial", label: "Financial Means Testing", statute: "7 CFR \xA7 273.9", status: "online" },
  { id: "work", label: "ABAWD Work Compliance", statute: "7 CFR \xA7 273.24", status: "online" },
  { id: "tax", label: "IRS 1075 Privacy Isolation", statute: "IRC \xA7 7216", status: "standby" }
];
var VERIFICATION_RULES = {
  "earned-income": `[ONTOLOGICAL NODE: GROSS_INCOME]
    {
      "Domains": ["SNAP", "Medicaid", "TANF"],
      "Statutory_Authority": { "Federal_Baseline": "7 CFR \xA7 273.9(b)(1)", "Medicaid_Authority": "42 CFR \xA7 435.603(e) (MAGI Rules)" },
      "Review_Context": "Inspect stated income amounts, pay periods and missing facts. Program, household, state and effective-date rules must be verified separately; this topic does not establish a universal income limit.",
      "Illustrative_Document_Examples": {
        "Examples": ["Pay stubs", "Employer statement", "W-2 from a prior tax year"],
        "Review_Limits": ["A prior-year record may not describe current income", "Do not infer access to government exchange systems"]
      }
    }`,
  "id-citizenship": `[ONTOLOGICAL NODE: IDENTITY_AND_CITIZENSHIP]
    {
      "Domains": ["Medicaid", "SNAP"],
      "Statutory_Authority": { "Federal_Baseline": "42 CFR \xA7 435.406" },
      "Review_Context": "Describe visible identity-related facts without deciding citizenship, immigration status or eligibility. Identity and citizenship requirements differ by program and circumstance.",
      "Illustrative_Document_Examples": {
        "Examples": ["U.S. Passport", "Certificate of Naturalization", "State Driver's License", "U.S. Birth Certificate"],
        "Review_Limits": ["Do not treat an example document as universally required or sufficient"]
      }
    }`,
  "residency": `[ONTOLOGICAL NODE: STATE_RESIDENCY]
    {
      "Domains": ["SNAP", "Medicaid", "TANF"],
      "Statutory_Authority": { "Federal_Baseline": "7 CFR \xA7 273.3" },
      "Review_Context": "Describe visible address and date information, and flag gaps. Do not decide residence or require a document without current program-specific authority.",
      "Illustrative_Document_Examples": {
        "Examples": ["Self-attestation", "Utility bill", "Lease agreement"],
        "Review_Limits": ["Acceptance and verification requirements need jurisdiction, program and effective-date review"]
      }
    }`,
  "asset-verification": `[ONTOLOGICAL NODE: COUNTABLE_RESOURCES]
    {
      "Domains": ["SNAP", "Non-MAGI Medicaid", "TANF"],
      "Statutory_Authority": { "Federal_Baseline": "7 CFR \xA7 273.8" },
      "Review_Context": "Describe visible account balances, ownership and statement dates. Whether a resource test applies and what limits or exclusions govern must be verified separately.",
      "Illustrative_Document_Examples": {
        "Examples": ["Checking or savings account statements", "Investment or brokerage account statements"],
        "Review_Limits": ["Do not apply an unverified resource threshold or infer ownership from a balance alone"]
      }
    }`,
  "abawd-work": `[ONTOLOGICAL NODE: ABAWD_TIME_LIMITS_AND_EXEMPTIONS]
    {
      "Domains": ["SNAP"],
      "Statutory_Authority": { "Federal_Baseline": "7 CFR \xA7 273.24" },
      "Review_Context": "Describe recorded hours and dates. Age ranges, exceptions, waivers, countable months and effective dates require current authority; do not apply a universal work rule or determine an exemption.",
      "Illustrative_Document_Examples": {
        "Examples": ["Employer time logs", "Documents supplied for a claimed exception"],
        "Review_Limits": ["A document alone does not establish compliance, an exemption or a time limit"]
      }
    }`
};
var STATE_RULES_ONTOLOGY = {
  "SNAP-INC-05": {
    ruleId: "SNAP-INC-05",
    statute: "7 CFR 273.10(c)(2)(i)",
    explanation: "Anticipated income must incorporate fluctuating overtime by averaging the amounts received over the past 30 days, unless a permanent change in hours is verified by the employer.",
    procedure: [
      "Collect and review the consecutive pay stubs from the preceding 30-day period.",
      "Calculate the average of the fluctuating overtime or shift differential amounts.",
      "Add the averaged overtime amount to the base anticipated income calculation.",
      "Log the calculation methodology in the case notes to establish the audit trail."
    ]
  },
  "SNAP-STU-12": {
    ruleId: "SNAP-STU-12",
    statute: "7 CFR 273.5(b)",
    explanation: "College students enrolled half-time or more are ineligible for SNAP unless they meet a federal exemption.",
    procedure: [
      "Request verification of enrollment status from the educational institution.",
      "Evaluate the student against exemptions: working 20 hours/week, participating in federal work-study, or caring for a dependent child.",
      "If an exemption is verified, log the specific exemption code prior to income calculation."
    ]
  },
  "SNAP-DED-01": {
    ruleId: "SNAP-DED-01",
    statute: "7 CFR 273.9(d)(6)(iii)",
    explanation: "Households that incur heating or cooling costs separate from their rent are entitled to the Standard Utility Allowance.",
    procedure: [
      "Verify the household is billed for heating or cooling costs.",
      "If verified, apply the state-specific SUA multiplier to the shelter deduction calculation.",
      "Do not request exact utility bills if the household qualifies for the mandated SUA threshold."
    ]
  }
};

// src/services/analytics.ts
var trackInteraction = (componentName, action) => {
  const timestamp = (/* @__PURE__ */ new Date()).toISOString();
  console.info(
    JSON.stringify({
      event: "ui.interaction",
      timestamp,
      component: componentName.slice(0, 80),
      action: action.slice(0, 80)
    })
  );
};

// src/content/strings.ts
var STRINGS = {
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
      "after": "at the top of the page."
    },
    "aiDraft": "AI draft. Check it against the cited rule.",
    "policyManual": {
      "header": {
        "title": "Ask about a rule",
        "subtitle": "The demo suggests a rule from a limited set and shows its source for you to review."
      },
      "processing": {
        "analyzing": "Reading your question\u2026",
        "querying": "Looking for the rule\u2026",
        "verifying": "Finding the rule source\u2026"
      },
      "chat": {
        "userRole": "Your question",
        "systemRole": "Answer",
        "activeCase": "Case",
        "authoritativeRetrieval": "Rule",
        "statutoryAuthority": "Legal source",
        "policyParameters": "What the rule says",
        "systemLogic": "Steps to apply it",
        "unknownResponse": "No likely rule matched your question. Try other words, or ask a policy expert."
      }
    }
  }
};
var FLAT = /* @__PURE__ */ new Map();
function flatten(prefix, value) {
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
function t(path) {
  return FLAT.get(path) ?? path;
}
function useStrings() {
  return { t };
}

// src/components/CaseNote.tsx
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var CASE_FIELD_ID = "demo-case-id";
function CaseNote() {
  const { t: t2 } = useStrings();
  const { activeCaseId } = useCase();
  if (activeCaseId) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "usa-alert usa-alert--info usa-alert--slim margin-bottom-3", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "usa-alert__body", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "usa-alert__text", children: [
    t2("simulators.caseNote.before"),
    " ",
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { className: "usa-link", href: `#${CASE_FIELD_ID}`, children: t2("simulators.caseNote.link") }),
    " ",
    t2("simulators.caseNote.after")
  ] }) }) });
}

// src/components/Sandbox.tsx
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
var PERSONAS = [
  { id: "client", label: "Resident" },
  { id: "worker", label: "Caseworker" }
];
var ALL_PROTOCOLS = UNIFIED_VERIFICATION_ONTOLOGY.flatMap((domain) => domain.protocols);
var BYTES_PER_MB = 1048576;
var MAX_FILE_MB = 5;
var MAX_FILE_BYTES = MAX_FILE_MB * BYTES_PER_MB;
function Sandbox() {
  const { t: t2 } = useStrings();
  const { showToast } = useToast();
  const { activeCaseId, addEvent } = useCase();
  const [persona, setPersona] = (0, import_react.useState)("worker");
  const [protocolId, setProtocolId] = (0, import_react.useState)(ALL_PROTOCOLS[0].id);
  const [file, setFile] = (0, import_react.useState)(null);
  const [fileData, setFileData] = (0, import_react.useState)(null);
  const [appState, setAppState] = (0, import_react.useState)("idle");
  const [extractedVariables, setExtractedVariables] = (0, import_react.useState)([]);
  const fileInputRef = (0, import_react.useRef)(null);
  const fileReadVersion = (0, import_react.useRef)(0);
  const activeProtocol = ALL_PROTOCOLS.find((protocol) => protocol.id === protocolId) ?? ALL_PROTOCOLS[0];
  const label = (item) => persona === "worker" ? item.workerLabel : item.clientLabel;
  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0];
    const version = ++fileReadVersion.current;
    setFileData(null);
    setExtractedVariables([]);
    setAppState("idle");
    setFile(null);
    if (!selectedFile) return;
    if (!["image/jpeg", "image/png", "application/pdf"].includes(selectedFile.type)) {
      showToast("Choose a JPG, PNG or PDF file.", "error");
      return;
    }
    if (selectedFile.size > MAX_FILE_BYTES) {
      showToast(`Choose a file smaller than ${MAX_FILE_MB} MB.`, "error");
      return;
    }
    setFile(selectedFile);
    const reader = new FileReader();
    reader.onloadend = () => {
      if (version !== fileReadVersion.current) return;
      if (reader.error || typeof reader.result !== "string") {
        showToast("The file could not be read. Choose it again.", "error");
        return;
      }
      const base64String = reader.result.split(",")[1];
      setFileData({ mimeType: selectedFile.type, data: base64String });
      setAppState("idle");
      setExtractedVariables([]);
    };
    reader.readAsDataURL(selectedFile);
  };
  const clearFile = () => {
    fileReadVersion.current++;
    setFile(null);
    setFileData(null);
    setAppState("idle");
    setExtractedVariables([]);
    fileInputRef.current?.clearFiles();
  };
  const handleSubmit = async () => {
    if (!fileData || !activeCaseId || appState === "processing" || !Object.hasOwn(VERIFICATION_RULES, protocolId)) return;
    trackInteraction("Sandbox", "Analyze Document Clicked");
    setAppState("processing");
    try {
      const response = await evaluateDocument(fileData, activeProtocol.id, persona);
      if (response.extractedData && Array.isArray(response.extractedData)) {
        setExtractedVariables(response.extractedData);
        setAppState("results");
        addEvent("Document Evaluation", `Evaluated a document against ${activeProtocol.id} protocol.`, activeProtocol.id);
      } else {
        throw new Error("The check did not return results. Try again.");
      }
    } catch (error) {
      console.error("Evaluation Error:", error);
      setAppState("idle");
      const message = error instanceof Error && error.message ? error.message : "We could not analyze the document. Try again.";
      showToast(message, "error");
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "demo-widget", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(CaseNote, {}),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("fieldset", { className: "usa-fieldset", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("legend", { className: "usa-legend margin-top-0", children: "Show the wording for" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("ul", { className: "usa-button-group usa-button-group--segmented margin-top-1", children: PERSONAS.map((option) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("li", { className: "usa-button-group__item", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        "button",
        {
          type: "button",
          className: `usa-button${persona === option.id ? "" : " usa-button--outline"}`,
          "aria-pressed": persona === option.id,
          disabled: appState === "processing",
          onClick: () => {
            setPersona(option.id);
            setAppState("idle");
            setExtractedVariables([]);
          },
          children: option.label
        }
      ) }, option.id)) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: "usa-label", htmlFor: "sandbox-rule", children: "Verification topic" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      "select",
      {
        className: "usa-select maxw-full",
        id: "sandbox-rule",
        value: protocolId,
        disabled: appState === "processing",
        "aria-describedby": "sandbox-coverage",
        onChange: (e) => {
          setProtocolId(e.target.value);
          setAppState("idle");
          setExtractedVariables([]);
        },
        children: UNIFIED_VERIFICATION_ONTOLOGY.map((domain) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("optgroup", { label: persona === "worker" ? domain.workerCategory : domain.clientCategory, children: domain.protocols.map((protocol) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("option", { value: protocol.id, disabled: !Object.hasOwn(VERIFICATION_RULES, protocol.id), children: [
          label(protocol),
          !Object.hasOwn(VERIFICATION_RULES, protocol.id) ? " \u2014 not implemented" : ""
        ] }, protocol.id)) }, domain.workerCategory))
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { id: "sandbox-coverage", children: "Document analysis is available for five of the nine listed topics. Unearned income, medical exemption, shelter/utilities and dependent care are unavailable here. Upload a fictional sample only. Extracted information needs human review; this tool does not establish legal sufficiency or current program requirements." }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "usa-summary-box margin-top-3", role: "region", "aria-labelledby": "sandbox-source-title", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "usa-summary-box__body", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { className: "usa-summary-box__heading", id: "sandbox-source-title", children: "Topic background \u2014 check current program requirements" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "usa-summary-box__text", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "margin-0", children: activeProtocol.statutoryDetail }) })
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "usa-form-group", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: "usa-label", htmlFor: "sandbox-file", children: "Sample document" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "usa-hint", id: "sandbox-file-hint", children: [
        "JPG, PNG or PDF, smaller than ",
        MAX_FILE_MB,
        " MB."
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        ko,
        {
          ref: fileInputRef,
          id: "sandbox-file",
          name: "sandbox-file",
          "aria-describedby": "sandbox-file-hint",
          accept: ".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf",
          onChange: handleFileChange,
          disabled: appState === "processing"
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("ul", { className: "usa-button-group margin-top-3", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("li", { className: "usa-button-group__item", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        "button",
        {
          type: "button",
          className: "usa-button",
          disabled: !fileData || !activeCaseId || appState === "processing" || !Object.hasOwn(VERIFICATION_RULES, protocolId),
          onClick: () => {
            void handleSubmit();
          },
          children: "Analyze sample document"
        }
      ) }),
      file && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("li", { className: "usa-button-group__item", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "usa-button usa-button--outline", disabled: appState === "processing", onClick: clearFile, children: "Remove the file" }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { "aria-live": "polite", children: [
      appState === "processing" && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { className: "margin-top-3", children: [
        "Analyzing the document for ",
        label(activeProtocol),
        "\u2026"
      ] }),
      appState === "results" && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "margin-top-4", "aria-labelledby": "sandbox-results-title", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("h3", { id: "sandbox-results-title", className: "font-heading-md margin-bottom-1", children: [
          "AI draft for ",
          label(activeProtocol)
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "text-bold margin-top-0", children: t2("simulators.aiDraft") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("ul", { className: "usa-card-group", children: extractedVariables.map((variable, idx) => {
          return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("li", { className: "usa-card tablet:grid-col-6", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "usa-card__container", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "usa-card__header", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h4", { className: "usa-card__heading", children: variable.field }) }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "usa-card__body", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("strong", { children: "Value found:" }),
                " ",
                variable.value
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("strong", { children: "Model's evidence estimate:" }),
                " ",
                variable.statutorySufficiency.toFixed(1),
                " out of 1.",
                " ",
                "This is an unvalidated model estimate, not legal sufficiency or document acceptance."
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("strong", { children: "AI note:" }),
                " ",
                variable.complianceNote
              ] })
            ] })
          ] }) }, idx);
        }) })
      ] })
    ] })
  ] });
}

// src/components/PolicyManual.tsx
var import_react2 = __toESM(require_react(), 1);
var import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1);
var PHASE_QUERYING_MS = 600;
var PHASE_VERIFYING_MS = 1200;
var SAMPLE_POLICY_QUESTION = "How do I count overtime pay that changes each week?";
function PolicyManual() {
  const { t: t2 } = useStrings();
  const { activeCaseId, addEvent } = useCase();
  const [input, setInput] = (0, import_react2.useState)("");
  const [chatHistory, setChatHistory] = (0, import_react2.useState)([]);
  const [processingPhase, setProcessingPhase] = (0, import_react2.useState)("");
  const chatScrollRef = (0, import_react2.useRef)(null);
  (0, import_react2.useEffect)(() => {
    chatScrollRef.current?.scrollTo({ top: chatScrollRef.current.scrollHeight, behavior: "smooth" });
  }, [chatHistory, processingPhase]);
  const handleSubmit = async () => {
    if (!input.trim() || processingPhase || !activeCaseId) return;
    const userMessage = input.trim();
    setInput("");
    setChatHistory((prev) => [...prev, { role: "user", content: userMessage }]);
    setProcessingPhase(t2("simulators.policyManual.processing.analyzing"));
    const timers = [
      setTimeout(() => {
        setProcessingPhase(t2("simulators.policyManual.processing.querying"));
      }, PHASE_QUERYING_MS),
      setTimeout(() => {
        setProcessingPhase(t2("simulators.policyManual.processing.verifying"));
      }, PHASE_VERIFYING_MS)
    ];
    let result = { message: "UNKNOWN" };
    try {
      result = await routePolicyQuery(userMessage);
    } catch (error) {
      result = { message: error instanceof Error ? error.message : "Policy routing is unavailable. Try again.", error: true };
    } finally {
      timers.forEach(clearTimeout);
      setProcessingPhase("");
    }
    const node = result.message !== "UNKNOWN" ? STATE_RULES_ONTOLOGY[result.message] : null;
    addEvent(result.error ? "Policy Query Failed" : "Policy Query", result.error ? "Policy routing request failed; no match was determined." : `Policy query routed to ${result.message}.`, node?.statute);
    setChatHistory((prev) => [...prev, { role: "system", content: result }]);
  };
  const onFormSubmit = (event) => {
    event.preventDefault();
    void handleSubmit();
  };
  const renderSystemResponse = (content) => {
    if (content.error) return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("p", { role: "alert", children: [
      "The request failed: ",
      content.message,
      " No rule match was determined."
    ] });
    if (!content || content.message === "UNKNOWN") {
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "usa-alert usa-alert--warning usa-alert--slim margin-0", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "usa-alert__body", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "usa-alert__text", children: t2("simulators.policyManual.chat.unknownResponse") }) }) });
    }
    const node = STATE_RULES_ONTOLOGY[content.message];
    if (!node) {
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "margin-0", children: content.message });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "usa-card margin-0", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "usa-card__container margin-0", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "usa-card__header", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("h4", { className: "usa-card__heading", children: [
        t2("simulators.policyManual.chat.authoritativeRetrieval"),
        ": ",
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "usa-tag", children: node.ruleId })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "usa-card__body", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "text-bold", children: t2("simulators.aiDraft") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("p", { className: "sys-note", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("strong", { children: "Neural-to-rule trace:" }),
          " Gemini suggested ",
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("code", { children: node.ruleId }),
          ". The server checked its response structure and allowed ID. The explanation below is a preset lookup, not generated reasoning or solver verification. A person must check whether this rule actually applies."
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h5", { className: "font-heading-xs margin-bottom-05", children: t2("simulators.policyManual.chat.statutoryAuthority") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "margin-top-0", children: node.statute }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h5", { className: "font-heading-xs margin-bottom-05", children: t2("simulators.policyManual.chat.policyParameters") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "margin-top-0", children: node.explanation }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h5", { className: "font-heading-xs margin-bottom-05", children: t2("simulators.policyManual.chat.systemLogic") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("ol", { className: "usa-list margin-top-0", children: node.procedure.map((step) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("li", { children: step }, step)) })
      ] })
    ] }) });
  };
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "demo-widget", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(CaseNote, {}),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h3", { className: "font-heading-md margin-top-0 margin-bottom-05", children: t2("simulators.policyManual.header.title") }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "margin-top-0", children: t2("simulators.policyManual.header.subtitle") }),
    activeCaseId && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("p", { className: "text-base-dark", children: [
      t2("simulators.policyManual.chat.activeCase"),
      ": ",
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("strong", { children: activeCaseId }),
      ". Gemini suggests a match from three curated rules (overtime, students and utilities); the explanation and source shown below are preset content."
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { ref: chatScrollRef, className: "demo-chat", "aria-live": "polite", children: [
      chatHistory.map((msg, idx) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: `demo-chat__entry demo-chat__entry--${msg.role}`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "demo-chat__role", children: msg.role === "user" ? t2("simulators.policyManual.chat.userRole") : t2("simulators.policyManual.chat.systemRole") }),
        msg.role === "user" ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "demo-chat__question", children: msg.content }) : renderSystemResponse(msg.content)
      ] }, idx)),
      processingPhase && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "margin-y-1", children: processingPhase })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("form", { className: "usa-form maxw-full", onSubmit: onFormSubmit, children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("label", { className: "usa-label", htmlFor: "policy-question", children: "Your question" }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "usa-hint", id: "policy-question-hint", children: "This experiment covers only overtime income, student exemptions and utility deductions. Other questions may have no match." }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        "button",
        {
          className: "usa-button usa-button--outline margin-y-2",
          type: "button",
          onClick: () => {
            setInput(SAMPLE_POLICY_QUESTION);
            document.getElementById("policy-question")?.focus();
          },
          children: "Use example question"
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        "textarea",
        {
          className: "usa-textarea maxw-full",
          id: "policy-question",
          "aria-describedby": "policy-question-hint",
          rows: 3,
          value: input,
          onChange: (e) => {
            setInput(e.target.value);
          },
          onKeyDown: (e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              void handleSubmit();
            }
          },
          disabled: !activeCaseId || processingPhase !== ""
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { className: "usa-button margin-top-2", type: "submit", disabled: !input.trim() || processingPhase !== "" || !activeCaseId, children: "Ask the question" })
    ] })
  ] });
}

// src/components/ExtractionEngine.tsx
var import_react3 = __toESM(require_react(), 1);
var import_jsx_runtime4 = __toESM(require_jsx_runtime(), 1);
var MS_PER_SECOND = 1e3;
var JSON_INDENT = 2;
var SECONDS_DECIMALS = 2;
var EXAMPLE_RULE = "Participation in the SNAP program shall be limited to those households whose income is determined to be a substantial limiting factor. Gross income must not exceed 130 percent of the poverty line.";
function ExtractionEngine() {
  const { t: t2 } = useStrings();
  const { showToast } = useToast();
  const { activeCaseId, addEvent } = useCase();
  const [input, setInput] = (0, import_react3.useState)("");
  const [isProcessing, setIsProcessing] = (0, import_react3.useState)(false);
  const [activePipeline, setActivePipeline] = (0, import_react3.useState)(LOGIC_PIPELINES[0]);
  const [executionResult, setExecutionResult] = (0, import_react3.useState)(null);
  const handleExecute = async () => {
    if (!input.trim() || isProcessing || !activeCaseId) return;
    setIsProcessing(true);
    setExecutionResult(null);
    const startTime = performance.now();
    try {
      const result = await extractFormalLogic(input);
      const endTime = performance.now();
      setExecutionResult({
        query: input,
        referenceLabel: activePipeline.statute,
        status: "success",
        formalLogic: result.formalLogic,
        jsonSchema: typeof result.jsonSchema === "string" ? result.jsonSchema : JSON.stringify(result.jsonSchema, null, JSON_INDENT),
        executionTime: `${((endTime - startTime) / MS_PER_SECOND).toFixed(SECONDS_DECIMALS)} seconds`
      });
      addEvent("Rule Logic Draft", `Drafted SMT-LIB2 rule logic for ${activePipeline.statute}`, activePipeline.id);
      setInput("");
    } catch (error) {
      console.error("Logic Extraction Error:", error);
      const message = error instanceof Error && error.message ? error.message : "We could not draft the rule logic. Try again.";
      showToast(message, "error");
    } finally {
      setIsProcessing(false);
    }
  };
  const onFormSubmit = (event) => {
    event.preventDefault();
    void handleExecute();
  };
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "demo-widget", children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(CaseNote, {}),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h3", { className: "font-heading-md margin-top-0 margin-bottom-05", children: "Draft logic from a rule" }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "margin-top-0", children: "An AI model writes the draft. A person must check it before anyone uses it." }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("form", { className: "usa-form maxw-full", onSubmit: onFormSubmit, children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("label", { className: "usa-label", htmlFor: "logic-pipeline", children: "Session-log reference" }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "usa-hint", id: "logic-pipeline-hint", children: "This selection labels the session log and output only. The model receives the rule text you paste, not this selection." }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
        "select",
        {
          className: "usa-select maxw-full",
          id: "logic-pipeline",
          "aria-describedby": "logic-pipeline-hint",
          value: activePipeline.id,
          disabled: isProcessing,
          onChange: (e) => {
            const next = LOGIC_PIPELINES.find((pipeline) => pipeline.id === e.target.value);
            if (next) {
              setActivePipeline(next);
              setExecutionResult(null);
            }
          },
          children: LOGIC_PIPELINES.map((pipeline) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("option", { value: pipeline.id, children: [
            pipeline.label,
            ", ",
            pipeline.statute
          ] }, pipeline.id))
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("label", { className: "usa-label", htmlFor: "logic-input", children: "Paste the rule text" }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "usa-hint", id: "logic-input-hint", children: "The tool drafts the rule as SMT-LIB2 solver code and a JSON schema. AI writes the draft. No solver checks it." }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
        "button",
        {
          className: "usa-button usa-button--outline margin-y-2",
          type: "button",
          onClick: () => {
            setInput(EXAMPLE_RULE);
            document.getElementById("logic-input")?.focus();
          },
          children: "Use example rule"
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
        "textarea",
        {
          className: "usa-textarea maxw-full",
          id: "logic-input",
          "aria-describedby": "logic-input-hint logic-example",
          rows: 4,
          value: input,
          onChange: (e) => {
            setInput(e.target.value);
          },
          onKeyDown: (e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              void handleExecute();
            }
          },
          disabled: isProcessing
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("p", { className: "demo-example", id: "logic-example", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("strong", { children: "Example:" }),
        " \u201C",
        EXAMPLE_RULE,
        "\u201D"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { className: "usa-button", type: "submit", disabled: !input.trim() || isProcessing || !activeCaseId, children: "Draft the logic" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { "aria-live": "polite", children: [
      isProcessing && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "margin-top-3", children: "Drafting rule logic from the text\u2026" }),
      executionResult && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("section", { className: "margin-top-4", "aria-labelledby": "logic-results-title", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h3", { id: "logic-results-title", className: "font-heading-md margin-bottom-05", children: t2("simulators.aiDraft") }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("p", { className: "margin-top-0 text-base-dark", children: [
          "Reference label: ",
          executionResult.referenceLabel,
          " (not sent to the model). Took ",
          executionResult.executionTime,
          "."
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h4", { className: "font-heading-sm margin-bottom-05", children: "Rule text you entered" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("blockquote", { className: "demo-example margin-0", children: executionResult.query }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "grid-row grid-gap", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "desktop:grid-col-6", children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h4", { className: "font-heading-sm margin-bottom-05", children: "Draft logic in SMT-LIB2 (no solver has checked it)" }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("pre", { className: "demo-code", children: executionResult.formalLogic })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "desktop:grid-col-6", children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h4", { className: "font-heading-sm margin-bottom-05", children: "Draft rule definition in JSON" }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("pre", { className: "demo-code", children: executionResult.jsonSchema })
          ] })
        ] })
      ] })
    ] })
  ] });
}

// src/components/AuditDispatchModal.tsx
var import_react4 = __toESM(require_react(), 1);
var import_focus_trap_react = __toESM(require_focus_trap_react(), 1);
var import_jsx_runtime5 = __toESM(require_jsx_runtime(), 1);
var CLOSE_AFTER_SUCCESS_MS = 2500;
function AuditDispatchModal({ isOpen, onClose }) {
  const { activeCaseId, dispatchAuditTrail, isDispatching } = useCase();
  const [status, setStatus] = (0, import_react4.useState)("idle");
  const [errorMessage, setErrorMessage] = (0, import_react4.useState)("");
  const closeTimer = (0, import_react4.useRef)(null);
  const downloadContainer = (0, import_react4.useRef)(null);
  (0, import_react4.useEffect)(() => {
    if (!isOpen) {
      setStatus("idle");
      setErrorMessage("");
    }
    return () => {
      if (closeTimer.current !== null) clearTimeout(closeTimer.current);
    };
  }, [isOpen]);
  if (!isOpen) return null;
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setStatus("idle");
      if (!downloadContainer.current) throw new Error("Reopen the download window and try again.");
      await dispatchAuditTrail(downloadContainer.current);
      setStatus("success");
      closeTimer.current = setTimeout(() => {
        onClose();
      }, CLOSE_AFTER_SUCCESS_MS);
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error && err.message ? err.message : "The download failed.");
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_focus_trap_react.FocusTrap, { focusTrapOptions: {
    // StrictMode intentionally deactivates and reactivates effects on mount.
    // Closing from onDeactivate immediately dismissed a newly opened dialog.
    initialFocus: "#audit-modal-title",
    escapeDeactivates: false,
    clickOutsideDeactivates: false
  }, children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
    "div",
    {
      className: "usa-modal-wrapper is-visible",
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": "audit-modal-title",
      onKeyDown: (event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          event.stopPropagation();
          onClose();
        }
      },
      children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "usa-modal-overlay", onClick: (event) => {
        if (event.target === event.currentTarget) onClose();
      }, children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "usa-modal", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "usa-modal__content", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "usa-modal__main", ref: downloadContainer, children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h2", { className: "usa-modal__heading", id: "audit-modal-title", tabIndex: -1, children: "Download the session log" }),
          status === "success" ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "usa-prose", "aria-live": "polite", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { children: "Download requested. Check your browser\u2019s downloads." }) }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("form", { onSubmit: (e) => {
            void handleSubmit(e);
          }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "usa-prose", children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("p", { children: [
                "File name: ",
                /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("code", { children: [
                  "APS_AUDIT_LOG_",
                  activeCaseId,
                  ".json"
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { children: "The file stays on your device." })
            ] }),
            status === "error" && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "usa-alert usa-alert--error usa-alert--slim", role: "alert", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "usa-alert__body", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "usa-alert__text", children: errorMessage }) }) }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "usa-modal__footer", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("ul", { className: "usa-button-group", children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("li", { className: "usa-button-group__item", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "submit", className: "usa-button", disabled: isDispatching, children: isDispatching ? "Preparing file\u2026" : "Download the file" }) }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("li", { className: "usa-button-group__item", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "usa-button usa-button--outline", onClick: onClose, children: "Cancel" }) })
            ] }) })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "usa-button usa-modal__close", "aria-label": "Close this window", onClick: onClose, children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("svg", { className: "usa-icon", "aria-hidden": "true", focusable: "false", viewBox: "0 0 24 24", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
          "path",
          {
            fill: "currentColor",
            d: "M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"
          }
        ) }) })
      ] }) }) })
    }
  ) });
}

// src/components/demos/IncomeVerificationDemo.tsx
var import_react5 = __toESM(require_react(), 1);

// src/demos/snapCalculation.ts
var RULE_PERIOD = { from: "2025-10-01", to: "2026-09-30", id: "snap-fy2026-48-states-dc" };
var DEFAULT_FACTS = {
  householdSize: 1,
  earnedIncome: 1200,
  unearnedIncome: 0,
  dependentCare: 0,
  medicalExpenses: 0,
  shelterCosts: 0,
  hasElderlyOrDisabledMember: false,
  categoricallyEligible: false,
  initialMonth: true
};
var grossTable = [1696, 2292, 2888, 3483, 4079, 4675, 5271, 5867];
var netTable = [1305, 1763, 2221, 2680, 3138, 3596, 4055, 4513];
var maxTable = [298, 546, 785, 994, 1183, 1421, 1571, 1789];
var forSize = (table, size, extra) => size <= 8 ? table[size - 1] : table[7] + (size - 8) * extra;
var dollars = (n) => `$${n.toLocaleString("en-US")}`;
var roundPercent = (n, percent) => Math.floor((n * percent + 50) / 100);
function calculateSnap(facts, date = "2026-01-15", jurisdiction = "MD") {
  if (!["MD", "PA"].includes(jurisdiction)) throw new Error("This demonstration supports only the MD and PA fixtures, not this jurisdiction.");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(Date.parse(date)) || new Date(date).toISOString().slice(0, 10) !== date || date < RULE_PERIOD.from || date > RULE_PERIOD.to) {
    throw new Error("No demo rule set covers that date. Use October 1, 2025 through September 30, 2026.");
  }
  for (const key of ["householdSize", "earnedIncome", "unearnedIncome", "dependentCare", "medicalExpenses", "shelterCosts"]) {
    const max = key === "householdSize" ? 17 : 1e6;
    if (!Number.isInteger(facts[key]) || facts[key] < (key === "householdSize" ? 1 : 0) || facts[key] > max)
      throw new Error(`${key} must be a whole number within the supported range.`);
  }
  for (const key of ["hasElderlyOrDisabledMember", "categoricallyEligible", "initialMonth"]) {
    if (typeof facts[key] !== "boolean") throw new Error(`${key} must be true or false.`);
  }
  const steps = [];
  const step = (title, rule, calculation, result, cite) => steps.push({ title, rule, calculation, result, cite });
  const size = facts.householdSize;
  const grossIncome = facts.earnedIncome + facts.unearnedIncome;
  const grossLimit = forSize(grossTable, size, 596);
  const netLimit = forSize(netTable, size, 459);
  const maximum = forSize(maxTable, size, 218);
  const grossApplies = !facts.categoricallyEligible && !facts.hasElderlyOrDisabledMember;
  let outcome = grossApplies && grossIncome > grossLimit ? "not_eligible_gross" : "benefit";
  let reason = outcome !== "benefit" ? `Gross income of ${dollars(grossIncome)} is over the limit of ${dollars(grossLimit)}.` : "";
  step(
    "Gross income test",
    grossApplies ? "Compare gross income with the household-size limit." : "Income test exception in this fixture.",
    `${dollars(grossIncome)} compared with ${dollars(grossLimit)}`,
    grossApplies ? grossIncome <= grossLimit ? "Yes" : "No" : "Skipped",
    grossApplies ? "7 CFR 273.9(a)(1)" : "7 CFR 273.10(e)(2)(i)"
  );
  const earned = roundPercent(facts.earnedIncome, 20);
  const standard = size >= 6 ? 299 : [209, 209, 209, 223, 261][size - 1];
  step(
    "Earned income deduction",
    "Deduct 20 percent of earned income, rounded to the nearest dollar.",
    `20% \xD7 ${dollars(facts.earnedIncome)}`,
    dollars(earned),
    "7 CFR 273.9(d)(2)"
  );
  step("Standard deduction", "Fixed amount by household size in the FY2026 source table.", "Fiscal year table", dollars(standard), "7 CFR 273.9(d)(1)");
  let other = facts.dependentCare;
  if (facts.hasElderlyOrDisabledMember && facts.medicalExpenses > 0) {
    const medical = Math.max(0, facts.medicalExpenses - 35);
    other += medical;
    step(
      "Medical expenses deduction",
      "For an elderly or disabled member, deduct medical costs above $35.",
      `${dollars(facts.medicalExpenses)} \u2212 $35`,
      dollars(medical),
      "7 CFR 273.10(e)(1)(i)(D)"
    );
  }
  if (facts.dependentCare > 0) step(
    "Dependent care deduction",
    "Deduct allowable dependent care costs.",
    dollars(facts.dependentCare),
    dollars(facts.dependentCare),
    "7 CFR 273.10(e)(1)(i)(E)"
  );
  const beforeShelter = Math.max(0, grossIncome - earned - standard - other);
  const half = roundPercent(beforeShelter, 50);
  const excess = Math.max(0, facts.shelterCosts - half);
  const shelter = facts.shelterCosts <= 0 ? 0 : facts.hasElderlyOrDisabledMember ? excess : Math.min(excess, 744);
  if (facts.shelterCosts > 0) step(
    "Excess shelter deduction",
    facts.hasElderlyOrDisabledMember ? "No shelter cap for this household." : "Shelter deduction capped at $744.",
    `${dollars(facts.shelterCosts)} \u2212 ${dollars(half)}, with applicable cap`,
    dollars(shelter),
    "7 CFR 273.10(e)(1)(i)(H) and (I)"
  );
  const netIncome = Math.max(0, beforeShelter - shelter);
  if (!facts.categoricallyEligible && netIncome > netLimit && outcome === "benefit") {
    outcome = "not_eligible_net";
    reason = `Net income of ${dollars(netIncome)} is over the limit of ${dollars(netLimit)}.`;
  }
  step(
    "Net income test",
    facts.categoricallyEligible ? "Categorically eligible household skips this test." : `Net limit: ${dollars(netLimit)}.`,
    `${dollars(grossIncome)} \u2212 deductions`,
    dollars(netIncome),
    facts.hasElderlyOrDisabledMember ? "7 CFR 273.10(e)(2)(i)" : "7 CFR 273.9(a)(2)"
  );
  const householdShare = Math.floor((netIncome * 30 + 99) / 100);
  step("Share the household pays", "30 percent of net income, rounded up.", `30% \xD7 ${dollars(netIncome)}`, dollars(householdShare), "7 CFR 273.10(e)(2)(ii)(A)");
  const allotment = maximum - householdShare;
  let benefit = 0;
  let benefitRule = "Maximum benefit minus household share.";
  let benefitCite = "7 CFR 273.10(e)(2)(ii)(A)";
  if (outcome === "benefit") {
    if (facts.initialMonth && allotment < 10) {
      outcome = "no_benefit_initial_month";
      reason = "The first month benefit would be under $10, so none is issued.";
      benefitRule = reason;
      benefitCite = "7 CFR 273.10(e)(2)(ii)(B)";
    } else if (size <= 2 && !facts.initialMonth) {
      benefit = Math.max(allotment, 24);
      if (allotment < 24) {
        benefitRule = "Minimum ongoing benefit for 1 or 2 people: $24.";
        benefitCite = "7 CFR 273.10(e)(2)(ii)(C)";
      }
    } else if (allotment <= 0) {
      outcome = "no_benefit";
      reason = "Net income is too high for any benefit.";
      benefitCite = "7 CFR 273.10(e)(2)(iii)";
    } else benefit = allotment;
  }
  step("Monthly benefit", benefitRule, `${dollars(maximum)} \u2212 ${dollars(householdShare)}`, dollars(benefit), benefitCite);
  return { ruleSetId: RULE_PERIOD.id, outcome, reason, eligible: benefit > 0, benefit, grossIncome, netIncome, householdShare, allotmentBeforeMinimum: allotment, steps };
}

// src/demos/workflows.ts
function newIncome() {
  return {
    status: "awaiting_applicant",
    facts: { ...DEFAULT_FACTS },
    date: "2026-01-15",
    jurisdiction: "MD",
    source: null,
    reportedMonthly: null,
    evidenceMonthly: null,
    confirmed: false,
    decision: null,
    records: [{ role: "system", action: "Created fictional case SYN-INCOME-001." }]
  };
}
function incomeTransition(state, role, action) {
  const next = { ...state, records: [...state.records] };
  const require2 = (allowed) => {
    if (!allowed) throw new Error("This role or case stage cannot perform that action.");
  };
  if (!["submit", "confirm", "approve", "deny", "escalate", "return", "reopen"].includes(action.type)) throw new Error("Unsupported income action.");
  if (action.type === "submit") {
    require2(role === "applicant" && state.status === "awaiting_applicant");
    if (!["employer_record", "pay_stub"].includes(action.source)) throw new Error("Unsupported evidence source.");
    next.facts = { ...action.facts, earnedIncome: action.source === "employer_record" ? 1200 : action.facts.earnedIncome };
    calculateSnap(next.facts, action.date, action.jurisdiction);
    next.date = action.date;
    next.jurisdiction = action.jurisdiction;
    next.source = action.source;
    next.reportedMonthly = action.facts.earnedIncome;
    next.evidenceMonthly = next.facts.earnedIncome;
    next.confirmed = action.source === "employer_record";
    next.status = action.source === "employer_record" ? "ready" : "needs_confirmation";
  } else if (action.type === "confirm") {
    require2(role === "caseworker" && state.status === "needs_confirmation");
    if (action.amount !== state.evidenceMonthly) {
      throw new Error(`Confirm the submitted pay stub amount of $${state.evidenceMonthly}. This fixed demo does not support correcting evidence.`);
    }
    next.facts = { ...state.facts, earnedIncome: action.amount };
    calculateSnap(next.facts, state.date, state.jurisdiction);
    next.status = "ready";
    next.confirmed = true;
  } else if (action.type === "escalate") {
    require2(role === "caseworker" && ["ready", "needs_confirmation"].includes(state.status));
    next.previousStatus = state.status;
    next.status = "with_supervisor";
  } else if (action.type === "return") {
    require2(role === "supervisor" && state.status === "with_supervisor");
    next.status = state.previousStatus;
  } else if (action.type === "reopen") {
    require2(role === "caseworker" && state.status === "decided");
    next.status = "ready";
    next.decision = null;
  } else {
    require2(role === "caseworker" && state.status === "ready");
    if (!state.confirmed || state.facts.earnedIncome !== state.evidenceMonthly) {
      throw new Error("A decision requires confirmed income that matches the submitted evidence.");
    }
    const result = calculateSnap(state.facts, state.date, state.jurisdiction);
    if (action.type === "approve" !== result.eligible) throw new Error("The decision must agree with this fixture calculation.");
    next.status = "decided";
    next.decision = action.type;
  }
  const reason = action.type === "escalate" ? "Worker requests a second look at the synthetic evidence before deciding." : action.type === "reopen" ? "Worker reopens the fictional case for another review of the recorded decision." : action.type === "return" ? "Supervisor reviewed the synthetic evidence; return to caseworker." : "";
  next.records.push({
    role,
    action: `${action.type}: ${next.status}${next.source ? ` (${next.source})` : ""}.${reason ? ` ${reason}` : ""}`,
    details: {
      caseId: "SYN-INCOME-001",
      source: next.source,
      facts: { ...next.facts },
      date: next.date,
      jurisdiction: next.jurisdiction,
      reportedMonthly: next.reportedMonthly,
      evidenceMonthly: next.evidenceMonthly,
      confirmed: next.confirmed,
      ...next.status === "decided" ? { decision: next.decision, calculation: calculateSnap(next.facts, next.date, next.jurisdiction) } : {}
    }
  });
  return next;
}
var QC_STAGES = ["Open", "Field investigation", "Determination", "File assembly", "Supervisory review", "Cleared", "Transmitted"];
function newQc() {
  return {
    stage: 0,
    evidence: false,
    comparison: false,
    assembly: false,
    finding: null,
    comment: "",
    draft: false,
    records: [{ role: "system", action: "Imported fictional active SNAP case SYN-QC-001; assigned to reviewer." }]
  };
}
function qcTransition(state, role, action, fresh = false) {
  const next = { ...state, records: [...state.records] };
  const require2 = (allowed, message = "This role or review stage cannot perform that action.") => {
    if (!allowed) throw new Error(message);
  };
  switch (action.type) {
    case "evidence":
      require2(role === "reviewer" && state.stage === 1);
      next.evidence = true;
      break;
    case "compare":
      require2(role === "reviewer" && state.stage === 2 && state.evidence);
      next.comparison = true;
      break;
    case "finding":
      require2(role === "reviewer" && state.stage === 2 && state.comparison);
      if (action.value !== "no_error") throw new Error("This equal-amount fixture supports only a no-error finding. No other findings are modeled.");
      next.finding = action.value;
      break;
    case "assemble":
      require2(role === "reviewer" && state.stage === 3 && state.finding !== null);
      next.assembly = true;
      break;
    case "advance":
      require2(role === "reviewer" && state.stage < 4);
      require2(state.stage === 0 || state.stage === 1 && state.evidence || state.stage === 2 && state.comparison && state.finding !== null || state.stage === 3 && state.assembly, "Complete the evidence, comparison, finding or file assembly for this stage first.");
      next.stage++;
      break;
    case "return":
      require2(role === "supervisor" && state.stage === 4);
      require2(fresh, "Fresh authentication is required in the source system. Simulate it before continuing.");
      require2(action.comment.trim().length > 0, "A supervisor return requires a comment.");
      next.stage = 2;
      next.comparison = false;
      next.finding = null;
      next.assembly = false;
      next.comment = action.comment.trim();
      break;
    case "clear":
      require2(role === "supervisor" && state.stage === 4 && state.finding !== null);
      require2(fresh, "Fresh authentication is required in the source system. Simulate it before continuing.");
      next.stage = 5;
      break;
    case "draft":
      require2(role === "director" && state.stage === 5 && !state.draft);
      next.draft = true;
      break;
    case "release":
      require2(role === "director" && state.stage === 5 && state.draft);
      require2(fresh, "Fresh authentication is required in the source system. Simulate it before continuing.");
      next.stage = 6;
      break;
    default:
      throw new Error("Unsupported QC action.");
  }
  next.records.push({
    role,
    action: `${action.type}${action.type === "finding" ? ` (${action.value})` : ""}: ${QC_STAGES[next.stage]}${action.type === "return" ? ` \u2014 ${next.comment}` : ""}.`,
    details: {
      caseId: "SYN-QC-001",
      certifiedAmount: 144,
      reviewedAmount: 144,
      finding: next.finding,
      evidence: next.evidence,
      comparison: next.comparison,
      assembly: next.assembly,
      simulated: true
    }
  });
  return next;
}

// src/components/demos/shared.tsx
var import_jsx_runtime6 = __toESM(require_jsx_runtime(), 1);
function downloadJson(filename, data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
var INCOME_REV = "0e00bf4b95c84a1f46c39fe9ca4471e2c8f2ed7b";
var QC_REV = "d605b31cdedf801409908c7721b84c933fe98e2f";
var income = (path) => `https://github.com/Nash0984/income-verification-screens/blob/${INCOME_REV}/${path}`;
var qc = (path) => `https://github.com/Nash0984/qc_platform/blob/${QC_REV}/${path}`;
var INCOME_SOURCES = [
  { id: "S11", label: "Transparent SNAP calculation and input validation (calculateSnapBenefit.js)", href: income("src/calculation/calculateSnapBenefit.js#L1-L287") },
  { id: "S12", label: "Calculation, boundary, effective-date and fixture assertions (calculation.test.js)", href: income("tests/calculation.test.js#L1-L145") },
  { id: "S13", label: "Rule-shape validation and effective-date selection (snapRules.js)", href: income("src/calculation/snapRules.js#L1-L82") },
  { id: "Income workflow", label: "Worker confirmation, decisions, escalation and reopening", href: income("src/cases/caseService.js") },
  { id: "Applicant workflow", label: "Employer records and pay statement submission", href: income("src/applications/applicationService.js") },
  { id: "Rule fixture", label: "Dated FY2026 federal tables (not independently validated)", href: income("rules/snap-fy2026.json") }
];
var QC_SOURCES = [
  { id: "S14", label: "Review suggestions, unavailable states and comparison worklist (second_look_service.ts)", href: qc("server/domain/second_look_service.ts#L1-L545") },
  { id: "S15", label: "Readable learned rules, later-period confirmation and model cards (second_look_train.ts)", href: qc("server/domain/second_look_train.ts#L1-L401") },
  { id: "S16", label: "Newer source-check record and synthetic-only restrictions (REAL_DATA_READINESS.md)", href: qc("docs/REAL_DATA_READINESS.md#L1-L116") },
  { id: "S17", label: "Reviewer, supervisor and director workflow assertions (workflow.test.ts)", href: qc("test/workflow.test.ts#L1") }
];
function SourceList({ title, sources, revision }) {
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "sys-sources", children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h4", { className: "margin-top-0 margin-bottom-1", children: title }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("p", { className: "margin-top-0", children: [
      "Pinned to revision ",
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("code", { className: "sys-code", children: revision }),
      ". Evidence IDs match docs/software-capability-review/sources.md."
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("ul", { className: "usa-list", children: sources.map((s) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("li", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("strong", { children: [
        s.id,
        ":"
      ] }),
      " ",
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("a", { className: "usa-link", href: s.href, target: "_blank", rel: "noreferrer", children: [
        s.label,
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "usa-sr-only", children: " (opens in a new tab)" })
      ] })
    ] }, s.id)) })
  ] });
}
function RecordList({ id, records }) {
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("section", { "aria-labelledby": id, className: "margin-top-3", children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("h4", { id, className: "margin-y-1", children: [
      "Case record (",
      records.length,
      " actions)"
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("ol", { className: "sys-records", children: records.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("li", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "sys-records__role", children: r.role }),
      " ",
      r.action
    ] }, i)) })
  ] });
}
function RoleSelector({ name, legend, roles, value, onChange }) {
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("fieldset", { className: "usa-fieldset sys-roles", children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("legend", { className: "usa-legend margin-top-0", children: legend }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "sys-roles__options", children: roles.map((r) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "usa-radio", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        "input",
        {
          className: "usa-radio__input usa-radio__input--tile",
          id: `${name}-${r.value}`,
          type: "radio",
          name,
          value: r.value,
          checked: value === r.value,
          onChange: () => {
            onChange(r.value);
          }
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("label", { className: "usa-radio__label", htmlFor: `${name}-${r.value}`, children: r.label })
    ] }, r.value)) })
  ] });
}
function ErrorAlert({ message, id }) {
  if (!message) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { id, className: "usa-alert usa-alert--error usa-alert--slim margin-y-2", role: "alert", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "usa-alert__body", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "usa-alert__text", children: message }) }) });
}

// src/components/demos/IncomeVerificationDemo.tsx
var import_jsx_runtime7 = __toESM(require_jsx_runtime(), 1);
var P = "income";
var PAY_STUBS = [
  { value: 1350, label: "Pay stub A: $1,350 gross per month (passes the gross test for 1 person)" },
  { value: 1950, label: "Pay stub B: $1,950 gross per month (fails the gross test for 1 person)" }
];
var AMOUNT_OPTIONS = [0, 100, 250, 500];
var SHELTER_OPTIONS = [0, 600, 900, 1400];
var DATES = [
  { value: "2025-10-01", label: "October 1, 2025 (first day of FY2026 fixture)" },
  { value: "2026-01-15", label: "January 15, 2026" },
  { value: "2026-09-30", label: "September 30, 2026 (last day of FY2026 fixture)" },
  { value: "2026-10-15", label: "October 15, 2026 (unsupported: no rule set)" }
];
var JURISDICTIONS = [
  { value: "MD", label: "Maryland (demo fixture)" },
  { value: "PA", label: "Pennsylvania (demo fixture)" },
  { value: "VA", label: "Virginia (unsupported: no fixture)" }
];
var REASONS = {
  escalate: "Fixed synthetic reason: worker requests a second look at the synthetic evidence before deciding.",
  return: "Fixed synthetic reason: supervisor reviewed the evidence and returns the case to the worker to finish.",
  reopen: "Fixed synthetic reason: worker reopens the fictional case for another review of the recorded decision."
};
var STATUS_LABEL = {
  awaiting_applicant: "Awaiting applicant",
  needs_confirmation: "Needs worker confirmation of income",
  ready: "Ready for decision",
  with_supervisor: "With supervisor",
  decided: "Decided (simulated)"
};
var money = (n) => `$${n.toLocaleString("en-US")}`;
function IncomeVerificationDemo() {
  const [state, setState] = (0, import_react5.useState)(newIncome);
  const [role, setRole] = (0, import_react5.useState)("applicant");
  const [source, setSource] = (0, import_react5.useState)("employer_record");
  const [stub, setStub] = (0, import_react5.useState)(1350);
  const [facts, setFacts] = (0, import_react5.useState)({ ...DEFAULT_FACTS });
  const [date, setDate] = (0, import_react5.useState)("2026-01-15");
  const [jurisdiction, setJurisdiction] = (0, import_react5.useState)("MD");
  const [confirmAmount, setConfirmAmount] = (0, import_react5.useState)(1350);
  const [reasons, setReasons] = (0, import_react5.useState)([]);
  const [error, setError] = (0, import_react5.useState)(null);
  const [status, setStatus] = (0, import_react5.useState)("");
  const act = (action) => {
    try {
      const next = incomeTransition(state, role, action);
      setState(next);
      setError(null);
      if (REASONS[action.type]) setReasons((r) => [...r, `${action.type}: ${REASONS[action.type]}`]);
      setStatus(`${action.type} recorded. Status: ${STATUS_LABEL[next.status]}.`);
    } catch (e) {
      setError(e instanceof Error ? e.message : "That action could not be completed.");
      setStatus("");
    }
  };
  const reset = () => {
    setState(newIncome());
    setRole("applicant");
    setSource("employer_record");
    setStub(1350);
    setFacts({ ...DEFAULT_FACTS });
    setDate("2026-01-15");
    setJurisdiction("MD");
    setConfirmAmount(1350);
    setReasons([]);
    setError(null);
    setStatus("Income verification demo reset.");
  };
  const setNum = (key, v) => {
    setFacts((f) => ({ ...f, [key]: Number(v) }));
  };
  const setBool = (key, v) => {
    setFacts((f) => ({ ...f, [key]: v }));
  };
  let calc = null;
  let calcError = null;
  if (state.source && state.confirmed) {
    try {
      calc = calculateSnap(state.facts, state.date, state.jurisdiction);
    } catch (e) {
      calcError = e instanceof Error ? e.message : "Calculation unavailable.";
    }
  }
  const reported = state.reportedMonthly === null ? "Not submitted" : money(state.reportedMonthly);
  const numSelect = (key, label, options) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "usa-form-group", children: [
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("label", { className: "usa-label", htmlFor: `${P}-${key}`, children: label }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("select", { className: "usa-select", id: `${P}-${key}`, value: String(facts[key]), onChange: (e) => {
      setNum(key, e.target.value);
    }, children: options.map((o) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: o, children: money(o) }, o)) })
  ] });
  const check = (key, label) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "usa-checkbox", children: [
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("input", { className: "usa-checkbox__input", id: `${P}-${key}`, type: "checkbox", checked: Boolean(facts[key]), onChange: (e) => {
      setBool(key, e.target.checked);
    } }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("label", { className: "usa-checkbox__label", htmlFor: `${P}-${key}`, children: label })
  ] });
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "demo-widget sys-demo", children: [
    /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "sys-demo__bar", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
        RoleSelector,
        {
          name: `${P}-role`,
          legend: "View the case as",
          value: role,
          onChange: (r) => {
            setRole(r);
            setError(null);
          },
          roles: [{ value: "applicant", label: "Applicant" }, { value: "caseworker", label: "Caseworker" }, { value: "supervisor", label: "Supervisor" }]
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("dl", { className: "sys-status", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("dt", { children: "Fictional case" }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("dd", { children: "SYN-INCOME-001" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("dt", { children: "Status" }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("dd", { "data-testid": "status-income", children: STATUS_LABEL[state.status] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("dt", { children: "Evidence" }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("dd", { children: state.source === "employer_record" ? "Employer record fixture" : state.source === "pay_stub" ? "Pay stub fixture" : "None yet" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { "aria-live": "polite", className: "sys-live", children: status }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(ErrorAlert, { id: `${P}-error`, message: error }),
    role === "applicant" && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { "aria-labelledby": `${P}-app-title`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h3", { id: `${P}-app-title`, className: "margin-top-2", children: "Applicant: report income" }),
      state.status !== "awaiting_applicant" && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "sys-note", children: "The application is submitted. Switch to the caseworker view to continue, or reset the demo." }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("fieldset", { className: "usa-fieldset", disabled: state.status !== "awaiting_applicant", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("legend", { className: "usa-legend", children: "Income evidence" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "usa-radio", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("input", { className: "usa-radio__input", id: `${P}-src-employer`, type: "radio", name: `${P}-src`, checked: source === "employer_record", onChange: () => {
            setSource("employer_record");
          } }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("label", { className: "usa-radio__label", htmlFor: `${P}-src-employer`, children: "Employer record fixture: $1,200 per month (fixed, no live lookup)" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "usa-radio", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("input", { className: "usa-radio__input", id: `${P}-src-stub`, type: "radio", name: `${P}-src`, checked: source === "pay_stub", onChange: () => {
            setSource("pay_stub");
          } }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("label", { className: "usa-radio__label", htmlFor: `${P}-src-stub`, children: "Synthetic pay stub fixture (a worker must confirm the monthly amount)" })
        ] }),
        source === "pay_stub" && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "usa-form-group", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("label", { className: "usa-label", htmlFor: `${P}-stub`, children: "Pay stub fixture" }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("select", { className: "usa-select", id: `${P}-stub`, value: stub, onChange: (e) => {
            setStub(Number(e.target.value));
            setConfirmAmount(Number(e.target.value));
          }, children: PAY_STUBS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: s.value, children: s.label }, s.value)) })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("fieldset", { className: "usa-fieldset margin-top-3", disabled: state.status !== "awaiting_applicant", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("legend", { className: "usa-legend", children: "Household facts (bounded choices only)" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "sys-grid", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "usa-form-group", children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("label", { className: "usa-label", htmlFor: `${P}-householdSize`, children: "Household size" }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("select", { className: "usa-select", id: `${P}-householdSize`, value: facts.householdSize, onChange: (e) => {
              setNum("householdSize", e.target.value);
            }, children: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: n, children: n }, n)) })
          ] }),
          numSelect("unearnedIncome", "Unearned income per month", AMOUNT_OPTIONS),
          numSelect("dependentCare", "Dependent care per month", AMOUNT_OPTIONS),
          numSelect("medicalExpenses", "Medical expenses per month", AMOUNT_OPTIONS),
          numSelect("shelterCosts", "Shelter costs per month", SHELTER_OPTIONS)
        ] }),
        check("hasElderlyOrDisabledMember", "Household has an elderly or disabled member"),
        check("categoricallyEligible", "Household is categorically eligible (fixture flag)"),
        check("initialMonth", "This is the initial month of benefits")
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("fieldset", { className: "usa-fieldset margin-top-3", disabled: state.status !== "awaiting_applicant", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("legend", { className: "usa-legend", children: "Rule date and jurisdiction" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "sys-grid", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "usa-form-group", children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("label", { className: "usa-label", htmlFor: `${P}-date`, children: "Benefit date" }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "select",
              {
                className: "usa-select",
                id: `${P}-date`,
                value: date,
                "aria-describedby": `${P}-rule-hint${error ? ` ${P}-error` : ""}`,
                "aria-invalid": Boolean(error && error.includes("date")),
                onChange: (e) => {
                  setDate(e.target.value);
                  setError(null);
                },
                children: DATES.map((d) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: d.value, children: d.label }, d.value))
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "usa-form-group", children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("label", { className: "usa-label", htmlFor: `${P}-state`, children: "Jurisdiction" }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "select",
              {
                className: "usa-select",
                id: `${P}-state`,
                value: jurisdiction,
                "aria-describedby": `${P}-rule-hint${error ? ` ${P}-error` : ""}`,
                "aria-invalid": Boolean(error && error.includes("jurisdiction")),
                onChange: (e) => {
                  setJurisdiction(e.target.value);
                  setError(null);
                },
                children: JURISDICTIONS.map((j) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: j.value, children: j.label }, j.value))
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "usa-hint", id: `${P}-rule-hint`, children: "Unsupported dates and states stop with an error. The demo never falls back to another rule set." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
        "button",
        {
          type: "button",
          className: "usa-button margin-top-2",
          disabled: state.status !== "awaiting_applicant",
          onClick: () => {
            act({ type: "submit", source, facts: { ...facts, earnedIncome: source === "pay_stub" ? stub : facts.earnedIncome }, date, jurisdiction });
          },
          children: "Submit fictional application"
        }
      )
    ] }),
    role === "caseworker" && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { "aria-labelledby": `${P}-cw-title`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h3", { id: `${P}-cw-title`, className: "margin-top-2", children: "Caseworker: verify and decide" }),
      !state.source && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "sys-note", children: "No application yet. Switch to the applicant view to submit one." }),
      state.source && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("dl", { className: "sys-compare", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("dt", { children: "Reported income" }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("dd", { children: reported })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("dt", { children: "Confirmed income" }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("dd", { children: !state.confirmed ? "Awaiting worker confirmation" : money(state.facts.earnedIncome) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("dt", { children: "Rule set" }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("dd", { children: [
              RULE_PERIOD.id,
              ", ",
              state.jurisdiction,
              ", ",
              state.date
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("details", { className: "sys-details", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("summary", { children: "Inspect fixed fictional evidence" }),
          state.source === "employer_record" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { children: "Employer record fixture: Harbor Point Logistics (fictional), monthly gross wages $1,200. Fixed value, not a live employer or agency lookup." }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("p", { children: [
            "Synthetic pay stub fixture: Linden Street Bakery (fictional), monthly gross ",
            money(state.evidenceMonthly),
            ". The worker must confirm the whole monthly amount before a decision."
          ] })
        ] }),
        state.status === "needs_confirmation" && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "usa-form-group", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("label", { className: "usa-label", htmlFor: `${P}-confirm`, children: "Confirm the whole monthly amount from the pay stub fixture" }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "usa-hint", id: `${P}-confirm-hint`, children: "Match the submitted fixture exactly. Corrected evidence is not modeled in this demo." }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
            "select",
            {
              className: "usa-select",
              id: `${P}-confirm`,
              value: confirmAmount,
              "aria-describedby": `${P}-confirm-hint${error ? ` ${P}-error` : ""}`,
              "aria-invalid": Boolean(error && error.includes("pay stub amount")),
              onChange: (e) => {
                setConfirmAmount(Number(e.target.value));
                setError(null);
              },
              children: PAY_STUBS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("option", { value: s.value, children: [
                money(s.value),
                " per month"
              ] }, s.value))
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", className: "usa-button margin-top-1", onClick: () => {
            act({ type: "confirm", amount: confirmAmount });
          }, children: "Confirm monthly amount" })
        ] }),
        calcError && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(ErrorAlert, { message: calcError }),
        calc && state.status !== "needs_confirmation" && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("p", { className: "sys-result", children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("strong", { children: "Simulated result:" }),
            " ",
            calc.eligible ? `Eligible in this fixture, ${money(calc.benefit)} per month.` : `Not eligible in this fixture. ${calc.reason}`,
            " This is not an official decision."
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "usa-table-container--scrollable", tabIndex: 0, role: "region", "aria-label": "Calculation steps", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("table", { className: "usa-table usa-table--borderless usa-table--stacked sys-table", children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("caption", { children: "Deterministic calculation, step by step" }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("tr", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("th", { scope: "col", children: "Step" }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("th", { scope: "col", children: "Rule" }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("th", { scope: "col", children: "Calculation" }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("th", { scope: "col", children: "Result" }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("th", { scope: "col", children: "Citation" })
            ] }) }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("tbody", { children: calc.steps.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("tr", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("th", { scope: "row", "data-label": "Step", children: [
                i + 1,
                ". ",
                s.title
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("td", { "data-label": "Rule", children: s.rule }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("td", { "data-label": "Calculation", children: s.calculation }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("td", { "data-label": "Result", children: s.result }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("td", { "data-label": "Citation", children: s.cite })
            ] }, i)) })
          ] }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "sys-actions", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", className: "usa-button", disabled: state.status !== "ready", onClick: () => {
            act({ type: "approve" });
          }, children: "Approve (simulated)" }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", className: "usa-button usa-button--secondary", disabled: state.status !== "ready", onClick: () => {
            act({ type: "deny" });
          }, children: "Deny (simulated)" }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", className: "usa-button usa-button--outline", disabled: !["ready", "needs_confirmation"].includes(state.status), onClick: () => {
            act({ type: "escalate" });
          }, children: "Escalate to supervisor" }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", className: "usa-button usa-button--outline", disabled: state.status !== "decided", onClick: () => {
            act({ type: "reopen" });
          }, children: "Reopen" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "usa-hint", children: "The decision must agree with the fixture calculation; a mismatched choice is refused." })
      ] })
    ] }),
    role === "supervisor" && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { "aria-labelledby": `${P}-sup-title`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h3", { id: `${P}-sup-title`, className: "margin-top-2", children: "Supervisor: review escalation" }),
      state.status === "with_supervisor" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { children: REASONS.escalate }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "sys-note", children: "No case is waiting. A caseworker must escalate first." }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", className: "usa-button", disabled: state.status !== "with_supervisor", onClick: () => {
        act({ type: "return" });
      }, children: "Return to caseworker" })
    ] }),
    reasons.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { "aria-labelledby": `${P}-reasons`, className: "margin-top-3", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h4", { id: `${P}-reasons`, className: "margin-y-1", children: "Recorded reasons (fixed synthetic text)" }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("ul", { className: "usa-list", children: reasons.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("li", { children: r }, i)) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(RecordList, { id: `${P}-records`, records: state.records }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "sys-actions", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", className: "usa-button usa-button--outline", onClick: () => {
        downloadJson("synthetic-income-case.json", { synthetic: true, case: "SYN-INCOME-001", state, reasons });
      }, children: "Download synthetic case JSON" }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", className: "usa-button usa-button--unstyled sys-reset", onClick: reset, children: "Reset this demo only" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("details", { className: "sys-details margin-top-3", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("summary", { children: "Source boundaries and what this simulation does not do" }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("ul", { className: "usa-list", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("li", { children: [
          "Rule dates are the FY2026 fixture: ",
          RULE_PERIOD.from,
          " through ",
          RULE_PERIOD.to,
          ". Other dates stop with an error."
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("li", { children: "The source uses federal tables for the 48 states and DC; this demo has only MD and PA fixtures. Other states stop with an error." }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("li", { children: "State rounding is simplified to the source's whole-dollar rules." }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("li", { children: "Citations show which rule each step follows. They are not legal validation." }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("li", { children: "No nonfinancial eligibility (identity, residency, work rules, citizenship) is checked." }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("li", { children: "No live employer or agency data, authentication or network requests. Nothing is stored after you leave." }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("li", { children: "Results are simulated and never an official decision." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(SourceList, { title: "Source evidence (S11 to S13)", sources: INCOME_SOURCES, revision: INCOME_REV })
    ] })
  ] });
}

// src/components/demos/SnapQcDemo.tsx
var import_react6 = __toESM(require_react(), 1);
var import_jsx_runtime8 = __toESM(require_jsx_runtime(), 1);
var P2 = "qc";
var FINDINGS = [
  { value: "no_error", label: "No error", rationale: "Certified and reviewed amounts match in the fixed fixture ($144 and $144)." }
];
var ASSEMBLY_CHECKLIST = [
  "Field investigation narrative (fixed synthetic): household composition and income sources confirmed against the case file summary.",
  "Determination narrative (fixed synthetic): reviewed allotment of $144 equals certified allotment of $144; finding recorded as no error.",
  "Document checklist: pay stub summaries (4 weeks), lease summary ($850 rent), utility bill summary, comparison worksheet."
];
var RETURN_COMMENTS = [
  "Re-check the shelter cost verification before finalizing.",
  "Document how the earned income was verified."
];
function SnapQcDemo() {
  const [state, setState] = (0, import_react6.useState)(newQc);
  const [role, setRole] = (0, import_react6.useState)("reviewer");
  const finding = "no_error";
  const [comment, setComment] = (0, import_react6.useState)("");
  const [fresh, setFresh] = (0, import_react6.useState)(false);
  const [error, setError] = (0, import_react6.useState)(null);
  const [status, setStatus] = (0, import_react6.useState)("");
  const act = (action) => {
    try {
      const next = qcTransition(state, role, action, fresh);
      setState(next);
      setError(null);
      if (action.type === "return" || action.type === "clear" || action.type === "release") setFresh(false);
      setStatus(`${action.type} recorded. Stage: ${QC_STAGES[next.stage]}.`);
    } catch (e) {
      setError(e instanceof Error ? e.message : "That action could not be completed.");
      setStatus("");
    }
  };
  const reset = () => {
    setState(newQc());
    setRole("reviewer");
    setComment("");
    setFresh(false);
    setError(null);
    setStatus("SNAP QC demo reset.");
  };
  const transmittal = { synthetic: true, notTransmitted: true, case: "SYN-QC-001", finding: state.finding, certifiedAmount: 144, reviewedAmount: 144, stage: QC_STAGES[state.stage], supervisorComment: state.comment || null };
  const r = role === "reviewer", s = role === "supervisor", d = role === "director";
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "demo-widget sys-demo", children: [
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "sys-demo__bar", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
        RoleSelector,
        {
          name: `${P2}-role`,
          legend: "Act as",
          value: role,
          onChange: (v) => {
            setRole(v);
            setError(null);
            setFresh(false);
          },
          roles: [{ value: "reviewer", label: "Reviewer" }, { value: "supervisor", label: "Supervisor" }, { value: "director", label: "Director" }]
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("dl", { className: "sys-status", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("dt", { children: "Fictional case" }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("dd", { children: "SYN-QC-001" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("dt", { children: "Stage" }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("dd", { children: QC_STAGES[state.stage] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("dt", { children: "Finding" }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("dd", { children: state.finding ? FINDINGS.find((f) => f.value === state.finding)?.label : "None" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("ol", { className: "sys-stages", "aria-label": "Review stages", children: QC_STAGES.map((st, i) => /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("li", { className: i < state.stage ? "is-done" : i === state.stage ? "is-current" : "", "aria-current": i === state.stage ? "step" : void 0, children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: i + 1 }),
      " ",
      st,
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "usa-sr-only", children: i < state.stage ? " (complete)" : i === state.stage ? " (current)" : "" })
    ] }, st)) }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { "aria-live": "polite", className: "sys-live", children: status }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(ErrorAlert, { id: `${P2}-error`, message: error }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("details", { className: "sys-details", open: true, children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("summary", { children: "Synthetic case file" }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("ul", { className: "usa-list", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("li", { children: "Active SNAP case, household of 2 (fictional), sample month January 2026." }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("li", { children: "Document summary: fictional pay stubs for 4 weeks; lease showing $850 rent; utility bill." }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("li", { children: "Certified allotment: $144. Reviewed allotment (fixed fixture): $144." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "usa-hint", children: "The comparison uses a fixed fixture amount. It is not a recalculated official entitlement." })
    ] }),
    r && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("section", { "aria-labelledby": `${P2}-rev`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h3", { id: `${P2}-rev`, children: "Reviewer" }),
      state.comment && state.stage === 2 && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("p", { className: "sys-note", children: [
        "Returned by supervisor: ",
        state.comment,
        " The comparison, finding and file assembly were cleared. Repeat the comparison before recording a new finding."
      ] }),
      state.stage === 1 && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "usa-button usa-button--outline", disabled: state.evidence, onClick: () => {
        act({ type: "evidence" });
      }, children: "Record field investigation complete" }),
      state.stage === 2 && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("fieldset", { className: "usa-fieldset margin-top-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("legend", { className: "usa-legend", children: "Determination" }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "usa-button usa-button--outline", disabled: state.comparison, onClick: () => {
          act({ type: "compare" });
        }, children: "Record fixed comparison ($144 certified vs $144 reviewed)" }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "usa-hint", children: "Human finding, never a model prediction. This fixture supports only a no-error finding: the amounts are equal, and the demo has no separate non-payment error scenario, inferred rules or tolerances." }),
        FINDINGS.map((f) => /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "usa-radio", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("input", { className: "usa-radio__input", id: `${P2}-f-${f.value}`, type: "radio", name: `${P2}-finding`, checked: true, readOnly: true }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("label", { className: "usa-radio__label", htmlFor: `${P2}-f-${f.value}`, children: [
            f.label,
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "usa-checkbox__label-description", children: f.rationale })
          ] })
        ] }, f.value)),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "usa-button usa-button--outline margin-top-1", disabled: !state.comparison || state.finding !== null, onClick: () => {
          act({ type: "finding", value: finding });
        }, children: "Record finding" })
      ] }),
      state.stage === 3 && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("fieldset", { className: "usa-fieldset margin-top-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("legend", { className: "usa-legend", children: "File assembly" }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("ul", { className: "usa-list", children: ASSEMBLY_CHECKLIST.map((c) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("li", { children: c }, c)) }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "usa-button usa-button--outline", disabled: state.assembly, onClick: () => {
          act({ type: "assemble" });
        }, children: "Assemble review file" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "usa-button margin-top-2", disabled: state.stage >= 4, onClick: () => {
        act({ type: "advance" });
      }, children: state.stage === 3 ? "Submit to supervisor" : "Advance to next stage" })
    ] }),
    (s || d) && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "usa-checkbox margin-top-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
        "input",
        {
          className: "usa-checkbox__input",
          id: `${P2}-fresh`,
          type: "checkbox",
          checked: fresh,
          "aria-describedby": error ? `${P2}-error` : void 0,
          onChange: (e) => {
            setFresh(e.target.checked);
            setError(null);
          }
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("label", { className: "usa-checkbox__label", htmlFor: `${P2}-fresh`, children: [
        "Simulate fresh authentication",
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "usa-checkbox__label-description", children: "Simulated only. No real identity check or security takes place." })
      ] })
    ] }),
    s && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("section", { "aria-labelledby": `${P2}-sup`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h3", { id: `${P2}-sup`, children: "Supervisor" }),
      state.stage !== 4 && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "sys-note", children: "Nothing is awaiting supervisory review." }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "usa-form-group", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("label", { className: "usa-label", htmlFor: `${P2}-comment`, children: "Return comment (required to return)" }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
          "select",
          {
            className: "usa-select",
            id: `${P2}-comment`,
            value: comment,
            "aria-describedby": error ? `${P2}-error` : void 0,
            "aria-invalid": Boolean(error && error.includes("comment")),
            onChange: (e) => {
              setComment(e.target.value);
              setError(null);
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("option", { value: "", children: "Choose a fixed comment" }),
              RETURN_COMMENTS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("option", { value: c, children: c }, c))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "sys-actions", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "usa-button usa-button--secondary", disabled: state.stage !== 4, onClick: () => {
          act({ type: "return", comment });
        }, children: "Return to reviewer" }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "usa-button", disabled: state.stage !== 4, onClick: () => {
          act({ type: "clear" });
        }, children: "Clear finding" })
      ] })
    ] }),
    d && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("section", { "aria-labelledby": `${P2}-dir`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h3", { id: `${P2}-dir`, children: "Director" }),
      state.stage < 5 && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "sys-note", children: "The case must be cleared by a supervisor first." }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "sys-actions", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "usa-button usa-button--outline", disabled: state.stage !== 5 || state.draft, onClick: () => {
          act({ type: "draft" });
        }, children: "Draft transmittal" }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "usa-button", disabled: state.stage !== 5 || !state.draft, onClick: () => {
          act({ type: "release" });
        }, children: "Simulate release" })
      ] })
    ] }),
    state.draft && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("section", { "aria-labelledby": `${P2}-tx`, className: "margin-top-3", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h4", { id: `${P2}-tx`, className: "margin-y-1", children: "Transmittal preview (never sent)" }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("pre", { className: "demo-code", tabIndex: 0, role: "region", "aria-label": "Synthetic transmittal preview, never sent", children: JSON.stringify(transmittal, null, 2) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(RecordList, { id: `${P2}-records`, records: state.records }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "sys-actions", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "usa-button usa-button--outline", onClick: () => {
        downloadJson("synthetic-qc-review.json", { ...transmittal, records: state.records });
      }, children: "Download synthetic records and transmittal" }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "usa-button usa-button--unstyled sys-reset", onClick: reset, children: "Reset this demo only" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("details", { className: "sys-details margin-top-3", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("summary", { children: "Source boundaries and what this simulation does not do" }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("ul", { className: "usa-list", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("li", { children: "Stages are condensed from the source workflow. This is not full statutory quality control." }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("li", { children: "The source README says its thresholds are unverified placeholders." }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("li", { children: "A newer REAL_DATA_READINESS record (2026-11-10) records checks of 16 figures, but Kansas applicability and agency scanner approval remain unresolved. There is no real-data authorization." }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("li", { children: "Stages follow the source's fixed order: Open, Field investigation, Determination, File assembly, Supervisory review, Cleared, Transmitted." }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("li", { children: "Findings are human choices with prescribed rationale. No learned second-look results are shown or invented." }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("li", { children: "Role switching and fresh authentication are simulated. There is no identity, security, cryptographic audit or transmission." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(SourceList, { title: "Source evidence (S14 to S17)", sources: QC_SOURCES, revision: QC_REV })
    ] })
  ] });
}

// src/components/demos/AuditAnalysis.tsx
var import_react7 = __toESM(require_react(), 1);
var import_jsx_runtime9 = __toESM(require_jsx_runtime(), 1);
function AuditAnalysis() {
  const { sessionLog, performIntegrityCheck, integrityReport, isAnalyzingIntegrity } = useCase();
  const [error, setError] = (0, import_react7.useState)(null);
  const ready = sessionLog.length >= 2;
  const run = async () => {
    setError(null);
    try {
      await performIntegrityCheck();
    } catch {
      setError("The review could not be completed. Try again.");
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "demo-widget", children: [
    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "usa-alert usa-alert--info usa-alert--slim margin-bottom-2", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "usa-alert__body", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "usa-alert__text", children: "Selecting the button sends the contents of your session events to Google\u2019s Gemini model. Your case ID is not included. Nothing is sent unless you ask." }) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("p", { children: [
      sessionLog.length,
      " session event",
      sessionLog.length === 1 ? "" : "s",
      " recorded. At least 2 are needed."
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { type: "button", className: "usa-button", disabled: !ready || isAnalyzingIntegrity, onClick: () => {
      void run();
    }, children: isAnalyzingIntegrity ? "Reviewing\u2026" : "Send events for an AI conflict draft" }),
    error && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "usa-alert usa-alert--error usa-alert--slim", role: "alert", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "usa-alert__body", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "usa-alert__text", children: error }) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { "aria-live": "polite", children: integrityReport && /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "margin-top-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h3", { className: "margin-y-1", children: "AI draft: possible conflicts" }),
      integrityReport.conflicts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { children: "The draft found no conflicts. Review the log yourself." }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("ul", { className: "usa-list", children: integrityReport.conflicts.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("li", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("strong", { children: [
          c.severity,
          ":"
        ] }),
        " ",
        c.description
      ] }, i)) }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "usa-hint", children: "This is an AI draft that may be wrong. It is not an audit finding." })
    ] }) })
  ] });
}

// src/components/demos/NeurosymbolicGuide.tsx
var import_jsx_runtime10 = __toESM(require_jsx_runtime(), 1);
function NeurosymbolicGuide() {
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "ns-guide", "aria-labelledby": "neurosymbolic-title", children: [
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "site-eyebrow site-eyebrow--dark", children: "Between the systems and the experiments" }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h2", { className: "font-heading-lg margin-top-1", id: "neurosymbolic-title", children: "Where AI fits, and where it does not" }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "ns-guide__grid", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "ns-guide__rule", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h3", { className: "font-heading-sm margin-top-0", children: "What eligibility assistance would require" }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "measure-5", children: "We require a person to review every eligibility determination. For integrated eligibility assistance, the LLM must use the same versioned deterministic engine and governing rule set as the whole system, not a separate prompt-based copy. It may suggest facts or draft an explanation; it must not make the determination. We would trace each proposal to the rules consulted, the engine result and the person's recorded action. Model failure must not itself become a denial." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "ns-guide__rule ns-guide__rule--limit", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h3", { className: "font-heading-sm margin-top-0", children: "What the experiments on this page are" }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "measure-5", children: "The AI experiments below do not meet that full-system requirement: they use small, separate rule sets or draft text without an integrated engine connection. We retain them as focused experiments, not as eligibility assistance or demonstrations of complete rule coverage." })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "measure-5", children: "Neuro-symbolic AI combines learned neural models with explicit symbolic knowledge or reasoning. The connection matters: model output must enter a defined rule, constraint or reasoning process, not simply appear beside it." }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("details", { className: "sys-details", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("summary", { children: "Trace the code, handoffs, research context and technical limits" }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("ul", { className: "usa-list measure-5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("li", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("strong", { children: "Implemented neural-to-rule handoff:" }),
          " in ",
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("a", { className: "usa-link", href: "#policy-questions", children: "Policy questions" }),
          ", Gemini proposes a rule ID from three curated entries. The server validates the returned JSON and allowed ID; the browser retrieves that entry's preset explanation. This is a limited, loosely coupled hybrid pattern, not a learned logic engine or proof that the suggested rule applies."
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("li", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("strong", { children: "Explicit rules without a neural step:" }),
          " the income calculation uses whole-dollar arithmetic, dated tables, conditionals and cited steps. QC uses explicit workflow gates and human findings. These two browser simulations do not call a model. They demonstrate rule-based parts, not integrated neural inference."
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("li", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("strong", { children: "Neural drafts, not verified symbolic execution:" }),
          " document analysis estimates evidence; rule-to-logic generates SMT-LIB2 text and JSON. This site does not run a solver over those drafts, feed document estimates into the income calculation, or convert AI conflicts into QC findings."
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("li", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("strong", { children: "Different kinds of validation:" }),
          " a JSON schema checks structure, an allow-list checks membership, calculation tests check expected outputs, and a solver checks encoded constraints. None alone establishes that policy was encoded completely, that facts are true, or that a decision is legally correct."
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h3", { className: "font-heading-md", children: "Where to inspect it" }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("ul", { className: "usa-list", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("li", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("code", { className: "sys-code", children: "functions/api/ai/route.ts" }),
          ": model request, response schema and allowed-node validation."
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("li", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("code", { className: "sys-code", children: "src/config/ontology.ts" }),
          " and ",
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("code", { className: "sys-code", children: "src/components/PolicyManual.tsx" }),
          ": curated rule entries and deterministic lookup."
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("li", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("code", { className: "sys-code", children: "src/demos/snapCalculation.ts" }),
          " and ",
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("code", { className: "sys-code", children: "src/demos/workflows.ts" }),
          ": synthetic calculations and role/stage gates."
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("li", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("code", { className: "sys-code", children: "functions/api/ai/extract-logic.ts" }),
          ": draft generation only, with no solver invocation."
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h3", { className: "font-heading-md", children: "How this relates to the wider field" }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("p", { className: "measure-5", children: [
        "Research includes more tightly integrated learning and logical inference than this small routing experiment. We use the term to describe a specific architecture, not as a certification of accuracy, explainability or readiness. See Garcez and Lamb's ",
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("a", { className: "usa-link", href: "https://arxiv.org/abs/2012.05876", children: "Neurosymbolic AI: The 3rd Wave" }),
        " and",
        " ",
        "De Smet and De Raedt's ",
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("a", { className: "usa-link", href: "https://arxiv.org/abs/2507.11127", children: "Defining neurosymbolic AI" }),
        ". These references explain the field; they do not evaluate or endorse this software."
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("p", { className: "measure-5", children: [
        "These are design requirements, not safeguards all implemented by this demo.",
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("a", { className: "usa-link", href: "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf", children: "NIST's generative-AI profile" }),
        " ",
        "offers voluntary risk guidance;",
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("a", { className: "usa-link", href: "https://www.ecfr.gov/current/title-7/section-273.15", children: "SNAP hearing rules" }),
        " ",
        "and",
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("a", { className: "usa-link", href: "https://www.ecfr.gov/current/title-42/section-431.17", children: "Medicaid record rules" }),
        " ",
        "illustrate program-specific obligations. Federal, state and local applicability must be established, not inferred by the model."
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h3", { className: "font-heading-md", children: "The wider source repositories are not this demo" }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("p", { className: "measure-5", children: [
        "The integrated JAWN source includes real solver construction and a ",
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("code", { children: "solver.check()" }),
        " call, as well as a separate model-facts-to-rules path. Other functions with Z3-style names perform ordinary threshold checks instead. We distinguish those by executable calls and return values, not comments or labels. This page does not run that integrated application or claim its complete policy coverage."
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("p", { className: "measure-5", children: [
        "Inspect the pinned",
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("a", { className: "usa-link", href: "https://github.com/Nash0984/jawnarch/blob/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/engine/z3/z3Solver.service.ts#L1410-L1605", children: "solver implementation" }),
        " ",
        "and",
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("a", { className: "usa-link", href: "https://github.com/Nash0984/jawnarch/blob/a68b9b4f2b2729495d70ad7beb16fdc8c4d61e89/artifacts/jawn-iee/source/engine/hybrid/neuroSymbolicGateway.service.ts#L117-L255", children: "model-facts-to-rules implementation" }),
        ". A solver checks the constraints it receives; that does not certify the law, input evidence or every workflow."
      ] })
    ] })
  ] });
}

// src/pages/Demos.tsx
var import_jsx_runtime11 = __toESM(require_jsx_runtime(), 1);
var MIN_CASE_ID_LENGTH = 5;
var SAMPLE_CASE_ID = "SAMPLE-1001";
var SYSTEMS = [
  {
    id: "income-verification",
    roles: "Applicant, caseworker, supervisor",
    fixture: "FY2026 SNAP calculation fixture, MD and PA only",
    title: "Income verification, end to end",
    description: "Follow one fictional SNAP application from applicant to caseworker to supervisor. Every calculation step shows its rule and citation. Runs entirely in your browser with fixed synthetic data.",
    component: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(IncomeVerificationDemo, {})
  },
  {
    id: "snap-qc-review",
    roles: "Reviewer, supervisor, director",
    fixture: "One fictional active case, condensed review stages",
    title: "SNAP quality control review, end to end",
    description: "A separate quality control journey on a fictional active case: reviewer, supervisor and director, each with their own allowed actions. Runs entirely in your browser; nothing is transmitted.",
    component: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(SnapQcDemo, {})
  }
];
var DEMOS = [
  {
    id: "document-check",
    title: "Document analysis",
    description: "Upload a sample document and choose a verification topic. The model extracts facts and drafts evidence notes for review beside the source; it does not verify compliance.",
    component: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Sandbox, {})
  },
  {
    id: "policy-questions",
    title: "Policy questions",
    description: "Ask a plain-language question about a program rule. The demo suggests a rule from a limited set and shows its source for review. It sends the question to Google\u2019s Gemini API to make that suggestion.",
    component: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(PolicyManual, {})
  },
  {
    id: "rule-to-logic",
    title: "Rule to logic",
    description: "Paste rule text for an AI draft in formal logic and a structured definition. The selected statute is a reference label only; it does not change the draft.",
    component: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(ExtractionEngine, {})
  },
  {
    id: "audit-analysis",
    title: "Session log review",
    description: "Ask an AI model to draft possible conflicts across your recorded session events. It is a starting point for human review, not an audit.",
    component: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(AuditAnalysis, {})
  }
];
function DemoNotice() {
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("section", { className: "usa-alert usa-alert--warning usa-alert--slim margin-y-3", "aria-label": "Before you use the AI experiments", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "usa-alert__body", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("p", { className: "usa-alert__text", children: [
    "These are prototypes. Use fictional data only. When you submit a document, question or rule text, that content and the selected document-review options are sent to Google\u2019s Gemini model for processing. Your sample case ID and session log are not included in those document, question or rule-text requests. The log is created in this browser and saved to your device only if you download it. If you choose Session log review, its recorded event contents are sent to Gemini for that separate analysis. AI results may be wrong. They are not tax or eligibility decisions or legal advice.",
    " ",
    "These experiments are not connected to the integrated eligibility engine and do not cover its complete rule set."
  ] }) }) });
}
function CaseIdField() {
  const { t: t2 } = useStrings();
  const { activeCaseId, setActiveCaseId } = useCase();
  const [value, setValue] = (0, import_react8.useState)(activeCaseId ?? "");
  const [showError, setShowError] = (0, import_react8.useState)(false);
  const errorId = `${CASE_FIELD_ID}-error`;
  const hintId = `${CASE_FIELD_ID}-hint`;
  const onSubmit = (event) => {
    event.preventDefault();
    const id = value.trim();
    if (id.length < MIN_CASE_ID_LENGTH) {
      setShowError(true);
      return;
    }
    setShowError(false);
    setActiveCaseId(id.toUpperCase());
  };
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("form", { className: "usa-form margin-y-0", onSubmit, noValidate: true, children: [
    /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: `usa-form-group${showError ? " usa-form-group--error" : ""}`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("label", { className: `usa-label${showError ? " usa-label--error" : ""}`, htmlFor: CASE_FIELD_ID, children: t2("simulators.caseField.label") }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("span", { className: "usa-hint", id: hintId, children: [
        t2("simulators.caseField.hint"),
        " Use the fictional sample ID if you are exploring. Changing the active ID clears the previous session log; download it first if you want to keep it."
      ] }),
      showError && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "usa-error-message", id: errorId, role: "alert", children: t2("simulators.caseField.error") }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
        "input",
        {
          className: `usa-input${showError ? " usa-input--error" : ""}`,
          id: CASE_FIELD_ID,
          name: "caseId",
          type: "text",
          autoComplete: "off",
          value,
          "aria-describedby": showError ? `${hintId} ${errorId}` : hintId,
          "aria-invalid": showError,
          onChange: (e) => {
            setValue(e.target.value);
          }
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { className: "usa-button", type: "submit", children: t2("simulators.caseField.button") }),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
      "button",
      {
        className: "usa-button usa-button--outline",
        type: "button",
        onClick: () => {
          setValue(SAMPLE_CASE_ID);
          setShowError(false);
        },
        children: "Use sample case ID"
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { "aria-live": "polite", className: "margin-bottom-0", children: activeCaseId && /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
      t2("simulators.caseField.active"),
      " ",
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("strong", { children: activeCaseId }),
      "."
    ] }) })
  ] });
}
function Demos() {
  const { activeCaseId, sessionLog } = useCase();
  const [isModalOpen, setIsModalOpen] = (0, import_react8.useState)(false);
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
      Seo,
      {
        title: "Demos: sample workflows and AI experiments",
        description: "We show dated, synthetic simulations of SNAP income verification and quality-control workflows. Our separate AI experiments are limited and non-decisional.",
        path: "/demos"
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "site-page-head demos-head", id: "demos-overview", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(da, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("h1", { className: "font-heading-2xl margin-y-0", children: "Demos" }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "usa-intro measure-5 margin-y-1", children: "Follow a rule from policy to calculation to a person's recorded decision." }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("p", { className: "demos-limits", "aria-label": "Limits that apply to every demo", children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("strong", { children: "Fictional data only." }),
        " No real household data, no official decisions, no live systems. A person decides every outcome."
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("nav", { "aria-label": "Demos on this page", className: "demos-chooser", children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "demos-chooser__group", children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("h2", { className: "font-heading-md margin-y-0", children: "Start a system simulation" }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "demos-chooser__note", children: "Dated synthetic fixtures. Runs in your browser; nothing is sent." }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("ul", { className: "demos-chooser__list", children: SYSTEMS.map((demo) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("a", { className: "demos-chooser__link", href: `#${demo.id}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "demos-chooser__title", children: demo.title }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "demos-chooser__meta", children: demo.roles }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "demos-chooser__go", "aria-hidden": "true", children: "Start" })
          ] }) }, demo.id)) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "demos-chooser__group demos-chooser__group--ai", children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("h2", { className: "font-heading-md margin-y-0", children: "Focused AI experiments" }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "demos-chooser__note", children: "Isolated and non-decisional. Submissions go to Gemini." }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("ul", { className: "demos-chooser__list demos-chooser__list--compact", children: DEMOS.map((demo) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("a", { className: "demos-chooser__link", href: `#${demo.id}`, children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "demos-chooser__title", children: demo.title }) }) }, demo.id)) }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("a", { className: "usa-link demos-chooser__more", href: "#neurosymbolic-title", children: "Where AI fits, and where it does not" })
        ] })
      ] })
    ] }) }),
    SYSTEMS.map((demo) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("section", { id: demo.id, className: "padding-y-6 border-top-1px border-base-lighter", "aria-labelledby": `${demo.id}-title`, children: /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(da, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "site-eyebrow site-eyebrow--dark", children: "System simulation" }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("h2", { id: `${demo.id}-title`, className: "font-heading-xl margin-top-1 margin-bottom-2", children: demo.title }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "measure-5 margin-top-0", children: demo.description }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("dl", { className: "demos-facts", children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("dt", { children: "Roles" }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("dd", { children: demo.roles })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("dt", { children: "Data" }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("dd", { children: demo.fixture })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("dt", { children: "Network" }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("dd", { children: "None; reset and download stay on this device" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "demo-panel margin-top-3", children: demo.component }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "margin-bottom-0", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("a", { className: "usa-link", href: "#demos-overview", children: "Back to all demos" }) })
    ] }) }, demo.id)),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "border-top-1px border-base-lighter padding-y-6 demos-bridge", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(da, { children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(NeurosymbolicGuide, {}) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("section", { className: "padding-y-6 border-top-1px border-base-lighter", "aria-labelledby": "ai-experiments-title", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(da, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "site-eyebrow site-eyebrow--dark", children: "Isolated, limited, non-decisional" }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("h2", { id: "ai-experiments-title", className: "font-heading-xl margin-top-1", children: "Focused AI experiments" }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "measure-5", children: "Narrow experiments, not systems. Try document analysis, a limited rule suggestion, a draft that turns policy text into logic, or a review of your session log. Each is an AI-supported starting point for review, not an eligibility or tax decision. The examples use simplified content from free tax filing, tax credits, SNAP, Medicaid and LIHEAP." }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(DemoNotice, {}),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "demos-setup", children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("section", { className: "demo-guide", "aria-labelledby": "demo-guide-title", children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("h3", { className: "font-heading-md margin-top-0", id: "demo-guide-title", children: "Explore with sample data" }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "margin-bottom-0", children: "Set a fictional case ID, try an example question or rule, then download the session log. The case ID only groups local activity; submitted documents, questions and rule text go to Gemini." })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("ol", { className: "usa-list demo-guide__steps", children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("a", { className: "usa-link", href: `#${CASE_FIELD_ID}`, children: "Set a sample case ID" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("a", { className: "usa-link", href: "#policy-questions", children: "Try an example question" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("li", { children: sessionLog.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("a", { className: "usa-link", href: "#download-session-log", children: "Download your session log" }) : "After a demo records activity, download the session log." })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("p", { "aria-live": "polite", className: "demo-guide__status", children: [
            activeCaseId ? "A case ID is set." : "Start by setting a case ID.",
            sessionLog.length > 0 ? " Demo activity is ready to download." : " Run a demo to add activity."
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(CaseIdField, {}),
          activeCaseId && sessionLog.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { id: "download-session-log", type: "button", className: "usa-button usa-button--outline", onClick: () => {
            setIsModalOpen(true);
          }, children: "Download the session log" }) })
        ] })
      ] })
    ] }) }),
    DEMOS.map((demo) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("section", { id: demo.id, className: "padding-y-6 border-top-1px border-base-lighter", "aria-labelledby": `${demo.id}-title`, children: /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(da, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "site-eyebrow site-eyebrow--dark", children: "AI experiment" }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("h2", { id: `${demo.id}-title`, className: "font-heading-xl margin-top-1", children: demo.title }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "measure-5", children: demo.description }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "demo-panel margin-top-3", children: demo.component }, activeCaseId ?? "no-case"),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "margin-bottom-0", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("a", { className: "usa-link", href: "#demos-overview", children: "Back to all demos" }) })
    ] }) }, demo.id)),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(AuditDispatchModal, { isOpen: isModalOpen, onClose: () => {
      setIsModalOpen(false);
    } })
  ] });
}
export {
  Demos as default
};
//# sourceMappingURL=/assets/Demos-KMD77OV6.js.map

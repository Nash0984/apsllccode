import {
  __toESM,
  require_jsx_runtime,
  require_react
} from "/assets/chunk-ORYBY4LN.js";

// src/context/ToastContext.tsx
var import_react = __toESM(require_react(), 1);

// src/context/toastId.ts
function newToastId() {
  return crypto.randomUUID();
}

// src/context/ToastContext.tsx
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var DEFAULT_DURATION_MS = 5e3;
var ToastContext = (0, import_react.createContext)(void 0);
var useToast = () => {
  const context = (0, import_react.useContext)(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
};
var ToastProvider = ({ children }) => {
  const [toasts, setToasts] = (0, import_react.useState)([]);
  const removeToast = (0, import_react.useCallback)((id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);
  const showToast = (0, import_react.useCallback)((message, type, duration = DEFAULT_DURATION_MS) => {
    const id = newToastId();
    setToasts((prev) => [...prev, { id, message, type, duration }]);
    if (duration !== Infinity) {
      setTimeout(() => {
        removeToast(id);
      }, duration);
    }
  }, [removeToast]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ToastContext.Provider, { value: { showToast, removeToast }, children: [
    children,
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "site-toasts", "aria-live": "polite", children: toasts.map((toast) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "div",
      {
        className: `usa-alert usa-alert--${toast.type} usa-alert--slim site-toast`,
        role: toast.type === "error" ? "alert" : "status",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "usa-alert__body", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "usa-alert__text", children: toast.message }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              type: "button",
              className: "usa-button usa-button--unstyled site-toast__close",
              onClick: () => {
                removeToast(toast.id);
              },
              "aria-label": "Close this message",
              children: "Close"
            }
          )
        ]
      },
      toast.id
    )) })
  ] });
};

// src/context/CaseContext.tsx
var import_react2 = __toESM(require_react(), 1);

// src/services/gemini.ts
async function evaluateDocument(fileData, policyId, persona = "worker") {
  const response = await fetch("/api/ai/evaluate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ fileData, policyId, persona })
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error || "Evaluation failed");
  }
  return response.json();
}
async function routePolicyQuery(userMessage, availableNodes) {
  const response = await fetch("/api/ai/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userMessage, availableNodes })
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error || "Policy routing is unavailable. Try again.");
  }
  return response.json();
}
var FORMAL_LOGIC_CACHE_LIMIT = 20;
var formalLogicCache = /* @__PURE__ */ new Map();
function extractFormalLogic(statutoryText) {
  const key = statutoryText.trim();
  const cached = formalLogicCache.get(key);
  if (cached) {
    formalLogicCache.delete(key);
    formalLogicCache.set(key, cached);
    return cached;
  }
  const request = (async () => {
    const response = await fetch("/api/ai/extract-logic", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ statutoryText })
    });
    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.error || "Logic extraction failed");
    }
    return response.json();
  })();
  formalLogicCache.set(key, request);
  if (formalLogicCache.size > FORMAL_LOGIC_CACHE_LIMIT) {
    formalLogicCache.delete(formalLogicCache.keys().next().value);
  }
  request.catch(() => {
    if (formalLogicCache.get(key) === request) formalLogicCache.delete(key);
  });
  return request;
}
async function analyzeAuditTrail(log) {
  const response = await fetch("/api/ai/analyze-audit", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ log })
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error || "Audit analysis failed");
  }
  return response.json();
}

// src/context/CaseContext.tsx
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
var CaseContext = (0, import_react2.createContext)(void 0);
function CaseProvider({ children }) {
  const [activeCaseId, setCaseId] = (0, import_react2.useState)(null);
  const [sessionLog, setSessionLog] = (0, import_react2.useState)([]);
  const [integrityReport, setIntegrityReport] = (0, import_react2.useState)(null);
  const [isAnalyzingIntegrity, setIsAnalyzingIntegrity] = (0, import_react2.useState)(false);
  const [isDispatching, setIsDispatching] = (0, import_react2.useState)(false);
  const logVersion = (0, import_react2.useRef)(0);
  const caseIdRef = (0, import_react2.useRef)(null);
  const setActiveCaseId = (0, import_react2.useCallback)((id) => {
    if (caseIdRef.current === id) return;
    caseIdRef.current = id;
    logVersion.current++;
    setCaseId(id);
    setSessionLog([]);
    setIntegrityReport(null);
  }, []);
  const addEvent = (0, import_react2.useCallback)((type, details, statute) => {
    if (!activeCaseId || caseIdRef.current !== activeCaseId) return;
    logVersion.current++;
    setSessionLog((prev) => [...prev, {
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      type,
      details,
      statute
    }]);
    setIntegrityReport(null);
  }, [activeCaseId]);
  const performIntegrityCheck = (0, import_react2.useCallback)(async () => {
    if (sessionLog.length < 2) return;
    const version = logVersion.current;
    setIsAnalyzingIntegrity(true);
    try {
      const report = await analyzeAuditTrail(sessionLog);
      if (version === logVersion.current) setIntegrityReport(report);
    } catch (error) {
      console.error("Integrity check failed:", error);
      throw error;
    } finally {
      setIsAnalyzingIntegrity(false);
    }
  }, [sessionLog]);
  const dispatchAuditTrail = (0, import_react2.useCallback)(async (downloadContainer) => {
    if (!activeCaseId) throw new Error("Set a sample case ID before downloading.");
    if (!downloadContainer.isConnected) throw new Error("Reopen the download window and try again.");
    setIsDispatching(true);
    try {
      const auditData = {
        auditId: `APS-AUDIT-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
        exportDate: (/* @__PURE__ */ new Date()).toISOString(),
        caseId: activeCaseId,
        authority: "Applied Policy Systems LLC",
        events: sessionLog
      };
      const blob = new Blob([JSON.stringify(auditData, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `APS_AUDIT_LOG_${activeCaseId.replace(/[^A-Za-z0-9_-]/g, "")}.json`;
      link.hidden = true;
      downloadContainer.appendChild(link);
      try {
        link.click();
      } finally {
        link.remove();
        setTimeout(() => {
          URL.revokeObjectURL(url);
        }, 1e3);
      }
    } finally {
      setIsDispatching(false);
    }
  }, [activeCaseId, sessionLog]);
  const value = {
    activeCaseId,
    setActiveCaseId,
    isCaseBound: activeCaseId !== null,
    sessionLog,
    addEvent,
    dispatchAuditTrail,
    performIntegrityCheck,
    integrityReport,
    isAnalyzingIntegrity,
    setIntegrityReport,
    isDispatching
  };
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(CaseContext.Provider, { value, children });
}
function useCase() {
  const context = (0, import_react2.useContext)(CaseContext);
  if (context === void 0) {
    throw new Error("useCase must be used within a CaseProvider");
  }
  return context;
}

export {
  useToast,
  ToastProvider,
  evaluateDocument,
  routePolicyQuery,
  extractFormalLogic,
  CaseProvider,
  useCase
};
//# sourceMappingURL=/assets/chunk-T6UJYC2Z.js.map

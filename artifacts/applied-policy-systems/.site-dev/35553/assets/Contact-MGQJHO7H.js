import {
  CONTACT_EMAIL
} from "/assets/chunk-2PLCQUWX.js";
import {
  Seo
} from "/assets/chunk-PQNJJLK2.js";
import {
  Link
} from "/assets/chunk-SGK4BMVA.js";
import {
  Ca,
  __toESM,
  da,
  require_jsx_runtime,
  require_react
} from "/assets/chunk-ORYBY4LN.js";

// src/pages/Contact.tsx
var import_react2 = __toESM(require_react(), 1);

// server/contactLimits.ts
var CONTACT_LIMITS = {
  name: 200,
  email: 320,
  organization: 200,
  /** Applies to the whole message the form sends, including its topic line. */
  message: 1e4
};
function topicPrefix(topic) {
  return `[Topic: ${topic}]

`;
}

// src/components/ContactVerification.tsx
var import_react = __toESM(require_react(), 1);
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var loading;
function loadWidget() {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (loading) return loading;
  loading = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    const timer = window.setTimeout(failed, 15e3);
    function failed() {
      window.clearTimeout(timer);
      script.remove();
      loading = void 0;
      reject(new Error("Verification unavailable"));
    }
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.onerror = failed;
    script.onload = () => {
      window.clearTimeout(timer);
      if (window.turnstile) resolve(window.turnstile);
      else failed();
    };
    document.head.append(script);
  });
  return loading;
}
function ContactVerification({ onChange }) {
  const container = (0, import_react.useRef)(null);
  const [attempt, setAttempt] = (0, import_react.useState)(0);
  const [status, setStatus] = (0, import_react.useState)("Loading bot verification\u2026");
  const [retry, setRetry] = (0, import_react.useState)(false);
  (0, import_react.useEffect)(() => {
    let active = true;
    let widget;
    const abort = new AbortController();
    const timer = window.setTimeout(() => {
      abort.abort();
      fail();
    }, 25e3);
    function fail() {
      if (!active) return;
      window.clearTimeout(timer);
      onChange({ ready: false, token: "" });
      setStatus("Bot verification could not finish. Retry verification or email us directly.");
      setRetry(true);
    }
    onChange({ ready: false, token: "" });
    setStatus("Loading bot verification\u2026");
    setRetry(false);
    void (async () => {
      try {
        const response = await fetch(`${"/"}api/contact`, { signal: abort.signal, cache: "no-store" });
        const config = await response.json();
        if (!active || abort.signal.aborted) return;
        if (!response.ok) {
          fail();
          return;
        }
        if (config.mode === "development") {
          window.clearTimeout(timer);
          setStatus("Development preview: Cloudflare verification is not used.");
          onChange({ ready: true, token: "" });
          return;
        }
        if (config.mode !== "turnstile" || !config.siteKey) {
          fail();
          return;
        }
        const api = await loadWidget();
        if (!active || abort.signal.aborted || !container.current) return;
        setStatus("Complete the bot verification before sending.");
        const id = api.render(container.current, {
          sitekey: config.siteKey,
          action: "contact",
          size: "flexible",
          callback: (token) => {
            if (!active || abort.signal.aborted) return;
            window.clearTimeout(timer);
            setStatus("Bot verification complete.");
            setRetry(false);
            onChange({ ready: true, token });
          },
          "expired-callback": fail,
          "error-callback": fail,
          "timeout-callback": fail
        });
        widget = { api, id };
      } catch {
        fail();
      }
    })();
    return () => {
      active = false;
      abort.abort();
      window.clearTimeout(timer);
      if (widget) widget.api.remove(widget.id);
    };
  }, [attempt, onChange]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "margin-top-3", "aria-label": "Bot verification", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { role: "status", children: status }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: container }),
    retry && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "usa-button usa-button--outline", type: "button", onClick: () => setAttempt((value) => value + 1), children: "Retry verification" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "usa-hint", children: [
      "If verification is blocked or inaccessible, ",
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: `mailto:${CONTACT_EMAIL}`, children: "email us directly" }),
      "."
    ] })
  ] });
}

// src/services/contactSubmission.ts
var CONTACT_REQUEST_TIMEOUT_MS = 2e4;
async function submitContactRequest(url, payload, timeoutMs = CONTACT_REQUEST_TIMEOUT_MS, fetchRequest = fetch) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetchRequest(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal
    });
    const body = await response.json().catch(() => ({}));
    if (response.ok && body.success === true) return { kind: "sent" };
    if (response.ok) return { kind: "unconfirmed" };
    if (response.status >= 500) return { kind: "unconfirmed" };
    return { kind: "rejected", message: body.message || "Your message could not be sent." };
  } catch {
    return { kind: "unconfirmed" };
  } finally {
    clearTimeout(timer);
  }
}

// src/pages/Contact.tsx
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
var TOPICS = [
  "Tax and benefit program operations",
  "Build-ready requirements from policy",
  "Traceable rules and software prototypes",
  "Something else"
];
var LONGEST_PREFIX = Math.max(...TOPICS.map((topic) => topicPrefix(topic).length));
var MESSAGE_MAX = CONTACT_LIMITS.message - LONGEST_PREFIX;
var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function field(data, name) {
  const value = data.get(name);
  return typeof value === "string" ? value.trim() : "";
}
function validate(data) {
  const errors = {};
  if (!field(data, "name")) errors.name = "Enter your name.";
  const email = field(data, "email");
  if (!email) errors.email = "Enter your work email.";
  else if (!EMAIL_PATTERN.test(email)) errors.email = "Enter an email address like name@agency.gov.";
  if (!field(data, "organization")) errors.organization = "Enter your organization.";
  if (!field(data, "topic")) errors.topic = "Choose a topic.";
  const message = field(data, "message");
  if (!message) errors.message = "Enter a message.";
  else if (message.length > MESSAGE_MAX) errors.message = `Shorten your message to ${MESSAGE_MAX} characters or fewer.`;
  return errors;
}
async function sendContact(data, token) {
  const result = await submitContactRequest(`${"/"}api/contact`, {
    name: field(data, "name"),
    email: field(data, "email"),
    organization: field(data, "organization"),
    message: `${topicPrefix(field(data, "topic"))}${field(data, "message")}`,
    turnstileToken: token
  });
  if (result.kind === "sent") return { kind: "sent" };
  if (result.kind === "rejected") return { kind: "error", message: result.message };
  return {
    kind: "unconfirmed",
    message: "The request timed out or lost its reply, so we can\u2019t tell whether your message arrived. Your entries are still here. Please don\u2019t submit it again; use the email link above to ask whether it reached us."
  };
}
async function submitContact(data, token) {
  if (data.get("website")) return { kind: "sent" };
  return sendContact(data, token);
}
function Group({
  id,
  label,
  error,
  hint,
  children
}) {
  const describedBy = [hint ? `${id}-hint` : "", error ? `${id}-error` : ""].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: `usa-form-group${error ? " usa-form-group--error" : ""}`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: `usa-label${error ? " usa-label--error" : ""}`, htmlFor: id, children: label }),
    hint && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "usa-hint", id: `${id}-hint`, children: hint }),
    error && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "usa-error-message", id: `${id}-error`, children: error }),
    children(describedBy, Boolean(error))
  ] });
}
function Contact() {
  const [status, setStatus] = (0, import_react2.useState)({ kind: "idle" });
  const [errors, setErrors] = (0, import_react2.useState)({});
  const [formKey, setFormKey] = (0, import_react2.useState)(0);
  const [verificationKey, setVerificationKey] = (0, import_react2.useState)(0);
  const [verification, setVerification] = (0, import_react2.useState)({ ready: false, token: "" });
  async function handleSubmit(event) {
    event.preventDefault();
    if (status.kind === "sending" || status.kind === "unconfirmed") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const found = validate(data);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(first)?.focus();
      return;
    }
    if (!verification.ready) {
      setStatus({ kind: "error", message: "Complete bot verification or email us directly using the link above." });
      return;
    }
    setStatus({ kind: "sending" });
    const next = await submitContact(data, verification.token);
    setVerification({ ready: false, token: "" });
    setVerificationKey((key) => key + 1);
    if (next.kind === "sent") setFormKey((key) => key + 1);
    setStatus(next);
  }
  const inputClass = (invalid) => `usa-input${invalid ? " usa-input--error" : ""}`;
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(da, { className: "padding-y-6", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Seo, { title: "Contact", description: "Contact us to discuss program workflows, source-linked requirements or tax and benefit system prototypes.", path: "/contact" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h1", { className: "font-heading-2xl margin-top-0", children: "Contact" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "usa-intro measure-5", children: "Tell us about the program, the system and the deadline." }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { className: "measure-5", children: [
      "You can also email",
      " ",
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { className: "usa-link", href: `mailto:${CONTACT_EMAIL}`, children: CONTACT_EMAIL }),
      "."
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { "aria-live": "polite", children: [
      status.kind === "sent" && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "usa-alert usa-alert--success margin-y-3", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "usa-alert__body", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { className: "usa-alert__heading", children: "Message sent" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "usa-alert__text", children: "Thank you. We\u2019ll reply by email." })
      ] }) }),
      status.kind === "error" && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "usa-alert usa-alert--error margin-y-3", role: "alert", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "usa-alert__body", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { className: "usa-alert__heading", children: "Message not sent" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "usa-alert__text", children: status.message })
      ] }) }),
      status.kind === "unconfirmed" && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "usa-alert usa-alert--warning margin-y-3", role: "alert", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "usa-alert__body", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { className: "usa-alert__heading", children: "Delivery not confirmed" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "usa-alert__text", children: status.message })
      ] }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
      "form",
      {
        className: "usa-form usa-form--large",
        noValidate: true,
        onSubmit: (event) => {
          void handleSubmit(event);
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "usa-hint", children: "All fields are required." }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Group, { id: "name", label: "Name", error: errors.name, children: (describedBy, invalid) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "input",
            {
              className: inputClass(invalid),
              id: "name",
              name: "name",
              type: "text",
              autoComplete: "name",
              maxLength: CONTACT_LIMITS.name,
              required: true,
              "aria-describedby": describedBy,
              "aria-invalid": invalid
            }
          ) }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Group, { id: "email", label: "Work email", error: errors.email, children: (describedBy, invalid) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "input",
            {
              className: inputClass(invalid),
              id: "email",
              name: "email",
              type: "email",
              autoComplete: "email",
              maxLength: CONTACT_LIMITS.email,
              required: true,
              "aria-describedby": describedBy,
              "aria-invalid": invalid
            }
          ) }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Group, { id: "organization", label: "Organization", error: errors.organization, children: (describedBy, invalid) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "input",
            {
              className: inputClass(invalid),
              id: "organization",
              name: "organization",
              type: "text",
              autoComplete: "organization",
              maxLength: CONTACT_LIMITS.organization,
              required: true,
              "aria-describedby": describedBy,
              "aria-invalid": invalid
            }
          ) }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Group, { id: "topic", label: "Topic", error: errors.topic, children: (describedBy, invalid) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
            "select",
            {
              className: `usa-select${invalid ? " usa-input--error" : ""}`,
              id: "topic",
              name: "topic",
              defaultValue: "",
              required: true,
              "aria-describedby": describedBy,
              "aria-invalid": invalid,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "", children: "Choose a topic" }),
                TOPICS.map((topic) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: topic, children: topic }, topic))
              ]
            }
          ) }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Group, { id: "message", label: "Message", error: errors.message, children: (describedBy, invalid) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "usa-character-count", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            Ca,
            {
              id: "message",
              name: "message",
              isTextArea: true,
              maxLength: MESSAGE_MAX,
              required: true,
              className: invalid ? "usa-input--error" : void 0,
              "aria-describedby": [describedBy, "message-info"].filter(Boolean).join(" "),
              "aria-invalid": invalid
            }
          ) }) }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "usa-sr-only", "aria-hidden": "true", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { htmlFor: "website", children: "Leave this field empty" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { id: "website", name: "website", type: "text", tabIndex: -1, autoComplete: "off" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(ContactVerification, { onChange: setVerification }, verificationKey),
          status.kind === "unconfirmed" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "usa-hint margin-top-3", children: "To avoid a duplicate, this form is paused. Use the email link above to check delivery before sending another message." }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "usa-button margin-top-3", type: "submit", disabled: status.kind === "sending" || !verification.ready, children: status.kind === "sending" ? "Sending\u2026" : "Send message" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { className: "margin-top-2", children: [
            "We use what you send only to reply to you. ",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Link, { className: "usa-link", to: "/privacy", children: "Read how we handle it" }),
            "."
          ] })
        ]
      },
      formKey
    )
  ] });
}
export {
  Contact as default
};
//# sourceMappingURL=/assets/Contact-MGQJHO7H.js.map

import {
  SERVICES,
  ServiceIcon
} from "/assets/chunk-FL7PPVVT.js";
import {
  claimText
} from "/assets/chunk-4S4DAF6R.js";
import {
  Seo
} from "/assets/chunk-PQNJJLK2.js";
import {
  Link
} from "/assets/chunk-SGK4BMVA.js";
import {
  __toESM,
  da,
  require_jsx_runtime
} from "/assets/chunk-ORYBY4LN.js";

// src/pages/Services.tsx
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var isShadedBand = (index) => index % 2 === 1;
function Services() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { className: "site-page-head", "aria-labelledby": "services-title", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(da, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        Seo,
        {
          title: "Services",
          description: "We map program workflows, write source-linked requirements and test selected tax and benefit rules with small prototypes.",
          path: "/services"
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "site-eyebrow site-eyebrow--dark", children: "Services" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { id: "services-title", className: "font-heading-2xl margin-top-1", children: "Connect program rules to operations and software" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "usa-intro measure-5", children: "A program rule can affect a form, referral, case review or software result. We help teams map those steps, write requirements they can check and identify questions that need a program decision." }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "measure-5", children: [
        "Founder ",
        claimText("identity.founder-name"),
        " has ",
        claimText("career.experience-years"),
        " of experience in benefits and tax programs, including directing the Office of Benefits Access at the Maryland Department of Human Services."
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { "aria-label": "Services on this page", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "site-jumplinks", children: SERVICES.map((service) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { className: "usa-link", href: `#${service.id}`, children: service.title }) }, service.id)) }) })
    ] }) }),
    SERVICES.map((service, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "section",
      {
        id: service.id,
        className: `padding-y-8${isShadedBand(index) ? " bg-base-lightest" : ""}`,
        "aria-labelledby": `${service.id}-title`,
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(da, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid-row grid-gap-lg", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "tablet-lg:grid-col-5", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceIcon, { name: service.icon }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { id: `${service.id}-title`, className: "font-heading-xl margin-top-2", children: service.title }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-body-md", children: service.summary }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "text-base-dark", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "For:" }),
              " ",
              service.forWhom
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "tablet-lg:grid-col-7", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-heading-md margin-top-0", children: "What we do" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "usa-list", children: service.details.map((detail) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: detail }, detail)) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-heading-md", children: "What you get" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "usa-icon-list", children: service.deliverables.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "usa-icon-list__item", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "usa-icon-list__icon text-primary", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { className: "usa-icon", "aria-hidden": "true", focusable: "false", viewBox: "0 0 24 24", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { fill: "currentColor", d: "M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" }) }) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "usa-icon-list__content", children: item })
            ] }, item)) })
          ] })
        ] }) })
      },
      service.id
    )),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { className: "padding-y-6 bg-base-lightest", "aria-labelledby": "grounded-title", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(da, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { id: "grounded-title", className: "font-heading-xl margin-top-0", children: "Clear sources. Tested rules. Human judgment." }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { className: "usa-list measure-7", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Trace requirements to the policy source, jurisdiction and effective date." }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Use sample scenarios to compare expected and observed results." }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Make limits and decisions that need a person explicit." })
      ] })
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { className: "site-cta padding-y-6", "aria-labelledby": "start-title", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(da, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { id: "start-title", className: "font-heading-lg margin-top-0", children: "Not sure which fits?" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "measure-5", children: "Tell us the program, the system and the problem. We\u2019ll say plainly if we can help." }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, { className: "usa-button usa-button--big", to: "/contact", children: "Talk about your project" })
    ] }) })
  ] });
}
export {
  Services as default
};
//# sourceMappingURL=/assets/Services-7QUTGUTB.js.map

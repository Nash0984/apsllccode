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

// src/pages/About.tsx
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var CAREER = [
  {
    years: claimText("career.maryland-range", "years"),
    org: claimText("career.maryland-company"),
    role: claimText("career.maryland-title", "short"),
    note: "Led a new office for benefits outreach, renewals and free tax help."
  },
  {
    years: claimText("career.prosperity-range", "years"),
    org: claimText("career.prosperity-company"),
    role: claimText("career.prosperity-title"),
    note: `Ran a national network of ${claimText("career.practitioner-network")} free tax preparers.`
  },
  {
    years: claimText("career.cwf-range", "years"),
    org: claimText("career.cwf-company"),
    role: claimText("career.cwf-title"),
    note: "Moved free tax filing online when COVID-19 closed tax sites."
  },
  {
    years: claimText("career.philadelphia-revenue-range", "years"),
    org: claimText("career.philadelphia-revenue-company"),
    role: claimText("career.philadelphia-revenue-title"),
    note: "Ran You Earned It Philly, a campaign for the Earned Income Tax Credit."
  },
  {
    years: claimText("career.philadelphia-mayor-range", "years"),
    org: claimText("career.philadelphia-mayor-company"),
    role: claimText("career.philadelphia-mayor-title"),
    note: "Measured how many people lost benefits at renewal."
  },
  {
    years: claimText("career.bdt-range", "years"),
    org: claimText("career.bdt-company"),
    role: claimText("career.bdt-title", "short"),
    note: "Enrolled people in benefits in Pennsylvania, Maryland and New York City."
  }
];
function About() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { className: "site-page-head", "aria-labelledby": "about-title", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(da, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        Seo,
        {
          title: "About",
          description: "We connect tax and benefit program rules to workflows, source-linked requirements and small prototypes.",
          path: "/about"
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "site-eyebrow site-eyebrow--dark", children: "About" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { id: "about-title", className: "font-heading-2xl margin-top-1", children: "Experience inside tax and benefits programs" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "usa-intro measure-5", children: [
        "Applied Policy Systems LLC was founded in Pennsylvania in ",
        claimText("career.aps-founded"),
        ". We work with agencies and vendors on tax-filing and public-benefit systems, drawing on examples from free tax filing, tax credits, SNAP, Medicaid and LIHEAP."
      ] })
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(da, { className: "padding-y-6", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { "aria-labelledby": "founder-title", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid-row grid-gap-lg", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "tablet:grid-col-3", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "img",
          {
            src: "/graham-oneill.jpg",
            alt: `Portrait of ${claimText("identity.founder-name")}`,
            width: 385,
            height: 385,
            className: "width-full height-auto radius-lg shadow-2"
          }
        ) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "tablet:grid-col-9", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { id: "founder-title", className: "font-heading-xl margin-top-0", children: [
            claimText("identity.founder-name"),
            ", founder"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "measure-5", children: [
            claimText("identity.founder-name", "firstName"),
            " has worked in benefits and free tax help for ",
            claimText("career.experience-years"),
            ". He directed the ",
            claimText("career.maryland-title", "short"),
            " at the Maryland Department of Human Services. He has served on the IRS Electronic Tax Administration Advisory Committee since ",
            claimText("career.etac-start"),
            "."
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "measure-5", children: [
            "He holds a ",
            claimText("career.education", "sentence"),
            "."
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "margin-top-6", "aria-labelledby": "career-title", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { id: "career-title", className: "font-heading-xl", children: "Career" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "usa-list usa-list--unstyled", children: CAREER.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "li",
          {
            className: "border-top-1px border-base-lighter padding-y-2",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "margin-0 text-bold", children: item.org }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "margin-0", children: [
                item.role,
                " \xB7 ",
                item.years
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "margin-top-05 margin-bottom-0 text-base-dark measure-5", children: item.note })
            ]
          },
          item.org
        )) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "margin-top-6", "aria-labelledby": "principles-title", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { id: "principles-title", className: "font-heading-xl", children: "How we work" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "measure-5", children: "We trace requirements to their sources and test them with sample cases. Prototypes help teams inspect the logic; they do not make program decisions." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "margin-top-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, { className: "usa-button", to: "/contact", children: "Talk about your project" }) })
    ] })
  ] });
}
export {
  About as default
};
//# sourceMappingURL=/assets/About-7KOW4KPN.js.map

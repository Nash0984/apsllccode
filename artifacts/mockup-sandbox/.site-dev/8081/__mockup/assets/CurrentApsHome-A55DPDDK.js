import "/__mockup/assets/chunk-4IDR4KSO.js";
import {
  __toESM,
  require_jsx_runtime,
  require_react
} from "/__mockup/assets/chunk-6ZL65VLO.js";

// src/components/mockups/site-review/CurrentApsHome.tsx
var import_react = __toESM(require_react(), 1);
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var services = [
  {
    title: "Connect policy to program operations",
    summary: "Bring benefits, tax-program and service-delivery experience to changes that span SNAP, Medicaid, LIHEAP, free tax filing and tax credits.",
    icon: "expert"
  },
  {
    title: "Turn policy into build-ready requirements",
    summary: "Translate laws, policy guidance and tax-filing rules into requirements that policy teams can verify and engineers can test.",
    icon: "requirements"
  },
  {
    title: "Prototype traceable rules and tools",
    summary: "Model selected program rules in small software prototypes so teams can inspect the logic before committing to a production build.",
    icon: "code"
  }
];
var proof = [
  {
    figure: "2,700+",
    label: "Maryland families enrolled in SNAP",
    context: "Maryland DHS, 2025. Graham moved a text campaign to the day summer grocery benefits were issued. It reached 170,700 households in all 24 jurisdictions.",
    sourceLabel: "Maryland DHS, March 19, 2026",
    source: "https://dhs.maryland.gov/targeted-outreach-narrows-snap-enrollment-gap-for-maryland-sun-bucks-families/"
  },
  {
    figure: "15",
    label: "benefit navigators placed at free tax sites",
    context: "Maryland DHS, 2025. Graham designed the model and wrote the application for up to $400,000 in state matching funds. The first cohort served 4 jurisdictions.",
    sourceLabel: "Maryland DHS, Benefit Navigator Corps",
    source: "https://dhs.maryland.gov/six-new-counties-join-maryland-department-of-human-services-benefit-navigator-corps-under-maryland-service-year-program/"
  },
  {
    figure: "$36M",
    label: "in federal refunds in one Philadelphia tax season",
    context: "City of Philadelphia, tax year 2017. Graham ran the You Earned It Philly EITC campaign: 26,000+ returns at 20 City sites.",
    sourceLabel: "City of Philadelphia EITC report, PDF",
    source: "https://www.phila.gov/media/20181128100255/2018-EITC-implementation-report.pdf"
  }
];
function ServiceGlyph({ name }) {
  if (name === "expert") {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 2 4 5v6c0 5.2 3.4 9.8 8 11 4.6-1.2 8-5.8 8-11V5l-8-3Zm-1 14-4-4 1.4-1.4L11 13.2l4.6-4.6L17 10l-6 6Z" }) });
  }
  if (name === "requirements") {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3 5h18v2H3V5Zm3 6h12v2H6v-2Zm3 6h6v2H9v-2Z" }) });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m8.7 16.6-4.6-4.6 4.6-4.6L7.3 6l-6 6 6 6 1.4-1.4Zm6.6 0 4.6-4.6-4.6-4.6L16.7 6l6 6-6 6-1.4-1.4ZM13.2 3l-3 18h2l3-18h-2Z" }) });
}
var footerLinks = [
  ["Services", "/services"],
  ["Demos", "/demos"],
  ["About", "/about"],
  ["Contact", "/contact"],
  ["Privacy", "/privacy"],
  ["Terms", "/terms"]
];
function ApsHeader() {
  const [expanded, setExpanded] = (0, import_react.useState)(false);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { className: "usa-skipnav", href: "#aps-main", children: "Skip to main content" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", { className: "usa-header usa-header--basic", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "usa-nav-container", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "usa-navbar", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", { href: "/", className: "site-brand", "aria-label": "Applied Policy Systems LLC home", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { className: "site-brand__mark", src: "/__mockup/images/aps-cube.svg", width: "44", height: "44", alt: "" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "site-brand__wordmark", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Applied Policy" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Systems LLC" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "usa-menu-btn", type: "button", "aria-expanded": expanded, "aria-controls": "aps-nav", onClick: () => setExpanded(!expanded), children: expanded ? "Close" : "Menu" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { id: "aps-nav", className: `usa-nav${expanded ? " is-open" : ""}`, "aria-label": "Primary navigation", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "usa-nav__primary", children: footerLinks.slice(0, 4).map(([label, href]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { className: "usa-nav__primary-item", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { className: "usa-nav__link", href, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }) }) }, href)) }) })
    ] }) })
  ] });
}
function CurrentApsHome() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "aps-preview", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ApsHeader, {}),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { id: "aps-main", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { className: "site-hero", "aria-labelledby": "aps-hero-title", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid-container", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "tablet-lg:grid-col-9", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "site-eyebrow", children: "For teams building tax and public-benefit systems" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { id: "aps-hero-title", className: "site-hero__title", children: "Turn tax-filing, SNAP, Medicaid and LIHEAP rules into software people can use." }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "site-hero__lede", children: "From free tax filing and tax credits to SNAP, Medicaid and LIHEAP, we help agencies and vendors turn program rules into clear requirements, tests and working prototypes. Led by a former state benefits director and tax-program strategist. Our goal is software that is easier for families to use and easier for program teams to run." }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "site-hero__actions", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { className: "usa-button usa-button--secondary usa-button--big", href: "/contact", children: "Talk about your project" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { className: "usa-button usa-button--outline usa-button--inverse usa-button--big", href: "/services", children: "See how we help" })
        ] })
      ] }) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { className: "padding-y-8", "aria-labelledby": "aps-services-title", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid-container", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "site-eyebrow site-eyebrow--dark", children: "Services" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { id: "aps-services-title", className: "font-heading-xl margin-top-1", children: "How we help connect policy and services" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "site-cards", "aria-label": "Services", children: services.map((service) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "site-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "service-icon", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceGlyph, { name: service.icon }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "font-heading-md margin-top-2 margin-bottom-1", children: service.title }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "margin-y-0", children: service.summary })
        ] }, service.title)) })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { className: "site-proof padding-y-8", "aria-labelledby": "aps-proof-title", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid-container", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "site-eyebrow site-eyebrow--dark", children: "Track record" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { id: "aps-proof-title", className: "font-heading-xl margin-top-1", children: "Results from inside the programs" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "measure-5 font-body-md", children: "Graham O\u2019Neill ran benefits and tax programs for 15 years. These results come from public reports." }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "site-proof__list", children: proof.map((point) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "site-proof__item", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "site-proof__figure", children: point.figure }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "site-proof__label", children: point.label }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "site-proof__context", children: point.context }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", { className: "usa-link", href: point.source, children: [
            "Source: ",
            point.sourceLabel
          ] })
        ] }, point.figure)) })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { className: "padding-y-8", "aria-labelledby": "aps-process-title", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid-container", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid-row grid-gap-lg", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "tablet-lg:grid-col-5", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "site-eyebrow site-eyebrow--dark", children: "How it works" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { id: "aps-process-title", className: "font-heading-xl margin-top-1", children: "From policy to tools people can use" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "font-body-md", children: "We start with the law, program rules and tax-filing guidance. Then we trace each requirement and test back to its source\u2014whether the example is a filing workflow, SNAP, Medicaid or LIHEAP." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "tablet-lg:grid-col-7", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", { className: "usa-process-list", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "usa-process-list__item", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "usa-process-list__heading", children: "Read the rules and the system together" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "margin-top-05", children: "We map how your system applies each rule today, and where it drifts." })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "usa-process-list__item", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "usa-process-list__heading", children: "Write requirements and tests tied to the rule" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "margin-top-05", children: "Each one cites its source, so policy staff and engineers check the same thing." })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "usa-process-list__item", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "usa-process-list__heading", children: "Check the build, case by case" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "margin-top-05", children: "We test the build until the results match the rules." })
          ] })
        ] }) })
      ] }) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { className: "site-cta padding-y-6", "aria-labelledby": "aps-cta-title", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid-container", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid-row grid-gap flex-align-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "tablet-lg:grid-col-8", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { id: "aps-cta-title", className: "font-heading-lg margin-0", children: "Building or improving a public-service system?" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "margin-bottom-0", children: "Tell us what the system needs to do, who it serves and what you need next. We will say plainly if we can help." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "tablet-lg:grid-col-4 tablet-lg:text-right margin-top-2 tablet-lg:margin-top-0", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { className: "usa-button usa-button--big", href: "/contact", children: "Talk about your project" }) })
      ] }) }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", { className: "usa-footer usa-footer--slim", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "usa-footer__primary-section", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid-container", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid-row grid-gap", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mobile-lg:grid-col-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "usa-footer__nav", "aria-label": "Footer navigation", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "grid-row grid-gap", children: footerLinks.map(([label, href]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { className: "mobile-lg:grid-col-auto usa-footer__primary-content", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { className: "usa-footer__primary-link", href, children: label }) }, href)) }) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mobile-lg:grid-col-4", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("address", { className: "usa-footer__address", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "usa-footer__contact-info", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: "mailto:graham@appliedpolicysystems.com", children: "graham@appliedpolicysystems.com" }) }) }) })
      ] }) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "usa-footer__secondary-section", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grid-container", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "margin-0", children: [
        "\xA9 ",
        (/* @__PURE__ */ new Date()).getFullYear(),
        " Applied Policy Systems LLC \xB7 Philadelphia, Pennsylvania"
      ] }) }) })
    ] })
  ] });
}
export {
  CurrentApsHome
};
//# sourceMappingURL=/__mockup/assets/CurrentApsHome-A55DPDDK.js.map

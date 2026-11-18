import {
  ArrowRight,
  ArrowUpRight
} from "/__mockup/assets/chunk-MDMS5JJ2.js";
import "/__mockup/assets/chunk-4IDR4KSO.js";
import {
  __toESM,
  require_jsx_runtime,
  require_react
} from "/__mockup/assets/chunk-6ZL65VLO.js";

// src/components/mockups/site-review/CurrentPortfolioHome.tsx
var import_react = __toESM(require_react(), 1);
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var portrait = "/__mockup/images/graham-oneill.jpg";
var audiences = ["state agencies", "nonprofits", "funders", "tech teams"];
var stats = [
  {
    num: "2,700+",
    label: "enrolled in SNAP after texts to 170,700 Maryland households getting SUN Bucks, the Summer EBT benefit",
    source: "Maryland DHS, 2026",
    href: "https://dhs.maryland.gov/targeted-outreach-narrows-snap-enrollment-gap-for-maryland-sun-bucks-families/",
    accent: "rust"
  },
  {
    num: "$36M",
    label: "in federal refunds from 26,000+ free tax returns in one Philadelphia season",
    source: "City of Philadelphia, 2018 report, PDF",
    href: "https://www.phila.gov/media/20181128100255/2018-EITC-implementation-report.pdf",
    accent: "green"
  },
  {
    num: "15",
    label: "benefit navigators placed at free tax sites in 4 Maryland jurisdictions",
    source: "Maryland DHS, 2026",
    href: "https://dhs.maryland.gov/six-new-counties-join-maryland-department-of-human-services-benefit-navigator-corps-under-maryland-service-year-program/",
    accent: "ochre"
  },
  {
    num: "2 weeks",
    label: "to move free tax filing online, with about 6,000 virtual returns over two seasons",
    source: "GetYourRefund partner list (partnership only; timing and count are author-reported)",
    href: "https://web.archive.org/web/20201202182908/https://www.getyourrefund.org/about-us",
    accent: "plum"
  }
];
var strengths = [
  {
    title: "Program design and launch",
    body: "At Maryland DHS I designed the model that puts benefit navigators at volunteer tax sites, led the build and wrote the training."
  },
  {
    title: "Procurement and contracts",
    body: "I ran Philadelphia\u2019s EITC awareness contract from the request for proposals to vendor monitoring. In Maryland I monitored the mRelief contract behind the SUN Bucks texts."
  },
  {
    title: "Coalitions with many partners",
    body: "I brought Campaign for Working Families into Code for America\u2019s GetYourRefund pilot. In June 2023 I brought together United Way, Code for America, ideas42 and others for the IRS Direct File briefing."
  },
  {
    title: "Policy writing and funding",
    body: "I wrote the application for up to $400,000 in Maryland state cash match and the proposals behind $2.2 million+ in grants at Campaign for Working Families. I co-wrote an NEJM Catalyst article."
  }
];
function PortfolioHeader() {
  const [open, setOpen] = (0, import_react.useState)(false);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { className: "skip-link", href: "#portfolio-main", children: "Skip to main content" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", { className: "site-header", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "wrap header-row", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", { href: "/", className: "site-name", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mark", "aria-hidden": "true", children: "GO" }),
        "Graham O\u2019Neill"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { className: "menu-toggle", type: "button", "aria-label": open ? "Close navigation menu" : "Open navigation menu", "aria-expanded": open, "aria-controls": "portfolio-home-nav", onClick: () => setOpen((v) => !v), children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "menu-bars", "aria-hidden": "true", "data-open": open }),
        open ? "Close" : "Menu"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { id: "portfolio-home-nav", className: `site-nav${open ? " is-open" : ""}`, "aria-label": "Main", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { "aria-current": "page", href: "/", children: "Home" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: "/work", children: "Work" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: "/writing", children: "Writing" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: "/resume", children: "R\xE9sum\xE9" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: "/contact", children: "Contact" }) })
      ] }) })
    ] }) })
  ] });
}
function PortfolioFooter() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "site-footer", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "wrap footer-grid", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "footer-line", children: "Graham O\u2019Neill makes complex public programs easier to use\u2014and easier to run." }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { className: "footer-links", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: "mailto:graham.oneill@gmail.com", children: "graham.oneill@gmail.com" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: "https://www.linkedin.com/in/grahamoneill1", children: "LinkedIn" }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "footer-note", children: "No tracking, no cookies." })
  ] }) });
}
function CurrentPortfolioHome() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "portfolio-preview", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PortfolioHeader, {}),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { id: "portfolio-main", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "wrap", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "hero", "aria-labelledby": "portfolio-hero-title", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "hero-text", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "eyebrow stagger", style: { "--d": 0 }, children: "Public benefits and tax administration" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { id: "portfolio-hero-title", className: "stagger", style: { "--d": 1 }, children: [
            "I make ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "complex public programs" }),
            " easier to use\u2014and easier to run."
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "lede stagger", style: { "--d": 2 }, children: "Tax filing and public benefits are part of the same family experience. Yet families often navigate separate offices and systems. For 15 years, I have worked to make those handoffs easier\u2014from a free tax site to directing a state benefits office." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "hero-software stagger", style: { "--d": 3 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "I also write code" }),
            ", turning policy into practical tools people can use."
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "audience stagger", style: { "--d": 4 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "audience-label", children: "I work with" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "audience-chips", children: audiences.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "chip", children: a }, a)) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "actions stagger", style: { "--d": 5 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", { className: "button", href: "/work", "data-testid": "link-hero-work", children: [
              "See the case studies ",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 18, "aria-hidden": "true", className: "btn-arrow" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { className: "button secondary", href: "/contact", "data-testid": "link-hero-contact", children: "Get in touch" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "hero-portrait stagger", style: { "--d": 2 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "portrait-frame", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: portrait, alt: "Portrait of Graham O\u2019Neill", width: "385", height: "385", "data-testid": "img-portrait" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bridge", "aria-hidden": "true", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Tax filing" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { viewBox: "0 0 120 24", className: "bridge-line", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M2 12 C 30 -4, 90 28, 118 12" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Benefits" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "band", "aria-labelledby": "portfolio-results-title", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { id: "portfolio-results-title", children: "Selected results" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "stats", children: stats.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: `stat accent-${s.accent}`, "data-testid": `stat-${i}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "num", children: s.num }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "label", children: s.label }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", { className: "stat-source", href: s.href, children: [
            s.source,
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 15, "aria-hidden": "true", className: "ext" })
          ] })
        ] }, s.num)) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "credential", children: "Since September 2024: member of the IRS Electronic Tax Administration Advisory Committee, State/Government Subgroup." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { "aria-labelledby": "portfolio-bring-title", className: "bring", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { id: "portfolio-bring-title", children: "Making public services simpler to reach, use, and deliver." }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", { className: "strengths", children: strengths.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "strength", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "strength-n", "aria-hidden": "true", children: String(i + 1).padStart(2, "0") }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: s.title }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: s.body })
        ] }, s.title)) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "cta", "aria-labelledby": "portfolio-cta-title", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { id: "portfolio-cta-title", children: "Let\u2019s talk about what you\u2019re working on." }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Whether you\u2019re shaping a public program or building software, I\u2019d like to hear about it." }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "actions", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", { className: "button", href: "/contact", children: [
          "Get in touch ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 18, "aria-hidden": "true", className: "btn-arrow" })
        ] }) })
      ] })
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PortfolioFooter, {})
  ] });
}
export {
  CurrentPortfolioHome
};
//# sourceMappingURL=/__mockup/assets/CurrentPortfolioHome-XV3FFZF6.js.map

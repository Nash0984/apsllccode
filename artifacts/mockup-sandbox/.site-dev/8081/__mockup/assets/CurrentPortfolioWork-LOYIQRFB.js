import {
  ArrowUpRight,
  Plus,
  Search,
  X
} from "/__mockup/assets/chunk-MDMS5JJ2.js";
import "/__mockup/assets/chunk-4IDR4KSO.js";
import {
  __toESM,
  require_jsx_runtime,
  require_react
} from "/__mockup/assets/chunk-6ZL65VLO.js";

// src/components/mockups/site-review/CurrentPortfolioWork.tsx
var import_react = __toESM(require_react(), 1);
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var topics = [
  { value: "all", label: "All projects" },
  { value: "benefits", label: "SNAP and benefits" },
  { value: "tax", label: "Tax filing" },
  { value: "digital", label: "Online delivery" }
];
var cases = [
  {
    id: "sunbucks",
    accent: "rust",
    topics: ["benefits"],
    kicker: "Maryland Department of Human Services \xB7 2025",
    title: "SUN Bucks families to SNAP by text",
    figure: { num: "2,700+", label: "enrolled in SNAP across all 24 Maryland jurisdictions" },
    context: "Families getting SUN Bucks, the Summer EBT grocery benefit for children, were often eligible for SNAP but not enrolled.",
    did: ["Served as contract monitor for mRelief, the text campaign vendor.", "Moved the launch from May, a poor time to reach school families, to the date SUN Bucks benefits were issued."],
    outcome: "The campaign ran September 9 to 17, 2025. It texted 170,700 households and enrolled 2,700+ in SNAP, about $5.5 million in benefits over six months.",
    source: { label: "Maryland DHS, March 19, 2026", href: "https://dhs.maryland.gov/targeted-outreach-narrows-snap-enrollment-gap-for-maryland-sun-bucks-families/" }
  },
  {
    id: "navigators",
    accent: "green",
    topics: ["benefits", "tax"],
    kicker: "Maryland Department of Human Services \xB7 2025",
    title: "Benefit navigators at free tax sites",
    figure: { num: "15", label: "navigators in 4 jurisdictions in the first cohort" },
    context: "Free tax sites and benefits offices served the same families, but separately.",
    did: ["Designed the model that places benefit navigators at Volunteer Income Tax Assistance sites, and led the build.", "Wrote the application through which the state approved up to $400,000 in cash-match funding.", "Wrote the navigators\u2019 training material."],
    outcome: "15 navigators served in Baltimore City, Baltimore County, Prince George\u2019s County and Washington County in the 2025 cohort.",
    source: { label: "Maryland DHS, Benefit Navigator Corps, September 11, 2026", href: "https://dhs.maryland.gov/six-new-counties-join-maryland-department-of-human-services-benefit-navigator-corps-under-maryland-service-year-program/" }
  },
  {
    id: "yei",
    accent: "ochre",
    topics: ["tax"],
    kicker: "City of Philadelphia, Department of Revenue \xB7 Tax year 2017",
    title: "You Earned It Philly",
    figure: { num: "$36M", label: "in federal refunds from 26,000+ returns at 20 City sites" },
    context: "Many Philadelphians eligible for the Earned Income Tax Credit were not claiming it.",
    did: ["Ran the campaign\u2019s second and third seasons.", "Ran the awareness contract from start to finish: wrote the request for proposals, vetted bidders, selected the vendor and monitored the work.", "Wrote and edited the City\u2019s EITC reports."],
    outcome: "In tax year 2017: 26,000+ returns, $36 million in federal refunds, including $10.6 million in EITC, and $7.2 million in preparation fees avoided. Mailings reached 27,615 residents likely to be eligible.",
    source: { label: "City of Philadelphia, 2018 EITC implementation report, PDF", href: "https://www.phila.gov/media/20181128100255/2018-EITC-implementation-report.pdf" }
  },
  {
    id: "virtual",
    accent: "plum",
    topics: ["tax", "digital"],
    kicker: "Campaign for Working Families, Philadelphia \xB7 2020",
    title: "Free tax filing online in two weeks",
    figure: { num: "About 6,000", label: "virtual returns over two filing seasons" },
    context: "COVID-19 closed the in-person free tax sites in March 2020, in the middle of filing season.",
    did: ["Brought Campaign for Working Families into Code for America\u2019s GetYourRefund pilot as an early partner.", "Built the virtual filing workflow with the site managers and had it running in two weeks."],
    outcome: "The workflow was live within two weeks of site closures and handled about 6,000 virtual returns over two filing seasons.",
    source: { label: "GetYourRefund archived partner list (partnership only; timing and count are author-reported)", href: "https://web.archive.org/web/20201202182908/https://www.getyourrefund.org/about-us" }
  },
  {
    id: "chop",
    accent: "rust",
    topics: ["tax"],
    kicker: "Campaign for Working Families with Children\u2019s Hospital of Philadelphia \xB7 Published 2021",
    title: "Tax credits through a children\u2019s hospital",
    figure: { num: "Almost $700,000", label: "in refunds from 337 returns over 2 years" },
    context: "Families at a children\u2019s hospital were missing tax credits they qualified for.",
    did: ["Ran Campaign for Working Families\u2019 side of the Medical Financial Partnership.", "Co-wrote the NEJM Catalyst article on the results, third of five authors."],
    outcome: "337 returns over 2 years, bringing families almost $700,000 in refunds.",
    source: { label: "NEJM Catalyst, March 17, 2021", href: "https://doi.org/10.1056/CAT.20.0594" }
  }
];
var moreWork = [
  { lead: "Taxpayer Opportunity Network, Prosperity Now.", body: "I ran the network, which reached 10,000+ free tax practitioners, with learning events, weekly tax-season dispatches and an annual survey." },
  { lead: "Innovation Briefs, August 2023.", body: "I conceived the series, interviewed the authors and published six briefs with the Tax Equity Funders Network.", writingLink: true },
  { lead: "Prison Prep, 2021.", body: "I conceived it and wrote the process plan with the Philadelphia Department of Prisons, then ran it unfunded on GetYourRefund as drop-off free tax preparation with local low-income taxpayer clinics." },
  { lead: "IRS Direct File, at Prosperity Now.", body: "I sat on both national stakeholder committees, subject matter experts and outreach, and brought together United Way, Code for America, ideas42 and others for the IRS Direct File briefing in June 2023." }
];
var nav = [["Home", "/"], ["Work", "/work"], ["Writing", "/writing"], ["R\xE9sum\xE9", "/resume"], ["Contact", "/contact"]];
function Mark({ text, query }) {
  if (!query) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: text });
  const i = text.toLowerCase().indexOf(query.toLowerCase());
  return i < 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: text }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    text.slice(0, i),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("mark", { children: text.slice(i, i + query.length) }),
    text.slice(i + query.length)
  ] });
}
function CaseCard({ c, index, query, defaultOpen = false }) {
  const [open, setOpen] = (0, import_react.useState)(defaultOpen);
  const panelId = `portfolio-case-panel-${c.id}`;
  const topicLabels = c.topics.map((t) => topics.find((x) => x.value === t)?.label ?? t);
  const q = query.trim();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { className: `case accent-${c.accent}${open ? " is-open" : ""}`, "data-testid": `card-case-${c.id}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { "aria-labelledby": `case-${c.id}`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "case-top", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "case-index", "aria-hidden": "true", children: String(index + 1).padStart(2, "0") }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "case-main", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "case-kicker", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { text: c.kicker, query: q }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { id: `case-${c.id}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { text: c.title, query: q }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "case-figure", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "num", children: c.figure.num }),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "figure-label", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { text: c.figure.label, query: q }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "case-tags", "aria-label": "Topics", children: topicLabels.map((label) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: label }, label)) })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { type: "button", className: "case-toggle", "aria-expanded": open, "aria-controls": panelId, onClick: () => setOpen((v) => !v), "data-testid": `button-toggle-case-${c.id}`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "case-toggle-icon", "aria-hidden": "true", size: 18 }),
      open ? "Hide details" : "Context, what I did and outcome",
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "sr-only", children: [
        " for ",
        c.title
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { id: panelId, className: "case-details", hidden: !open, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "case-cols", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Context" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { text: c.context, query: q }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "What I did" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: c.did.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { text: item, query: q }) }, item)) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "case-outcome", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Outcome" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { text: c.outcome, query: q }) })
      ] })
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "case-source", children: [
      "Source: ",
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", { href: c.source.href, "data-testid": `link-source-${c.id}`, children: [
        c.source.label,
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 15, "aria-hidden": "true", className: "ext" })
      ] })
    ] })
  ] }) });
}
function PortfolioChrome() {
  const [open, setOpen] = (0, import_react.useState)(false);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { className: "skip-link", href: "#portfolio-main", children: "Skip to main content" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", { className: "site-header", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "wrap header-row", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", { href: "/", className: "site-name", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mark", "aria-hidden": "true", children: "GO" }),
        "Graham O\u2019Neill"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { className: "menu-toggle", type: "button", "aria-label": open ? "Close navigation menu" : "Open navigation menu", "aria-expanded": open, "aria-controls": "portfolio-work-nav", onClick: () => setOpen((v) => !v), children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "menu-bars", "aria-hidden": "true", "data-open": open }),
        open ? "Close" : "Menu"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { id: "portfolio-work-nav", className: `site-nav${open ? " is-open" : ""}`, "aria-label": "Main", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: nav.map(([label, href]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href, "aria-current": href === "/work" ? "page" : void 0, children: label }) }, href)) }) })
    ] }) })
  ] });
}
function CurrentPortfolioWork() {
  const [topic, setTopic] = (0, import_react.useState)("all");
  const [query, setQuery] = (0, import_react.useState)("");
  const q = query.trim().toLowerCase();
  const results = (0, import_react.useMemo)(() => cases.filter((item) => {
    if (topic !== "all" && !item.topics.includes(topic)) return false;
    if (!q) return true;
    return [item.kicker, item.title, item.figure.num, item.figure.label, item.context, ...item.did, item.outcome, item.source.label].join(" ").toLowerCase().includes(q);
  }), [topic, q]);
  const counts = (0, import_react.useMemo)(() => {
    const count = { all: cases.length };
    for (const item of cases) for (const t of item.topics) count[t] = (count[t] ?? 0) + 1;
    return count;
  }, []);
  const reset = () => {
    setTopic("all");
    setQuery("");
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "portfolio-preview", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PortfolioChrome, {}),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { id: "portfolio-main", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "wrap", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "page-head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "eyebrow", children: "Case studies" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Work" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "lede", children: "Public services should work in real life, not just on paper. These five case studies span tax filing and public benefits, including examples of how I connected them. Each shows what I did, what changed, and the public record behind it." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "case-browser", "aria-labelledby": "case-browser-title", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { id: "case-browser-title", className: "case-browser-title", children: "Browse projects by topic" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "browser-controls", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { className: "case-filters", "aria-describedby": "case-filter-hint", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", { children: "Show projects about" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "case-filter-hint", id: "case-filter-hint", children: "Select a topic to show related case studies. Choose all projects to reset." }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "case-filter-buttons", children: topics.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: "case-filter", "data-checked": topic === t.value, children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { type: "radio", name: "case-filter", value: t.value, checked: topic === t.value, onChange: () => setTopic(t.value), "data-testid": `radio-filter-${t.value}` }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.label }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "count", "aria-label": `${counts[t.value] ?? 0} projects`, children: counts[t.value] ?? 0 })
            ] }, t.value)) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "search", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { htmlFor: "case-search", children: "Search case studies" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "search-box", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 18, "aria-hidden": "true" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { id: "case-search", type: "search", value: query, onChange: (e) => setQuery(e.target.value), placeholder: "Try SNAP, Philadelphia, mRelief", autoComplete: "off", "data-testid": "input-search" }),
              query && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "search-clear", onClick: () => setQuery(""), "aria-label": "Clear search", "data-testid": "button-clear-search", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 16, "aria-hidden": "true" }) })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "result-count", role: "status", "aria-live": "polite", "data-testid": "text-result-count", children: [
          "Showing ",
          results.length,
          " of ",
          cases.length,
          " projects"
        ] }),
        results.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", { className: "cases", children: results.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CaseCard, { c, index: cases.indexOf(c), query, defaultOpen: i === 0 && !q && topic === "all" }, c.id)) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "empty", "data-testid": "state-empty", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "empty-title", children: "No case study matches that." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "muted", children: "Try a broader word, or look through all five projects." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "button secondary", onClick: reset, "data-testid": "button-reset-filters", children: "Show all projects" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { "aria-labelledby": "more-title", className: "more", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { id: "more-title", children: "More work" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "more-list", children: moreWork.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: m.lead }),
          " ",
          m.body,
          " ",
          "writingLink" in m && m.writingLink && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: "/writing", "data-testid": "link-more-writing", children: "See Writing" }),
            "."
          ] })
        ] }, m.lead)) })
      ] })
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "site-footer", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "wrap footer-grid", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "footer-line", children: "Graham O\u2019Neill makes complex public programs easier to use\u2014and easier to run." }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { className: "footer-links", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: "mailto:graham.oneill@gmail.com", children: "graham.oneill@gmail.com" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: "https://www.linkedin.com/in/grahamoneill1", children: "LinkedIn" }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "footer-note", children: "No tracking, no cookies." })
    ] }) })
  ] });
}
export {
  CurrentPortfolioWork
};
//# sourceMappingURL=/__mockup/assets/CurrentPortfolioWork-LOYIQRFB.js.map

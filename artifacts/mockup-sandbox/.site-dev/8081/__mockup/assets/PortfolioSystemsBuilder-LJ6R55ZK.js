import {
  contrastRatio,
  cssDownload,
  jsonDownload,
  paletteVariables,
  tokenData
} from "/__mockup/assets/chunk-XCME3HCH.js";
import {
  __toESM,
  require_jsx_runtime
} from "/__mockup/assets/chunk-6ZL65VLO.js";

// src/components/mockups/brand-directions/systems/PortfolioSystemsBuilder.tsx
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var brand = tokenData.brands.portfolio;
var roles = [
  ["background", "Background"],
  ["foreground", "Reading ink"],
  ["primary", "Primary"],
  ["accent", "Annotation"],
  ["muted", "Quiet surface"]
];
function ContrastRows() {
  return brand.pairings.map((pair) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: pair.use }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "bb-ratio", children: [
      contrastRatio(pair.foreground, pair.background),
      ":1"
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [
      pair.minimum,
      ":1 target"
    ] })
  ] }, pair.use));
}
function ColorSpecimen({ colors, theme }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "bb-panel", "data-theme": theme, style: paletteVariables(colors), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "bb-kicker", children: [
      theme,
      " identity specimen"
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bb-swatch-row", children: roles.map(([key, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-swatch", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bb-swatch-color", style: { backgroundColor: colors[key] }, "aria-label": `${label} color` }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("code", { children: [
        label,
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
        colors[key]
      ] })
    ] }, key)) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "bb-meta", children: [
      "Primary action \xB7 ",
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bb-btn", children: "Review the work" })
    ] })
  ] });
}
function PortfolioSystemsBuilder() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", { "data-brand-board": "BRAND-PORT-2", style: paletteVariables(brand.colors), children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-shell", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "bb-topbar", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { className: "bb-brand", href: "#port2-top", "aria-label": "Graham O\u2019Neill brand board home", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "bb-brand-name", children: [
        "Graham O\u2019Neill ",
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bb-meta", children: "/ portfolio identity" })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", { className: "bb-nav", "aria-label": "Board sections", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: "#port2-direction", children: "Direction" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: "#port2-system", children: "Visual system" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: "#port2-voice", children: "Voice" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: "#port2-standards", children: "Standards" })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { id: "port2-top", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "bb-hero", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-hero-layout", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-hero-copy", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-kicker", children: "Proposed \xB7 BRAND-PORT-2 \xB7 Systems Builder" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bb-status", children: "Proposed direction" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: brand.voice.headline }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-lede", children: "A personal identity for the person who can trace a public program from policy language to the point where someone has to use it\u2014and show how the software was built along the way." }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-downloads", "aria-label": "Download proposed direction files", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: jsonDownload(brand), download: "brand-port-2-tokens.json", children: "Download palette JSON" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: cssDownload(brand), download: "brand-port-2-palette.css", children: "Download palette CSS" })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", { className: "bb-portrait", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: "/__mockup/images/graham-oneill.jpg", alt: "Portrait of Graham O\u2019Neill" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", { className: "bb-meta", children: "Personal identity only \xB7 supplied portrait" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-path-band", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Policy \u2192 operations \u2192 software" }),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bb-meta", children: "The route is the story; evidence shows who did what." })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "bb-section", id: "port2-direction", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-section-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-kicker", children: "01 / Identity rationale" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Make the system understandable, then make the work inspectable." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "\u201CSystems Builder\u201D foregrounds the bridge between public-program judgment and hands-on engineering. It is not a claim about a particular software product or production outcome." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-rail", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-rail-item", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Start with the friction" }),
            "Explain the program or operational problem in everyday terms."
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-rail-item", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Name my part" }),
            "Separate my decisions and work from the contribution of partners and teams."
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-rail-item", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Leave a trail" }),
            "Put sources, dates, scope and a relevant next step close to the evidence."
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "bb-section", id: "port2-application", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-section-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-kicker", children: "02 / Illustrative application" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Project sheet, not a case-study claim" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A reusable one-page reading order for a verified project. The sample below demonstrates structure only; no project result or capability is being asserted." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-panel bb-project", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-project-top", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "bb-project-title", children: "From rule language to a reviewable path" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bb-project-label", children: "Illustrative specimen \xB7 no project facts" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-lede", children: "A reader should be able to see the public-service question, what I contributed, and where the record can be checked." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", { className: "bb-project-flow", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Program question" }),
              " What was hard to understand, operate or maintain?"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "My contribution" }),
              " Name the decisions, artifacts and shared team work separately."
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Evidence & boundary" }),
              " Link source, period, geography and what the source does not establish."
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-meta", children: "Source note belongs beside the claim \xB7 role attribution stays explicit \xB7 no unsupported result figure." })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "bb-section", id: "port2-system", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-section-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-kicker", children: "03 / Visual system" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Cool field notes with a route through the work." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Blue-green public-service tones distinguish this proposal from the current warm portfolio treatment. Rust annotation is used sparingly to mark a question or handoff\u2014not to imply status." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-light-dark", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ColorSpecimen, { colors: brand.colors, theme: "light" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ColorSpecimen, { colors: brand.darkColors, theme: "dark" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-grid bb-grid--2", style: { marginTop: "1.25rem" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "bb-panel", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Neutral scale" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bb-scale", children: Object.entries(brand.neutralScale).map(([step, color]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-scale-item", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bb-scale-color", style: { backgroundColor: color } }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: step }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: color })
            ] }, step)) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "bb-panel", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Typography specimens" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-type-sample", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { style: { font: "600 1.65rem/1.15 'Source Serif 4', Georgia, serif" }, children: "A public program is a lived route." }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "bb-type-name", children: [
                "Display \xB7 ",
                brand.typography.display
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-type-sample", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { style: { font: "1rem/1.55 'Source Sans 3', sans-serif" }, children: "I explain what I did, where the source comes from and what still needs a person\u2019s review." }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "bb-type-name", children: [
                "Body \xB7 ",
                brand.typography.body,
                " \xB7 16px minimum"
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-type-sample", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { style: { font: ".9rem/1.4 'Public Sans Web', sans-serif", letterSpacing: ".05em" }, children: "SOURCE \xB7 ROLE \xB7 PERIOD \xB7 SCOPE" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "bb-type-name", children: [
                "Label \xB7 ",
                brand.typography.mono
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "bb-panel", style: { marginTop: "1rem" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Compact contrast check" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-meta", children: "Listed pairs only. Ratios use WCAG relative luminance; this is not a general WCAG compliance claim." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", { className: "bb-contrast", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { scope: "col", children: "Context" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { scope: "col", children: "Ratio" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { scope: "col", children: "Reference" })
            ] }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContrastRows, {}) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "bb-section", id: "port2-voice", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-section-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-kicker", children: "04 / Voice in use" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "First person, specific about evidence and next steps." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bb-grid bb-grid--2", children: Object.entries(brand.voice).map(([label, text]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("blockquote", { className: "bb-panel bb-voice", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: label === "cta" ? "CTA proposal" : `${label} proposal` }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: text })
        ] }, label)) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "bb-section", id: "port2-standards", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-section-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-kicker", children: "05 / Practical rules" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Make a complete reading path\u2014not a developer showcase." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Future software descriptions must reflect verified work. Where the scope is internal or illustrative, say so plainly rather than filling in an imagined public journey." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-callout", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Reader order:" }),
          " contribution \u2192 inspectable evidence \u2192 next step. For public-facing software, document the real entry, inputs, outcome, help/correction and role handoffs; otherwise state the internal scope."
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", { children: "Open proposed graphic, motion and accessibility rules" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: brand.guidance.map((rule) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: rule }, rule)) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Keep path lines supplemental to labels; retain keyboard focus, reduce motion when requested and reflow to one column at phone widths." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", { children: "Open expert walkthrough questions (not participant research)" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-examples", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Hiring executive:" }),
              " Can I locate Graham\u2019s contribution, evidence and a r\xE9sum\xE9/next step?"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Technical reviewer:" }),
              " Can I inspect the software evidence without reading a fabricated product demo?"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Public-program practitioner:" }),
              " Does the account include real entry, help, correction and staff handoffs\u2014or state what is not known?"
            ] })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", { className: "bb-foot", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Proposed direction only." }),
        " Evidence basis: supplied voice guide, local portfolio style references and supplied portrait. No new outcome figures, product capabilities, affiliations or participant findings are claimed."
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: "#port2-top", children: "Back to board top \u2191" })
    ] })
  ] }) });
}
export {
  PortfolioSystemsBuilder as default
};
//# sourceMappingURL=/__mockup/assets/PortfolioSystemsBuilder-LJ6R55ZK.js.map

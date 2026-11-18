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

// src/components/mockups/brand-directions/systems/ApsVerifiableSystems.tsx
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var brand = tokenData.brands.aps;
var roles = [
  ["background", "Background"],
  ["foreground", "Reading ink"],
  ["primary", "Primary"],
  ["accent", "Review marker"],
  ["muted", "Quiet surface"]
];
var markUrl = "/__mockup/images/aps-cube.svg";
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
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-mini-header", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: markUrl, alt: "Applied Policy Systems cube mark" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Applied Policy Systems LLC" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bb-swatch-row", style: { marginTop: ".9rem" }, children: roles.map(([key, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-swatch", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bb-swatch-color", style: { backgroundColor: colors[key] }, "aria-label": `${label} color` }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("code", { children: [
        label,
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
        colors[key]
      ] })
    ] }, key)) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "bb-meta", children: [
      "Primary action \xB7 ",
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bb-btn", children: "Review the scope" })
    ] })
  ] });
}
function ApsVerifiableSystems() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", { "data-brand-board": "BRAND-APS-2", style: paletteVariables(brand.colors), children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-shell", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "bb-topbar", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", { className: "bb-brand", href: "#aps2-top", "aria-label": "Applied Policy Systems brand board home", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: markUrl, alt: "" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "bb-brand-name", children: [
          "Applied Policy Systems LLC ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bb-meta", children: "/ identity proposal" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", { className: "bb-nav", "aria-label": "Board sections", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: "#aps2-direction", children: "Direction" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: "#aps2-system", children: "Visual system" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: "#aps2-voice", children: "Voice" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: "#aps2-standards", children: "Standards" })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { id: "aps2-top", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { className: "bb-hero", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-hero-layout", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-kicker", children: "Proposed \xB7 BRAND-APS-2 \xB7 Verifiable Systems" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bb-status", children: "Proposed direction" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: brand.voice.headline }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-lede", children: "A consultancy identity organized like a reviewable working document: what the firm can examine, what it can produce, and where judgment or further verification remains with people." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-downloads", "aria-label": "Download proposed direction files", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: jsonDownload(brand), download: "brand-aps-2-tokens.json", children: "Download palette JSON" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: cssDownload(brand), download: "brand-aps-2-palette.css", children: "Download palette CSS" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", { className: "bb-doc-stamp", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Reading order" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Service \u2192 deliverable \u2192 limits \u2192 evidence / review \u2192 next step" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-meta", children: "A design-system reference, not a government relationship or certification." })
        ] })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "bb-section", id: "aps2-direction", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-section-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-kicker", children: "01 / Identity rationale" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Make the work inspectable before asking for trust." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "\u201CVerifiable Systems\u201D puts scrutiny and scope on the page. The firm\u2019s voice is \u201Cwe\u201D; founder-specific history belongs in an About context, not in a service pitch." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", { className: "bb-ledger", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-ledger-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Approach" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: "Connect policy language to program operations and the people who have to use the resulting process." })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-ledger-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Possible work" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: "Map rules, write build-ready requirements, or prototype traceable rules and tools as appropriate to the question\u2014not as a fixed service count." })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-ledger-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Boundary" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: "A prototype is illustrative, not production software or an official eligibility decision. People make program decisions." })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "bb-section", id: "aps2-application", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-section-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-kicker", children: "02 / Illustrative application" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Proposal cover + scope note" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "This is a format specimen only\u2014not a live proposal, engagement promise, client outcome or product screen." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-proposal", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-proposal-head", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-proposal-mark", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: markUrl, alt: "Applied Policy Systems cube mark" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Applied Policy Systems LLC" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bb-project-label", children: "Illustrative proposal specimen" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-proposal-body", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-kicker", children: "Program question" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Where do written rules become hard to apply consistently?" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "We can help make the current process, requirements and review questions visible before a team decides what to change or build." }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", { className: "bb-project-flow", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Clarify the rule" }),
                  " Identify source material and unresolved interpretation."
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Map the operating path" }),
                  " Surface roles, handoffs and information needs for review."
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Document a next artifact" }),
                  " Agree what can be specified or prototyped and who must review it."
                ] })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", { className: "bb-limit", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Limits stay visible" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Scope, source authority and decision ownership must be agreed for a real engagement." }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A model-generated draft needs review. No system or official determination is implied." })
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "bb-section", id: "aps2-system", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-section-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-kicker", children: "03 / Visual system" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "A formal review ledger with a clear mark." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Deep cyan, cool neutrals and a restrained gold review marker echo the supplied APS/USWDS context while shifting the composition toward documentation and traceability. The existing custom mark is used byte-for-byte." })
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
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { style: { font: "700 1.55rem/1.25 'Merriweather Web', Georgia, serif" }, children: "A reviewable rule has a source and a boundary." }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "bb-type-name", children: [
                "Display \xB7 ",
                brand.typography.display
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-type-sample", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { style: { font: "1rem/1.55 'Public Sans Web', sans-serif" }, children: "We describe the work, the decision owner and the review needed before anyone relies on a prototype." }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "bb-type-name", children: [
                "Body \xB7 ",
                brand.typography.body,
                " \xB7 16px minimum"
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-type-sample", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { style: { font: "700 .9rem/1.4 'Public Sans Web', sans-serif", letterSpacing: ".05em" }, children: "SOURCE / SCOPE / REVIEW" }),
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
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "bb-section", id: "aps2-voice", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-section-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-kicker", children: "04 / Voice in use" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Company voice; plain about what needs review." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bb-grid bb-grid--2", children: Object.entries(brand.voice).map(([label, text]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("blockquote", { className: "bb-panel bb-voice", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: label === "cta" ? "CTA proposal" : `${label} proposal` }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: text })
        ] }, label)) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "bb-section", id: "aps2-standards", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-section-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-kicker", children: "05 / Practical rules" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Show scope and review as part of the identity." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Clients should be able to question the proposed work, see its limits and know the next conversation is about scope\u2014not a promised outcome." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-callout", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Public/client experience standard:" }),
          " Explain who enters, what information is used, what the outcome means, how to get help or correct an error, and where responsibility hands off. If the verified scope is internal, state that honestly."
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", { children: "Open proposed mark, graphic and accessibility rules" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: brand.guidance.map((rule) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: rule }, rule)) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Do not add unverified clear-space or minimum-size requirements. Proposed use here keeps the supplied mark intact, paired with readable text and sufficient surrounding space." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", { children: "Open expert walkthrough questions (not participant research)" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-examples", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Prospective client:" }),
              " Can I identify the deliverable, boundary, review path and next step?"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Technical reviewer:" }),
              " Is a prototype clearly distinguished from production readiness and an official decision?"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Public-program practitioner:" }),
              " Are applicant/taxpayer entry, help, correction and role handoffs accounted for\u2014or explicitly out of known scope?"
            ] })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", { className: "bb-foot", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Proposed direction only." }),
        " The APS mark is retained exactly; USWDS is a design-system reference only, not government affiliation or certification. Source limits do not support new result figures or product capabilities."
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: "#aps2-top", children: "Back to board top \u2191" })
    ] })
  ] }) });
}
export {
  ApsVerifiableSystems as default
};
//# sourceMappingURL=/__mockup/assets/ApsVerifiableSystems-ERZZ4L26.js.map

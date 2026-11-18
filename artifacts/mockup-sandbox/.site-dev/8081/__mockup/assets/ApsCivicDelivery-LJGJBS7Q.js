import {
  tokens_default
} from "/__mockup/assets/chunk-BZCEV5H4.js";
import {
  __toESM,
  require_jsx_runtime
} from "/__mockup/assets/chunk-6ZL65VLO.js";

// src/components/mockups/brand-directions/leadership/ApsCivicDelivery.tsx
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var tokens = JSON.parse(tokens_default);
var brand = tokens.brands.aps;
var contrast = (a, b) => {
  const lum = (hex) => {
    const c = hex.replace("#", "").match(/.{2}/g).map((v) => parseInt(v, 16) / 255).map((v) => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  };
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return ((hi + 0.05) / (lo + 0.05)).toFixed(2);
};
var vars = (obj) => Object.entries(obj).map(([k, v]) => `  --${k.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)}: ${v};`).join("\n");
var css = `/* Proposed ${brand.reference} palette; use data-theme="dark" for the companion set. */
:root {
${vars(brand.colors)}
${Object.entries(brand.neutralScale).map(([k, v]) => `  --neutral-${k}: ${v};`).join("\n")}
  --font-display: "${brand.typography.display}";
  --font-body: "${brand.typography.body}";
  --font-mono: ${brand.typography.mono};
}
:root[data-theme="dark"] {
${vars(brand.darkColors)}
}
`;
var style = (set) => ({ "--bg": set.background, "--fg": set.foreground, "--primary": set.primary, "--primary-fg": set.primaryForeground, "--secondary": set.secondary, "--accent": set.accent, "--muted": set.muted, "--border": set.border, "--focus": set.focus });
var roles = ["background", "foreground", "primary", "primaryForeground", "secondary", "accent", "muted", "border", "focus"];
function ApsCivicDelivery() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", { "data-brand-board": true, "data-reference": "BRAND-APS-1", className: "is-aps", style: style(brand.colors), children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-shell", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "bb-top", id: "aps1-start", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-meta", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Identity study \xB7 Applied Policy Systems LLC" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bb-proposed", children: "Proposed direction 01" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-intro-grid", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-kicker", children: "BRAND-APS-1 / Civic delivery" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: brand.voice.headline }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-lede", children: "A capable, accountable collaborator turning policy questions into work public-program teams can examine, use, and maintain." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Clarity about deliverables and limits is part of the service\u2014not fine print after a promise." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", { className: "bb-jump", "aria-label": "Board sections", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: "#aps1-idea", children: "Position" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: "#aps1-palette", children: "Palette" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: "#aps1-type", children: "Type" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: "#aps1-specimens", children: "Applications" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: "#aps1-voice", children: "Voice" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-ui", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-mark-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { className: "bb-mark", src: "/__mockup/images/aps-cube.svg", alt: "Applied Policy Systems custom cube mark" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
              "Applied Policy",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
              "Systems LLC"
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-fontlabel", children: "Exact existing custom mark \xB7 paired with readable wordmark" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Mark stays intact; do not redraw, crop, distort, or add text inside it." })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "bb-section", id: "aps1-idea", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-kicker", children: "Position before decoration" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Make the public program practical." }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-split", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "What prospects need to know" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "We help connect policy to program operations, write build-ready requirements, and prototype traceable rules and tools. Those are flexible themes\u2014not a fixed service count or universal promise." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Where trust comes from" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Show the client problem, possible work product, assumptions and boundaries, then the next conversation. Attribute prior career evidence to the founder\u2019s earlier work rather than implying it was an LLC engagement." })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", { children: "How this differs from Graham\u2019s personal identity" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "APS uses \u201Cwe\u201D for the firm\u2019s approach and services. The portfolio uses \u201CI\u201D for Graham\u2019s own work and judgment. Shared standards of clarity and accountability remain; audience, attribution, and purpose differ." })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "bb-section", id: "aps1-palette", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-kicker", children: "Role-based color system" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Civic evergreen with a copper signal." }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Green-blue carries dependable service structure; mineral neutrals keep documents readable. Copper marks a prompt or key detail, not a large field of body text. The palette retains a recognizable civic character without claiming government status." }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bb-swatchgrid", children: roles.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-swatch", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { style: { background: brand.colors[r] } }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
          r.replace(/[A-Z]/g, " $&"),
          " \xB7 ",
          brand.colors[r]
        ] })
      ] }, r)) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-fontlabel", children: "Neutral scale \xB7 mist to deep slate" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bb-scale", children: Object.entries(brand.neutralScale).map(([step, color]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { background: color, color: Number(step) < 500 ? "#1e3438" : "#fff" }, children: step }, step)) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-pair", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-sample", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-mark-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { className: "bb-mark", src: "/__mockup/images/aps-cube.svg", alt: "" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Applied Policy Systems LLC" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Light mark treatment \xB7 preserve the exact source artwork and surrounding clear space." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: "#aps1-specimens", children: "See the delivery brief" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-sample dark", style: { background: "#1e302f", borderColor: "#718580" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-mark-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { className: "bb-mark", src: "/__mockup/images/aps-cube.svg", alt: "" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Applied Policy Systems LLC" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Dark identity specimen \xB7 white wordmark and source mark remain individually legible." })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Selected contrast checks" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Calculated ratios for these specified foreground/background pairs only. Not a blanket WCAG claim." }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bb-tablewrap", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Use" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Foreground / background" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Ratio" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Reference" })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: brand.pairings.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: p.use }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [
            p.foreground,
            " / ",
            p.background
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [
            contrast(p.foreground, p.background),
            ":1"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [
            p.minimum,
            ":1 target"
          ] })
        ] }, p.use)) })
      ] }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "bb-section", id: "aps1-type", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-kicker", children: "Type system" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Public information, with enough character." }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-specimen", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bb-fontlabel", children: "Display \xB7 Merriweather Web \xB7 bold" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bb-serif", style: { fontSize: "clamp(2rem,5vw,3rem)" }, children: "Policy, translated into work." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-specimen", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bb-fontlabel", children: "Body \xB7 Public Sans Web \xB7 17 / 26" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-lede", children: "We help program teams see how rules, operations, and people\u2019s service experience connect." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-specimen", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bb-fontlabel", children: "Caption \xB7 Public Sans Web \xB7 14 / 20" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-fontlabel", children: "SCOPE NOTE \xB7 ILLUSTRATIVE EXAMPLE \xB7 HUMAN REVIEW REQUIRED" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-specimen", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bb-fontlabel", children: "Technical annotation \xB7 system monospace" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "question \u2192 requirements \u2192 reviewable prototype" })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "bb-section", id: "aps1-specimens", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-kicker", children: "Illustrative application \xB7 not a live page or product" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Engagement brief / proposal cover" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-doc", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-dochead", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-mark-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { className: "bb-mark", src: "/__mockup/images/aps-cube.svg", alt: "" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
              "Applied Policy",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
              "Systems LLC"
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "bb-doclabel", children: [
            "Illustrative engagement note",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
            "01 / proposed format"
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Clarify the path from policy to operations" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-lede", children: "A working outline for a public-program team assessing where rules, tools, and service experience meet." }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-docgrid", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Possible work product" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { className: "bb-rulelist", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "A map of policy questions and operational handoffs." }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Build-ready requirements tied to the team\u2019s confirmed needs." }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "A small, traceable prototype where useful, clearly labeled as illustrative." })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", { className: "bb-alert", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Boundaries to make explicit" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Scope, data, assumptions, decision authority, review responsibilities, and what remains outside the engagement are agreed with the client. A prototype is not a production service or official eligibility determination." }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { className: "bb-button", href: "#aps1-voice", children: "See proposed CTA language" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-split", style: { marginTop: 24 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-ui", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-kicker", children: "Component / status and scope" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Illustrative material" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "This example uses no program data. Model-generated drafts require review; people make program decisions." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bb-proposed", children: "Sample / fabricated data only" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-ui", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-kicker", children: "Component / empty collection" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "No materials listed" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "There are no materials in this collection yet. Ask us what documentation is available." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { className: "bb-button alt", href: "#aps1-voice", children: "Ask about available documentation" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "bb-section", id: "aps1-voice", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-kicker", children: "Writing examples \xB7 company voice" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Capable, specific, measured." }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bb-copygrid", children: Object.entries({ Headline: brand.voice.headline, Welcome: brand.voice.welcome, Error: brand.voice.error, "Empty state": brand.voice.empty, "Call to action": brand.voice.cta }).map(([label, text]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-copy", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
          label,
          " \xB7 company \u201Cwe\u201D"
        ] }),
        text
      ] }, label)) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", { children: "Client reading order and future software standards" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Help a prospective client understand the service, possible deliverable, engagement limits, and next step. No new capabilities or outcomes are claimed here. Future software presentation must show actual public/applicant/taxpayer entry, inputs, outcome, help and correction paths, and role handoffs\u2014or honestly identify internal scope." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", { children: "USWDS alignment and practical logo rules" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { className: "bb-rulelist", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Use USWDS as a reference for familiar, accessible public-service patterns; this board does not imply government affiliation, certification, or full USWDS adoption." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Use the exact existing APS SVG mark beside the readable \u201CApplied Policy Systems LLC\u201D wordmark. Proposed spacing and scale are design guidance only; no strict source-approved measurements were found." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Do not recolor, crop, distort, redraw, rotate, or place words over the mark. Check its contrast in every actual setting." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Use labels as well as color for statuses, visible keyboard focus, semantic headings, descriptive links and native disclosures. Maintain at least 16px body text." }),
          brand.guidance.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: g }, g))
        ] })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "bb-section", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-kicker", children: "Portable palette files" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Tokens and CSS, ready to inspect" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Both downloads are generated from the shared proposed token source and work directly from this static board." }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-jump", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { className: "bb-download", download: "brand-aps-1-tokens.json", href: `data:application/json;charset=utf-8,${encodeURIComponent(tokens_default)}`, children: "Download JSON tokens" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { className: "bb-download", download: "brand-aps-1-palette.css", href: `data:text/css;charset=utf-8,${encodeURIComponent(css)}`, children: "Download CSS palette" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: "#aps1-start", children: "Back to beginning \u2191" })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "bb-foot", children: "Proposed identity study \xB7 BRAND-APS-1 \xB7 No live service, government affiliation, certification, client outcome, or software capability is implied." })
  ] }) });
}
export {
  ApsCivicDelivery as default
};
//# sourceMappingURL=/__mockup/assets/ApsCivicDelivery-LJGJBS7Q.js.map

import {
  tokens_default
} from "/__mockup/assets/chunk-BZCEV5H4.js";
import {
  __toESM,
  require_jsx_runtime
} from "/__mockup/assets/chunk-6ZL65VLO.js";

// src/components/mockups/brand-directions/leadership/PortfolioLeadership.tsx
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var tokens = JSON.parse(tokens_default);
var brand = tokens.brands.portfolio;
var contrast = (a, b) => {
  const lum = (hex) => {
    const c = hex.replace("#", "").match(/.{2}/g).map((v) => parseInt(v, 16) / 255).map((v) => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  };
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return ((hi + 0.05) / (lo + 0.05)).toFixed(2);
};
var cssDownload = () => {
  const vars = (obj) => Object.entries(obj).map(([k, v]) => `  --${k.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)}: ${v};`).join("\n");
  return `/* Proposed ${brand.reference} palette; use data-theme="dark" for the companion set. */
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
};
var palette = (set) => ({
  "--bg": set.background,
  "--fg": set.foreground,
  "--primary": set.primary,
  "--primary-fg": set.primaryForeground,
  "--secondary": set.secondary,
  "--accent": set.accent,
  "--muted": set.muted,
  "--border": set.border,
  "--focus": set.focus
});
var swatches = ["background", "foreground", "primary", "primaryForeground", "secondary", "accent", "muted", "border", "focus"];
function PortfolioLeadership() {
  const css = cssDownload();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", { "data-brand-board": true, "data-reference": "BRAND-PORT-1", style: palette(brand.colors), children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-shell", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "bb-top", id: "port1-top", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-meta", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Identity study \xB7 Personal portfolio" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bb-proposed", children: "Proposed direction 01" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-intro-grid", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-kicker", children: "BRAND-PORT-1 / Public leadership" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: brand.voice.headline }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-lede", children: "A personal identity for the experienced public-service leader who also builds useful software: approachable, grounded, quietly confident." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Leadership and practical outcomes lead. Engineering remains tangible in the same story\u2014not a footnote and not a claim without evidence." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", { className: "bb-jump", "aria-label": "Board sections", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: "#port1-palette", children: "Color" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: "#port1-type", children: "Type" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: "#port1-applications", children: "Applications" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: "#port1-voice", children: "Voice & standards" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { className: "bb-portrait", src: "/__mockup/images/graham-oneill.jpg", alt: "Portrait of Graham O\u2019Neill" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", { className: "bb-fontlabel", children: "Human introduction \xB7 supplied portrait" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "bb-section", id: "port1-rationale", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-kicker", children: "The central idea" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Public work, made legible." }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-split", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Why this direction" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Readers meet a leader who understands both program operations and the tools people encounter. Warm editorial typography signals reflection; an earthy green foundation keeps the tone grounded in public service." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Distinct from the firm" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "This is Graham\u2019s first-person account of contribution, judgment and evidence. A hiring executive or collaborator should be able to follow the work to its sources, then choose a r\xE9sum\xE9, writing or conversation path." })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "bb-section", id: "port1-palette", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-kicker", children: "Role-based color" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Warm paper, field-green, measured clay." }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Use paper as the reading surface, evergreen as the anchor, and clay for purposeful emphasis. Ochre is annotation\u2014not body text. Selectable values are embedded directly in each swatch." }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bb-swatchgrid", children: swatches.map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-swatch", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { style: { background: brand.colors[key] } }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
          key.replace(/[A-Z]/g, " $&"),
          " \xB7 ",
          brand.colors[key]
        ] })
      ] }, key)) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-fontlabel", children: "Neutral scale \xB7 surfaces to deep ink" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bb-scale", children: Object.entries(brand.neutralScale).map(([step, color]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { background: color, color: Number(step) < 500 ? "#26342f" : "#fff" }, children: step }, step)) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-pair", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-sample", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-kicker", children: "Light identity" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: brand.name }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Clear evidence belongs beside the work it explains." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: "#port1-applications", children: "Explore project notes" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-sample dark", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-kicker", style: { color: "#f2c66d" }, children: "Dark identity \xB7 companion treatment" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Same voice, darker field." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Reserve for a contained feature or footer; never hide essential context in decorative contrast." })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Selected contrast checks" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Calculated ratios for these specified foreground/background pairs only. This is not a general WCAG conformance claim." }),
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
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "bb-section", id: "port1-type", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-kicker", children: "Typography specimens" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Editorial voice, practical reading." }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-specimen", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bb-fontlabel", children: "Display \xB7 Source Serif 4 \xB7 42 / 48" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bb-serif", style: { fontSize: "clamp(2rem,5vw,3.1rem)" }, children: "Decisions start with people." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-specimen", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bb-fontlabel", children: "Body \xB7 Source Sans 3 \xB7 18 / 28" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-lede", children: "I connect policy, operations, and technology so public services are easier to use and easier to run." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-specimen", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bb-fontlabel", children: "Caption / metadata \xB7 Source Sans 3 \xB7 14 / 20" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-fontlabel", children: "PROJECT NOTE \xB7 ROLE, PERIOD, SOURCE, AND LIMITS STAY TOGETHER" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-specimen", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bb-fontlabel", children: "Technical label \xB7 system monospace" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "source \u2192 contribution \u2192 evidence \u2192 next step" })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "bb-section", id: "port1-applications", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-kicker", children: "Illustrative application \xB7 not a live page" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Project sheet / proposal insert" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-doc", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-dochead", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bb-doclabel", children: "Selected work \xB7 illustrative layout" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "From program intent to usable tools" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bb-doclabel", children: "01 / Field note" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-docgrid", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "What I brought" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "I connect public-program leadership with hands-on software work. A project account should say what I owned, what partners contributed, and where the source record can be checked." }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "How to read the evidence" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Each case begins with the service context, then my role and the work product. Evidence and attribution sit next to any reported outcome; no unsupported result figures are added here." })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-doclabel", children: "Reading sequence" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", { className: "bb-rulelist", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Contribution" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Inspect the evidence" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Read the limits" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Choose a next step" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { className: "bb-button", href: "#port1-voice", children: "Read the project notes" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-split", style: { marginTop: 24 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-ui", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-kicker", children: "Component specimen \xB7 source cue" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Evidence near the claim" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Role, source, and context appear together so a reader can assess what the evidence supports." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: "#port1-rationale", children: "View contribution and context" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-ui", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-kicker", children: "Component specimen \xB7 empty state" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "No matching work" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "No projects match this view yet. Clear the filters to see the full record." }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { className: "bb-button alt", href: "#port1-top", children: "Return to board overview" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "bb-section", id: "port1-voice", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-kicker", children: "Writing examples \xB7 proposed use" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Direct, personal, accountable." }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bb-copygrid", children: Object.entries({ Headline: brand.voice.headline, Welcome: brand.voice.welcome, Error: brand.voice.error, "Empty state": brand.voice.empty, "Call to action": brand.voice.cta }).map(([label, text]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-copy", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
          label,
          " \xB7 first person"
        ] }),
        text
      ] }, label)) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", { children: "Reading order and future software presentation" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Help a personal-portfolio reader understand Graham\u2019s contribution, inspect evidence and find a proportionate next step. Any future software explanation must identify actual public/applicant/taxpayer entry, inputs, outcome, help and correction, and role handoffs\u2014or clearly identify internal-only scope. No software is being demonstrated by this identity board." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", { children: "Practical visual and accessibility rules" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { className: "bb-rulelist", children: [
          brand.guidance.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: line }, line)),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Use visible keyboard focus, semantic reading order, descriptive links, at least 16px body text, and a single-column composition on narrow screens." })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "bb-section", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "bb-kicker", children: "Use the source tokens" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Portable palette files" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Downloads are generated from this board\u2019s shared proposed token source; this static page does not need an API." }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "bb-jump", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { className: "bb-download", download: "brand-port-1-tokens.json", href: `data:application/json;charset=utf-8,${encodeURIComponent(tokens_default)}`, children: "Download JSON tokens" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { className: "bb-download", download: "brand-port-1-palette.css", href: `data:text/css;charset=utf-8,${encodeURIComponent(css)}`, children: "Download CSS palette" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: "#port1-top", children: "Back to beginning \u2191" })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "bb-foot", children: "Proposed identity study \xB7 BRAND-PORT-1 \xB7 Source limits: approved website voice, supplied local styling and assets. Not a production website or software demo." })
  ] }) });
}
export {
  PortfolioLeadership as default
};
//# sourceMappingURL=/__mockup/assets/PortfolioLeadership-CTNOXRS3.js.map

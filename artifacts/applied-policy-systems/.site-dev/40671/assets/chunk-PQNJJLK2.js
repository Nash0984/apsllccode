import {
  Helmet,
  __toESM,
  require_jsx_runtime
} from "/assets/chunk-ORYBY4LN.js";

// src/components/Seo.tsx
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var SITE = "Applied Policy Systems";
var SOCIAL_IMAGE = "https://appliedpolicysystems.com/og-image.png";
function Seo({ title, description, path }) {
  const fullTitle = title ? `${title} | ${SITE}` : `${SITE} | Tax filing and public-benefit systems`;
  const url = `https://appliedpolicysystems.com${path}`;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: fullTitle }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", { name: "description", content: description }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", { rel: "canonical", href: url }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", { property: "og:title", content: fullTitle }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", { property: "og:description", content: description }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", { property: "og:url", content: url }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", { property: "og:type", content: "website" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", { property: "og:image", content: SOCIAL_IMAGE }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", { property: "og:image:width", content: "1200" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", { property: "og:image:height", content: "630" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "meta",
      {
        property: "og:image:alt",
        content: "Applied Policy Systems in navy, teal and gold, with its connected-cube mark."
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", { name: "twitter:card", content: "summary_large_image" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", { name: "twitter:title", content: fullTitle }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", { name: "twitter:description", content: description }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", { name: "twitter:image", content: SOCIAL_IMAGE })
  ] });
}

export {
  Seo
};
//# sourceMappingURL=/assets/chunk-PQNJJLK2.js.map

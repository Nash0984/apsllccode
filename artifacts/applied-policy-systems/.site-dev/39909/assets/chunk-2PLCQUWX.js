import {
  Link,
  NavLink,
  Outlet,
  useLocation
} from "/assets/chunk-SGK4BMVA.js";
import {
  __toESM,
  as,
  da,
  ls,
  require_focus_trap_react,
  require_jsx_runtime,
  require_react,
  ss,
  us
} from "/assets/chunk-ORYBY4LN.js";

// src/components/Layout.tsx
var import_react = __toESM(require_react(), 1);
var import_focus_trap_react = __toESM(require_focus_trap_react(), 1);

// src/components/BrandMark.tsx
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
function BrandMark() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "img",
    {
      className: "site-brand__mark",
      src: `${"/"}favicon.svg`,
      width: 44,
      height: 44,
      alt: "",
      "aria-hidden": "true"
    }
  );
}

// src/components/Layout.tsx
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
var NAV_ITEMS = [
  { to: "/services", label: "Services" },
  { to: "/demos", label: "Demos" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" }
];
var CONTACT_EMAIL = "graham@appliedpolicysystems.com";
var FOOTER_ITEMS = [...NAV_ITEMS, { to: "/privacy", label: "Privacy" }, { to: "/terms", label: "Terms" }];
function SiteFooter() {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("footer", { className: "usa-footer usa-footer--slim", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "usa-footer__primary-section", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(da, { children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "grid-row grid-gap", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "mobile-lg:grid-col-8", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("nav", { className: "usa-footer__nav", "aria-label": "Footer navigation", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("ul", { className: "grid-row grid-gap", children: FOOTER_ITEMS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("li", { className: "mobile-lg:grid-col-auto usa-footer__primary-content", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Link, { className: "usa-footer__primary-link", to: item.to, children: item.label }) }, item.to)) }) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "mobile-lg:grid-col-4", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("address", { className: "usa-footer__address", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "usa-footer__contact-info", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: `mailto:${CONTACT_EMAIL}`, children: CONTACT_EMAIL }) }) }) })
    ] }) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "usa-footer__secondary-section", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(da, { children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { className: "margin-0", children: [
      "\xA9 ",
      (/* @__PURE__ */ new Date()).getFullYear(),
      " Applied Policy Systems LLC \xB7 Philadelphia, Pennsylvania"
    ] }) }) })
  ] });
}
function PageLoading() {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(da, { className: "padding-y-6", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "font-body-md", role: "status", children: "Loading the page\u2026" }) });
}
function Layout() {
  const [expanded, setExpanded] = (0, import_react.useState)(false);
  const location = useLocation();
  const mainRef = (0, import_react.useRef)(null);
  const previousPath = (0, import_react.useRef)(location.pathname);
  const pendingRouteFocus = (0, import_react.useRef)(false);
  (0, import_react.useEffect)(() => {
    if (previousPath.current === location.pathname) return;
    previousPath.current = location.pathname;
    pendingRouteFocus.current = true;
    setExpanded(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);
  (0, import_react.useEffect)(() => {
    if (expanded || !pendingRouteFocus.current) return;
    pendingRouteFocus.current = false;
    mainRef.current?.focus({ preventScroll: true });
  }, [expanded, location.pathname]);
  (0, import_react.useEffect)(() => {
    if (!expanded) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const desktop = window.matchMedia("(min-width: 64em)");
    const closeOnDesktop = () => {
      if (desktop.matches) setExpanded(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      document.body.style.overflow = previousOverflow;
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [expanded]);
  const navItems = NAV_ITEMS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
    NavLink,
    {
      to: item.to,
      className: ({ isActive }) => `usa-nav__link${isActive ? " usa-current" : ""}`,
      children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: item.label })
    },
    item.to
  ));
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { className: "usa-skipnav", href: "#main-content", children: "Skip to main content" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      "div",
      {
        className: `usa-overlay${expanded ? " is-visible" : ""}`,
        "aria-hidden": "true",
        onClick: () => setExpanded(false)
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(as, { basic: true, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "usa-nav-container", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "usa-navbar", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(us, { children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(Link, { to: "/", title: "Applied Policy Systems home", className: "site-brand", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(BrandMark, {}),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "site-brand__wordmark", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: "Applied Policy" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: "Systems LLC" })
          ] })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          ss,
          {
            onClick: () => {
              setExpanded((open) => !open);
            },
            label: "Menu",
            "aria-expanded": expanded,
            "aria-controls": "primary-navigation"
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        import_focus_trap_react.default,
        {
          active: expanded,
          focusTrapOptions: {
            initialFocus: "#primary-navigation .usa-nav__close",
            escapeDeactivates: false,
            allowOutsideClick: true,
            preventScroll: true,
            // Route navigation already focuses main; do not undo that with delayed restoration.
            setReturnFocus: () => {
              if (mainRef.current?.contains(document.activeElement)) return false;
              const selector = window.matchMedia("(min-width: 64em)").matches ? "#primary-navigation a" : '[aria-controls="primary-navigation"]';
              return document.querySelector(selector) ?? false;
            }
          },
          children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "div",
            {
              className: "site-navigation",
              onKeyDown: (event) => {
                if (event.key === "Escape") {
                  event.preventDefault();
                  setExpanded(false);
                }
              },
              children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                ls,
                {
                  id: "primary-navigation",
                  "aria-label": "Primary navigation",
                  items: navItems,
                  mobileExpanded: expanded,
                  onToggleMobileNav: () => {
                    setExpanded(false);
                  }
                }
              )
            }
          )
        }
      )
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("main", { id: "main-content", ref: mainRef, tabIndex: -1, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_react.Suspense, { fallback: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(PageLoading, {}), children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Outlet, {}) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(SiteFooter, {})
  ] });
}

export {
  CONTACT_EMAIL,
  Layout
};
//# sourceMappingURL=/assets/chunk-2PLCQUWX.js.map

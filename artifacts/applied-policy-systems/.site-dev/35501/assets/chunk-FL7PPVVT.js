import {
  W,
  __toESM,
  require_jsx_runtime
} from "/assets/chunk-ORYBY4LN.js";

// src/components/ServiceIcon.tsx
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var ICONS = {
  expert: W.VerifiedUser,
  requirements: W.FilterList,
  code: W.Code
};
function ServiceIcon({ name }) {
  const Glyph = ICONS[name];
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "service-icon", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Glyph, { size: 4, "aria-hidden": true, focusable: false }) });
}

// src/content/services.ts
var SERVICES = [
  {
    id: "program-operations",
    icon: "expert",
    title: "Connect policy to program operations",
    summary: "Map how a change to SNAP, Medicaid, LIHEAP, free tax filing or tax credits affects the work agencies and service partners do.",
    details: [
      "Map how rules affect intake, verification, referrals, casework and tax-filing workflows.",
      "Find gaps between policy, software, agencies, vendors and community service partners."
    ],
    deliverables: [
      "A workflow map with handoffs and decision points",
      "Findings tied to a rule, screen, form or case action",
      "Prioritized options for program and technology teams"
    ],
    forWhom: "Agency teams, public-service vendors and organizations that connect people with benefits or tax help."
  },
  {
    id: "requirements",
    icon: "requirements",
    title: "Turn policy into build-ready requirements",
    summary: "Turn a law, policy guide or tax rule into source-linked requirements that program staff can review and engineers can test.",
    details: [
      "Link each requirement to its source, jurisdiction and effective date.",
      "Test ordinary cases, edge cases and changes to benefit or tax rules."
    ],
    deliverables: [
      "Source-linked, build-ready requirements",
      "Expected-result tests and rule-to-test mapping",
      "Change-impact notes for an identified policy update"
    ],
    forWhom: "Agencies planning a system change and the vendors implementing it."
  },
  {
    id: "prototypes",
    icon: "code",
    title: "Prototype traceable rules and tools",
    summary: "Build small prototypes around selected rules so teams can inspect and test the logic before planning production software.",
    details: [
      "Use made-up scenarios to demonstrate how selected rules behave.",
      "Link rules to dated sources, test expected outcomes and flag human judgments."
    ],
    deliverables: [
      "A working prototype using fabricated data",
      "Readable rules with source references and tests",
      "A clear account of limits and decisions that need a person"
    ],
    forWhom: "Agencies, funders and vendors evaluating a new workflow or system change."
  }
];

export {
  ServiceIcon,
  SERVICES
};
//# sourceMappingURL=/assets/chunk-FL7PPVVT.js.map

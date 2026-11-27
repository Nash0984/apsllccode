import test from "node:test";
import assert from "node:assert";
import { readFileSync } from "node:fs";
import { PROOF } from "../src/content/proof.ts";
import { SERVICES } from "../src/content/services.ts";
import { APS_METADATA } from "../src/content/page-metadata.ts";
import { t } from "../src/content/strings.ts";

test("APS copy uses a company voice and keeps its service themes distinct", () => {
  const home = readFileSync(new URL("../src/pages/Home.tsx", import.meta.url), "utf8");
  const about = readFileSync(new URL("../src/pages/About.tsx", import.meta.url), "utf8");
  const servicesPage = readFileSync(new URL("../src/pages/Services.tsx", import.meta.url), "utf8");
  const contact = readFileSync(new URL("../src/pages/Contact.tsx", import.meta.url), "utf8");
  const demos = readFileSync(new URL("../src/pages/Demos.tsx", import.meta.url), "utf8");
  const contactRequest = readFileSync(new URL("../src/components/contactRequest.ts", import.meta.url), "utf8");
  const sandbox = readFileSync(new URL("../src/components/Sandbox.tsx", import.meta.url), "utf8");
  const policyManual = readFileSync(new URL("../src/components/PolicyManual.tsx", import.meta.url), "utf8");
  const extractionEngine = readFileSync(new URL("../src/components/ExtractionEngine.tsx", import.meta.url), "utf8");
  const guide = readFileSync(new URL("../../../docs/website-voice.md", import.meta.url), "utf8");
  assert.match(home, /We help agencies put new benefit and tax rules into practice\./);
  assert.match(home, /not APS engagements/);
  // Founder biography stays off the top of Home: the hero and service cards come before the results band.
  const resultsBand = home.indexOf('aria-labelledby="proof-title"');
  assert.ok(resultsBand > 0, "Home has a results band");
  const homeTop = home.slice(0, resultsBand);
  assert.doesNotMatch(homeTop, /Graham|founder|identity\.founder-name|career\.experience-years/i);
  assert.doesNotMatch(`${home}\n${servicesPage}`, /Graham|identity\.founder-name/);
  assert.doesNotMatch(servicesPage, /career\.experience-years/);
  assert.match(home, /to="\/about">\s*Read about our founder/);
  assert.doesNotMatch(`${home}\n${servicesPage}`, /Three ways we help/i);
  assert.match(about, /started in Philadelphia in \{claimText\("career\.aps-founded"\)\}/);
  assert.match(about, /most recently directed the Office of Benefits Access at the Maryland Department of Human Services/);
  // Nov 27, 2026: each fact has one home. The people-decide rule lives on the software service card.
  assert.doesNotMatch(about, /principles-title/);
  assert.match(about, /width-full height-auto radius-lg shadow-2/);
  assert.deepStrictEqual(
    SERVICES.map(({ title }) => title),
    [
      "Fit the rule to how the office works",
      "Write requirements a vendor can build and you can check",
      "Build working software tied to the rule",
    ],
  );
  assert.match(SERVICES[1].deliverables.join(" "), /jurisdiction and effective date/);
  assert.match(home, /compare expected and observed results/);
  assert.match(servicesPage, /sample cases we cover/);
  assert.doesNotMatch(servicesPage, /grounded-title/);
  assert.match(demos, /These are prototypes\. Use fictional data only/);
  assert.match(demos, /Documents, questions, rule text/);
  assert.match(demos, /Your sample case ID stays in this browser/);
  assert.match(demos, /Session\s+events stay here unless you choose the AI conflict-draft action/);
  assert.match(demos, /sends event contents, but not the case\s+ID, to Gemini/);
  assert.doesNotMatch(demos, /anything you enter or upload is sent to Google/);
  assert.match(demos, /not tax or eligibility decisions/);
  assert.match(demos, /Gemini suggests a match from a small set/);
  assert.match(demos, /does not verify the document or send values to an eligibility calculation/);
  assert.match(demos, /Download your session log/i);
  assert.doesNotMatch(demos, /session log is ready to review/);
  assert.match(sandbox, /Model-extracted value/);
  assert.match(sandbox, /AI review note/);
  assert.match(sandbox, /does not assess legal sufficiency, compliance or eligibility/);
  assert.doesNotMatch(sandbox, /statutorySufficiency|complianceNote|Model's evidence estimate/);
  assert.doesNotMatch(sandbox, /Rule to check against|Checking the document against/);
  assert.match(policyManual, /the explanation and source shown below are preset content/);
  assert.doesNotMatch(policyManual, /Answers come from an AI model/);
  assert.match(extractionEngine, /This selection labels the session log and output only/);
  assert.match(extractionEngine, /not sent to the model/);
  assert.match(guide, /Portfolio and APS copy should use varied, page-specific wording/);
  assert.match(guide, /working software built on the rules agencies use/);
  assert.match(guide, /do not claim that an agency runs it today/);
  assert.match(guide, /The portfolio speaks in Graham's first person\. APS uses a company voice\./);
  assert.match(guide, /developers\.google\.com\/search\/docs\/fundamentals\/using-gen-ai-content/);
  assert.match(guide, /guidelines\.raterhub\.com\/searchqualityevaluatorguidelines\.pdf/);
  assert.match(guide, /not a direct ranking checklist/);
  assert.match(guide, /review the entire affected page as one experience/);
  assert.match(guide, /w3\.org\/TR\/WCAG22/);
  assert.match(guide, /designsystem\.digital\.gov\/design-principles/);
  assert.match(contact, /'Fit a rule to how the office works'/);
  assert.match(contact, /'Requirements a vendor can build'/);
  assert.match(contact, /'Working software tied to a rule'/);
  assert.doesNotMatch(contact, /Traceable rules|Build-ready requirements/);
  assert.match(contact, /required/);
  assert.match(contact, /Delivery not confirmed/);
  assert.doesNotMatch(contact, /Eligibility and quality control expertise/);
  assert.match(t("simulators.policyManual.header.subtitle"), /suggests a rule from a limited set/);
  assert.match(t("simulators.policyManual.chat.unknownResponse"), /No likely rule matched/);
});

test("APS SEO descriptions use company voice where natural and stay page-specific", () => {
  const { pages, notFound } = APS_METADATA;
  assert.match(pages["/"].description, /^We help\b/);
  assert.doesNotMatch(pages["/"].description, /Benefits eligibility and policy expertise/);
  assert.match(pages["/services"].description, /^We map\b/);
  assert.match(pages["/about"].description, /^We draw on experience\b/);
  assert.match(pages["/contact"].description, /\bTell us\b/);
  assert.match(pages["/privacy"].description, /^What information this website collects/);
  assert.match(pages["/terms"].description, /^Terms for using the Applied Policy Systems website/);
  assert.match(pages["/demos"].description, /our fictional SNAP.*separate AI drafts/);
  assert.equal(notFound.title, "Page not found | Applied Policy Systems");
  assert.match(notFound.description, /could not be found/);
  const descriptions = [...Object.values(pages), notFound].map(({ description }) => description);
  assert.equal(
    new Set(descriptions).size,
    descriptions.length,
    "SEO descriptions should reflect their own pages rather than reuse one template",
  );
});

test("APS contact feedback uses company voice without forcing it into form errors", () => {
  const contact = readFileSync(new URL("../src/pages/Contact.tsx", import.meta.url), "utf8");
  const contactRequest = readFileSync(new URL("../src/components/contactRequest.ts", import.meta.url), "utf8");
  const validation = contact.slice(contact.indexOf("function validate"), contact.indexOf("async function sendContact"));

  assert.match(contact, /Thank you\. We’ll reply by email\./);
  assert.match(contact, /We use what you send only to reply to you\./);
  assert.match(contact, /Message not sent/);
  assert.match(contact, /Delivery not confirmed/);
  assert.match(contactRequest, /Your message could not be sent\./);
  assert.match(validation, /Enter your name\./);
  assert.match(validation, /Enter your work email\./);
  assert.match(validation, /Choose a topic\./);
  assert.doesNotMatch(validation, /\b(?:we|our|us)\b/i, "short validation instructions may stay neutral");
});

test("APS results are linked to public sources and the software claims stay bounded", () => {
  assert.ok(PROOF.every((point) => point.source.startsWith("https://")));
  const software = SERVICES.find(({ id }) => id === "prototypes");
  assert.ok(software);
  assert.match(software.summary, /Each result shows the rule and citation behind it/);
  assert.match(software.summary, /People make every decision/);
  assert.match(software.details.join(" "), /no one loses benefits on an AI result alone/);
  assert.match(software.deliverables.join(" "), /written list of its limits/);
  // The owner's wording for the software: working software built on agency rules, never a
  // prototype, demo or toy, and never a claim that an agency runs it today.
  const nonToolCopy = [
    // The section ids stay as they are: they are page anchors, not visible copy.
    JSON.stringify(SERVICES.map(({ id: _anchor, ...copy }) => copy)),
    JSON.stringify(PROOF),
    JSON.stringify(Object.values(APS_METADATA.pages).filter((page) => !page.title.startsWith("Demos"))),
    ...["Home", "Services", "About"].map((name) =>
      readFileSync(new URL(`../src/pages/${name}.tsx`, import.meta.url), "utf8")),
  ].join("\n");
  assert.doesNotMatch(nonToolCopy, /\b(?:prototypes?|toys?|synthetic|tenants?)\b/i);
  assert.doesNotMatch(nonToolCopy, /[\u2013\u2014]/, "new copy uses no en or em dashes");
  assert.doesNotMatch(nonToolCopy, /\bstates?\b/, "say jurisdiction, agency or Maryland, not state");
});

test("system demo copy distinguishes human decisions, drafts and separate source checks", () => {
  const guide = readFileSync(new URL("../src/components/demos/NeurosymbolicGuide.tsx", import.meta.url), "utf8");
  const demos = readFileSync(new URL("../src/pages/Demos.tsx", import.meta.url), "utf8");
  const income = readFileSync(new URL("../src/components/demos/IncomeVerificationDemo.tsx", import.meta.url), "utf8");
  assert.match(guide, /We require a person to review every eligibility determination/);
  assert.match(guide, /same versioned deterministic engine and governing rule set as the whole system/);
  assert.match(guide, /not a separate prompt-based copy/);
  assert.match(guide, /must not make the determination/);
  assert.match(guide, /AI experiments below do not meet that full-system requirement/);
  assert.match(guide, /This page does not run that integrated application/);
  assert.match(guide, /not safeguards all implemented by this demo/);
  assert.match(demos, /not connected to the integrated eligibility engine/);
  assert.match(demos, /Fixed FY2026 SNAP rules; Maryland and Pennsylvania only/);
  assert.match(income, /doesn’t run the separately tested/);
  assert.match(income, /FY2026\/FY2027 reference calculator/);
  assert.match(guide, /does not execute a solver\s+in that step/);
  assert.match(guide, /It is not the Policy questions experiment or a live service/);
  assert.doesNotMatch(guide, /\bI (?:build|require|help|make|use)\b/);
});

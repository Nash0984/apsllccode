import test from "node:test";
import assert from "node:assert";
import { readFileSync } from "node:fs";
import { PROOF } from "../src/content/proof.ts";
import { SERVICES } from "../src/content/services.ts";
import { t } from "../src/content/strings.ts";

test("APS copy uses a company voice and keeps its service themes distinct", () => {
  const home = readFileSync(new URL("../src/pages/Home.tsx", import.meta.url), "utf8");
  const about = readFileSync(new URL("../src/pages/About.tsx", import.meta.url), "utf8");
  const servicesPage = readFileSync(new URL("../src/pages/Services.tsx", import.meta.url), "utf8");
  const privacy = readFileSync(new URL("../src/pages/Privacy.tsx", import.meta.url), "utf8");
  const terms = readFileSync(new URL("../src/pages/Terms.tsx", import.meta.url), "utf8");
  const notFound = readFileSync(new URL("../src/pages/NotFound.tsx", import.meta.url), "utf8");
  const seo = readFileSync(new URL("../src/components/Seo.tsx", import.meta.url), "utf8");
  const contact = readFileSync(new URL("../src/pages/Contact.tsx", import.meta.url), "utf8");
  const demos = readFileSync(new URL("../src/pages/Demos.tsx", import.meta.url), "utf8");
  const contactRequest = readFileSync(new URL("../src/components/contactRequest.ts", import.meta.url), "utf8");
  const sandbox = readFileSync(new URL("../src/components/Sandbox.tsx", import.meta.url), "utf8");
  const policyManual = readFileSync(new URL("../src/components/PolicyManual.tsx", import.meta.url), "utf8");
  const extractionEngine = readFileSync(new URL("../src/components/ExtractionEngine.tsx", import.meta.url), "utf8");
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const guide = readFileSync(new URL("../../../docs/website-voice.md", import.meta.url), "utf8");
  assert.match(home, /We help teams map those changes/);
  assert.match(home, /not APS engagements/);
  assert.doesNotMatch(`${home}\n${servicesPage}`, /Graham|identity\.founder-name|career\.experience-years/);
  assert.doesNotMatch(`${home}\n${servicesPage}`, /Three ways we help/i);
  assert.match(about, /founded in Pennsylvania in \{claimText\("career\.aps-founded"\)\}/);
  assert.match(about, /He directed the Office of Benefits Access at the Maryland Department of Human Services/);
  assert.match(about, /it doesn’t decide whether a\s+person qualifies/);
  assert.match(about, /width-full height-auto radius-lg shadow-2/);
  assert.deepStrictEqual(
    SERVICES.map(({ title }) => title),
    [
      "Connect policy to program operations",
      "Turn policy into build-ready requirements",
      "Prototype traceable rules and tools",
    ],
  );
  assert.match(servicesPage, /jurisdiction and effective date/);
  assert.match(home, /compare expected and observed results/);
  assert.match(servicesPage, /sample scenarios/);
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
  assert.match(guide, /Do not present a prototype as a production system/);
  assert.match(guide, /The portfolio speaks in Graham's first person\. APS uses a company voice\./);
  assert.match(guide, /developers\.google\.com\/search\/docs\/fundamentals\/using-gen-ai-content/);
  assert.match(guide, /guidelines\.raterhub\.com\/searchqualityevaluatorguidelines\.pdf/);
  assert.match(guide, /not a direct ranking checklist/);
  assert.match(guide, /review the entire affected page as one experience/);
  assert.match(guide, /w3\.org\/TR\/WCAG22/);
  assert.match(guide, /designsystem\.digital\.gov\/design-principles/);
  assert.match(contact, /Tax and benefit program operations/);
  assert.match(contact, /Build-ready requirements from policy/);
  assert.match(contact, /Traceable rules and software prototypes/);
  assert.match(contact, /required/);
  assert.match(contact, /Delivery not confirmed/);
  assert.doesNotMatch(contact, /Eligibility and quality control expertise/);
  const homeDescription = home.match(/<Seo\b[\s\S]*?\bdescription="([^"]+)"/)?.[1];
  assert.ok(homeDescription);
  for (const key of ['description', 'og:description', 'twitter:description']) {
    assert.equal(html.match(new RegExp(`(?:property|name)="${key}" content="([^"]+)"`))?.[1], homeDescription);
  }
  assert.doesNotMatch(html, /Benefits eligibility and policy expertise/);
  assert.match(privacy, /description="What information this website collects/);
  assert.match(terms, /description="Terms for using the Applied Policy Systems website/);
  assert.match(notFound, /<title>Page not found \| Applied Policy Systems<\/title>/);
  assert.match(notFound, /name="description"/);
  assert.match(notFound, /property="og:description"/);
  assert.match(notFound, /name="twitter:description"/);
  assert.match(seo, /name="twitter:title" content=\{fullTitle\}/);
  assert.match(seo, /name="twitter:description" content=\{description\}/);
  assert.match(t("simulators.policyManual.header.subtitle"), /suggests a rule from a limited set/);
  assert.match(t("simulators.policyManual.chat.unknownResponse"), /No likely rule matched/);
});

test("APS SEO descriptions use company voice where natural and stay page-specific", () => {
  const pageSources = {
    home: readFileSync(new URL("../src/pages/Home.tsx", import.meta.url), "utf8"),
    services: readFileSync(new URL("../src/pages/Services.tsx", import.meta.url), "utf8"),
    about: readFileSync(new URL("../src/pages/About.tsx", import.meta.url), "utf8"),
    contact: readFileSync(new URL("../src/pages/Contact.tsx", import.meta.url), "utf8"),
    demos: readFileSync(new URL("../src/pages/Demos.tsx", import.meta.url), "utf8"),
    privacy: readFileSync(new URL("../src/pages/Privacy.tsx", import.meta.url), "utf8"),
    terms: readFileSync(new URL("../src/pages/Terms.tsx", import.meta.url), "utf8"),
  };
  const descriptions = Object.fromEntries(
    Object.entries(pageSources).map(([page, source]) => {
      const match = source.match(/<Seo\b[\s\S]*?\bdescription="([^"]+)"/);
      assert.ok(match, `${page} should provide an SEO description`);
      return [page, match[1]];
    }),
  );
  const seo = readFileSync(new URL("../src/components/Seo.tsx", import.meta.url), "utf8");

  assert.match(descriptions.home, /^We help\b/);
  assert.match(descriptions.services, /^We map\b/);
  assert.match(descriptions.about, /^We draw on experience\b/);
  assert.match(descriptions.contact, /\bTell us\b/);
  assert.match(descriptions.privacy, /^What information\b/);
  assert.match(descriptions.terms, /^Terms for using\b/);
  assert.match(descriptions.demos, /our fictional SNAP.*separate AI drafts/);
  assert.equal(
    new Set(Object.values(descriptions)).size,
    Object.keys(descriptions).length,
    "SEO descriptions should reflect their own pages rather than reuse one template",
  );
  assert.match(seo, /<meta name="description" content=\{description\}/);
  assert.match(seo, /<meta property="og:description" content=\{description\}/);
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

test("APS results are linked to public sources and prototypes stay bounded", () => {
  assert.ok(PROOF.every((point) => point.source.startsWith("https://")));
  const prototypes = SERVICES.find(({ id }) => id === "prototypes");
  assert.ok(prototypes);
  assert.match(prototypes.summary, /small prototypes/);
  assert.match(prototypes.summary, /inspect and test the logic/);
  assert.ok(prototypes.deliverables.some((deliverable) => /fabricated data/.test(deliverable)));
  assert.match(prototypes.deliverables.join(" "), /limits and decisions that need a person/);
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

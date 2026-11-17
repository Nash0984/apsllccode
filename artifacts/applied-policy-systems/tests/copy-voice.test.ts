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
  const sandbox = readFileSync(new URL("../src/components/Sandbox.tsx", import.meta.url), "utf8");
  const policyManual = readFileSync(new URL("../src/components/PolicyManual.tsx", import.meta.url), "utf8");
  const extractionEngine = readFileSync(new URL("../src/components/ExtractionEngine.tsx", import.meta.url), "utf8");
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const guide = readFileSync(new URL("../../../docs/website-voice.md", import.meta.url), "utf8");
  assert.match(home, /We help agencies and vendors trace program rules through the workflows and software that apply them/);
  assert.match(home, /small prototypes make the logic available for\s+review, not production use/);
  assert.match(home, /Make tax and benefit rules easier to inspect/);
  assert.match(servicesPage, /Connect program rules to operations and software/);
  assert.doesNotMatch(`${home}\n${servicesPage}`, /Three ways we help/);
  assert.match(home, /Building or improving a public-service system/);
  assert.match(home, /From policy to tools people can use/);
  assert.match(about, /founded in Pennsylvania in \{claimText\("career\.aps-founded"\)\}/);
  assert.match(about, /Prototypes help teams inspect the\s+logic; they do not make program decisions/);
  assert.match(about, /width-full height-auto radius-lg shadow-2/);
  assert.deepStrictEqual(
    SERVICES.map(({ title }) => title),
    [
      "Connect policy to program operations",
      "Turn policy into build-ready requirements",
      "Prototype traceable rules and tools",
    ],
  );
  assert.match(servicesPage, /Clear sources\. Tested rules\. Human judgment\./);
  assert.match(servicesPage, /jurisdiction and effective date/);
  assert.match(home, /sample cases to compare expected and observed results/);
  assert.match(servicesPage, /sample scenarios/);
  assert.match(demos, /These are prototypes\. Use fictional data only/);
  assert.match(demos, /document, question or rule text/);
  assert.match(demos, /sample case ID\s+and session log are not included in those document, question or rule-text requests/);
  assert.doesNotMatch(demos, /anything you enter or upload is sent to Google/);
  assert.match(demos, /not tax or eligibility decisions/);
  assert.match(demos, /Google’s Gemini API to make that suggestion/);
  assert.match(demos, /it does not verify compliance/);
  assert.match(demos, /Download your session log/i);
  assert.doesNotMatch(demos, /session log is ready to review/);
  assert.match(sandbox, /Model's evidence estimate/);
  assert.match(sandbox, /AI note:/);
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
  assert.doesNotMatch(contact, /Eligibility and quality control expertise/);
  assert.match(html, /description" content="We help agencies and vendors trace tax and benefit rules into workflows, source-linked requirements, sample-case tests and small prototypes\./);
  assert.match(html, /og:description" content="We help agencies and vendors trace tax and benefit rules into workflows, source-linked requirements, sample-case tests and small prototypes\./);
  assert.match(html, /twitter:description" content="We help agencies and vendors trace tax and benefit rules into workflows, source-linked requirements, sample-case tests and small prototypes\./);
  assert.doesNotMatch(html, /Benefits eligibility and policy expertise/);
  assert.match(servicesPage, /description="We map program workflows/);
  assert.match(about, /description="We connect tax and benefit program rules/);
  assert.match(demos, /description="We show dated, synthetic simulations/);
  assert.match(contact, /description="Contact us to discuss program workflows/);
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
  assert.match(descriptions.about, /^We connect tax and benefit program rules\b/);
  assert.match(descriptions.contact, /^Contact us to discuss program workflows\b/);
  assert.match(descriptions.privacy, /^What information\b/);
  assert.match(descriptions.terms, /^Terms for using\b/);
  assert.match(descriptions.demos, /^We show dated, synthetic simulations\b/);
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
  const delivery = readFileSync(new URL("../src/services/contactSubmission.ts", import.meta.url), "utf8");
  const validation = contact.slice(contact.indexOf("function validate"), contact.indexOf("/** Posts once;"));

  assert.match(contact, /Thank you\. We’ll reply by email\./);
  assert.match(contact, /We use what you send only to reply to you\./);
  assert.match(contact, /Message not sent/);
  assert.match(contact, /Delivery not confirmed/);
  assert.match(contact, /Please don’t submit it again/);
  assert.doesNotMatch(contact, /I can’t tell whether your message arrived/);
  const about = readFileSync(new URL("../src/pages/About.tsx", import.meta.url), "utf8");
  assert.doesNotMatch(about, /He directed the \{claimText\("career\.maryland-title"/);
  assert.match(delivery, /Your message could not be sent\./);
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

test("AI disclosure and instructions do not promise legal or deterministic assurance", () => {
  const demos = readFileSync(new URL("../src/pages/Demos.tsx", import.meta.url), "utf8");
  const instructions = readFileSync(new URL("../server/gemini.ts", import.meta.url), "utf8");
  assert.match(demos, /If you choose Session log review, its recorded/);
  assert.match(demos, /event contents are sent to Gemini/);
  assert.doesNotMatch(instructions, /MUST provide a deterministic audit trail/);
  assert.match(instructions, /do not invent statutory citations/);
  assert.match(instructions, /not a legal sufficiency finding/);
  assert.match(instructions, /A score of 1\.0 does not establish/);
  const sandbox = readFileSync(new URL("../src/components/Sandbox.tsx", import.meta.url), "utf8");
  assert.doesNotMatch(sandbox, /isPrimary|Unverified prompt background|targeted prompts/);
  assert.match(sandbox, /not legal sufficiency or document acceptance/);
});

test("system demo copy keeps human decisions and canonical engine requirements explicit", () => {
  const guide = readFileSync(new URL("../src/components/demos/NeurosymbolicGuide.tsx", import.meta.url), "utf8");
  const demos = readFileSync(new URL("../src/pages/Demos.tsx", import.meta.url), "utf8");
  assert.match(guide, /We require a person to review every eligibility determination/);
  assert.match(guide, /same versioned deterministic engine and governing rule set as the whole system/);
  assert.match(guide, /not a separate prompt-based copy/);
  assert.match(guide, /must not make the determination/);
  assert.match(guide, /AI experiments below do not meet that full-system requirement/);
  assert.match(guide, /This page does not run that integrated application/);
  assert.match(guide, /not safeguards all implemented by this demo/);
  assert.match(demos, /not connected to the integrated eligibility engine/);
  assert.doesNotMatch(guide, /\bI (?:build|require|help|make|use)\b/);
});

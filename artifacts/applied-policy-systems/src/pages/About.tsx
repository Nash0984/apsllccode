import { Link } from "react-router";
import { GridContainer } from "@trussworks/react-uswds";
import { claimText } from "@workspace/website-claims";
import { BackToTop } from "../components/back-to-top";

/** The firm's public work, in the order a visitor would use it. */
const WORK = [
  {
    to: "/services",
    title: "Services",
    text: "Operational mapping, acceptance test suites and vendor-ready requirements for benefits and free tax programs.",
  },
  {
    to: "/tools",
    title: "Tools",
    text: "Free browser-based and linked tools for tax-and-benefits screening, immigration eligibility, medical exemption forms, plain-language notices and texts, policy lookup, VITA practice, partner reporting, SNAP quality control and the Rules API, plus case-system walkthroughs.",
  },
  {
    to: "/guides",
    title: "Guides",
    text: "Cited guides on benefit and tax rules, AI guardrails, access metrics, verification order, vendor contracts, recipient security, jurisdiction options and operational readiness.",
  },
];

const COMMITMENTS = [
  {
    title: "Vendor-independent advice",
    text: "We don't resell software or lock agencies into a single contractor. Your team owns the requirements, operational maps and test cases.",
  },
  {
    title: "Every claim tied to its source",
    text: "Whether we're writing a guide, a test case or a notice revision, we link directly to the federal or jurisdiction rule behind it.",
  },
  {
    title: "People stay in charge of decisions",
    text: "Software and checklists can flag missing facts or check math, while trained staff make every eligibility and quality control decision.",
  },
];

export default function About() {
  return (
    <>
      <section className="site-page-head" aria-labelledby="about-title">
        <GridContainer>
          <p className="site-eyebrow site-eyebrow--dark">About</p>
          <h1 id="about-title" className="font-heading-2xl margin-top-1">
            Who we are
          </h1>
          <p className="usa-intro measure-5">
            Applied Policy Systems LLC is a Philadelphia firm, started in {claimText("career.aps-founded")}. We help
            agencies get people the benefits and tax credits they qualify for, and pay those benefits accurately.
            Putting new rules into practice, including those in H.R. 1, is one part of that work.
          </p>
        </GridContainer>
      </section>
      <GridContainer className="padding-y-6">
        <section aria-labelledby="work-title">
          <h2 id="work-title" className="font-heading-xl margin-top-0">
            Our work
          </h2>
          <ul className="usa-list usa-list--unstyled">
            {WORK.map((item) => (
              <li key={item.to} className="border-top-1px border-base-lighter padding-y-2">
                <p className="margin-0 text-bold">
                  <Link className="usa-link" to={item.to}>{item.title}</Link>
                </p>
                <p className="margin-top-05 margin-bottom-0 text-base-dark measure-5">{item.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="margin-top-6" aria-labelledby="accountability-title">
          <h2 id="accountability-title" className="font-heading-xl margin-top-0">
            How we stay accountable
          </h2>
          <ul className="usa-list usa-list--unstyled">
            {COMMITMENTS.map((item) => (
              <li key={item.title} className="border-top-1px border-base-lighter padding-y-2">
                <p className="margin-0 text-bold">{item.title}</p>
                <p className="margin-top-05 margin-bottom-0 text-base-dark measure-5">{item.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="margin-top-6" aria-labelledby="founder-title">
          <h2 id="founder-title" className="font-heading-lg margin-top-0">
            Who leads the firm
          </h2>
          <p className="measure-5">
            {claimText("identity.founder-name")} founded the firm and leads its work. He spent{" "}
            {claimText("career.experience-years")} running benefits and free tax programs before starting it.{" "}
            <a className="usa-link" href="https://grahamoneill.com/">
              Read his background on grahamoneill.com
            </a>
            .
          </p>
        </section>

        <p className="margin-top-4">
          <Link className="usa-button" to="/contact">
            Talk about your project
          </Link>
        </p>
      </GridContainer>
      <GridContainer>
        <BackToTop />
      </GridContainer>
    </>
  );
}

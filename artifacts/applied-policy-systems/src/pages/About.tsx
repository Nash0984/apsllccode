import { Link } from "react-router-dom";
import { GridContainer } from "@trussworks/react-uswds";
import { claimText } from "@workspace/website-claims";
import { BackToTop } from "../components/back-to-top";

/** The firm's public work, in the order a visitor would use it. */
const WORK = [
  {
    to: "/services",
    title: "Services",
    text: "Fitting a new rule to how an office works, and writing requirements a vendor can build and your team can check.",
  },
  {
    to: "/tools",
    title: "Tools",
    text: "Free tools anyone can run on a sample case, with each answer linked to its source.",
  },
  {
    to: "/guides",
    title: "Guides",
    text: "Guides for agencies weighing AI in SNAP and Medicaid, with each point tied to its federal rule.",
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

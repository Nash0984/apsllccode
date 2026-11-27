import { Link } from "react-router-dom";
import { GridContainer } from "@trussworks/react-uswds";
import { claimText } from "@workspace/website-claims";

/** Where each service comes from. The full career, with titles and dates, is on grahamoneill.com. */
const ORIGINS = [
  {
    service: "Fit the rule to how the office works",
    origin: `As ${claimText("career.maryland-title", "short")} at the ${claimText("career.maryland-company")} (${claimText("career.maryland-range", "years")}), Graham grew the VITA sites ${claimText("career.vita-sites-growth")} and designed the benefit navigator model, writing the application for up to ${claimText("results.navigator-cash-match")} in Maryland cash match.`,
  },
  {
    service: "Write requirements a vendor can build and you can check",
    origin: `As ${claimText("career.philadelphia-revenue-title")} at the ${claimText("career.philadelphia-revenue-company")} (${claimText("career.philadelphia-revenue-range", "years")}), he wrote the request for proposals for the City’s EITC campaign. In Maryland he monitored the SNAP text outreach contract.`,
  },
  {
    service: "Build working software tied to the rule",
    origin: `Graham worked the benefits phones at ${claimText("career.bdt-company")}, directed the ${claimText("career.practitioner-network-ownership", "network")} of ${claimText("career.practitioner-network")} free tax practitioners and ran free tax sites at ${claimText("career.cwf-company")}. In each job, staff and families needed to see why a number changed.`,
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
            Applied Policy Systems LLC started in Philadelphia in {claimText("career.aps-founded")}.{" "}
            {claimText("identity.founder-name")} founded it to keep doing the work he had done for{" "}
            {claimText("career.experience-years")}: helping people get the benefits and tax credits they qualify for,
            and helping agencies pay benefits accurately. Putting new rules into practice, including those in H.R. 1,
            is one part of that work.
          </p>
        </GridContainer>
      </section>
      <GridContainer className="padding-y-6">
        <section aria-labelledby="founder-title">
          <div className="grid-row grid-gap-lg">
            <div className="tablet:grid-col-3">
              <img
                src="/graham-oneill.jpg"
                alt={`Portrait of ${claimText("identity.founder-name")}`}
                width={385}
                height={385}
                className="founder-photo width-full height-auto radius-lg shadow-2"
              />
            </div>
            <div className="tablet:grid-col-9">
              <h2 id="founder-title" className="font-heading-xl margin-top-0">
                {claimText("identity.founder-name")}, founder
              </h2>
              <p className="measure-5">
                {claimText("identity.founder-name", "firstName")} most recently directed the Office of Benefits Access at the Maryland Department of Human Services. He has served on the IRS Electronic Tax Administration
                Advisory Committee since {claimText("career.etac-start")}.
              </p>
              <p className="measure-5">
                He holds a {claimText("career.education", "sentence")}.
              </p>
            </div>
          </div>
        </section>

        <section className="margin-top-6" aria-labelledby="career-title">
          <h2 id="career-title" className="font-heading-xl">
            Where each service comes from
          </h2>
          <ul className="usa-list usa-list--unstyled">
            {ORIGINS.map((item) => (
              <li
                key={item.service}
                className="border-top-1px border-base-lighter padding-y-2"
              >
                <p className="margin-0 text-bold">{item.service}</p>
                <p className="margin-top-05 margin-bottom-0 text-base-dark measure-5">
                  {item.origin}
                </p>
              </li>
            ))}
          </ul>
          <p className="measure-5 margin-top-3">
            <a className="usa-link" href="https://grahamoneill.com/resume">
              See Graham’s full career and resume on grahamoneill.com
            </a>
          </p>
        </section>

        <section className="margin-top-6" aria-labelledby="principles-title">
          <h2 id="principles-title" className="font-heading-xl">
            How we work
          </h2>
          <p className="measure-5">
            We make it clear what a team can verify in a sample case and what still needs a program decision.
            Our software shows how a calculation responds to a corrected fact, but it doesn’t decide whether a
            person qualifies. People do.
          </p>
        </section>

        <p className="margin-top-4">
          <Link className="usa-button" to="/contact">
            Talk about your project
          </Link>
        </p>
      </GridContainer>
    </>
  );
}

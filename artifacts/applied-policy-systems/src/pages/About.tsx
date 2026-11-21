import { Link } from "react-router-dom";
import { GridContainer } from "@trussworks/react-uswds";
import { Seo } from "../components/Seo";
import { claimText } from "@workspace/website-claims";

/** Roles from the Career Fact Base. Titles and dates match the confirmed records. */
const CAREER = [
  {
    years: claimText("career.maryland-range", "years"),
    org: claimText("career.maryland-company"),
    role: claimText("career.maryland-title", "short"),
    note: `Led a new office for benefits outreach, renewals and free tax help. He designed the benefit navigator model and wrote the application for ${claimText("results.navigator-cash-match")} in state matching funds, a figure he reported separately from the published cohort results.`,
  },
  {
    years: claimText("career.prosperity-range", "years"),
    org: claimText("career.prosperity-company"),
    role: claimText("career.prosperity-title"),
    note: `Ran a national network of ${claimText("career.practitioner-network")} free tax preparers.`,
  },
  {
    years: claimText("career.cwf-range", "years"),
    org: claimText("career.cwf-company"),
    role: claimText("career.cwf-title"),
    note: "Worked with site managers and partners to move free tax filing online when COVID-19 closed tax sites.",
  },
  {
    years: claimText("career.philadelphia-revenue-range", "years"),
    org: claimText("career.philadelphia-revenue-company"),
    role: claimText("career.philadelphia-revenue-title"),
    note: "Ran You Earned It Philly, a campaign for the Earned Income Tax Credit.",
  },
  {
    years: claimText("career.philadelphia-mayor-range", "years"),
    org: claimText("career.philadelphia-mayor-company"),
    role: claimText("career.philadelphia-mayor-title"),
    note: "Measured how many people lost benefits at renewal.",
  },
  {
    years: claimText("career.bdt-range", "years"),
    org: claimText("career.bdt-company"),
    role: claimText("career.bdt-title", "short"),
    note: "Enrolled people in benefits in Pennsylvania, Maryland and New York City.",
  },
];

export default function About() {
  return (
    <>
      <section className="site-page-head" aria-labelledby="about-title">
        <GridContainer>
          <Seo
            title="About"
            description="We draw on experience in benefits access, free tax preparation and public administration. Meet our founder and see how we work."
            path="/about"
          />
          <p className="site-eyebrow site-eyebrow--dark">About</p>
          <h1 id="about-title" className="font-heading-2xl margin-top-1">
            The program experience behind the firm
          </h1>
          <p className="usa-intro measure-5">
            Applied Policy Systems LLC was founded in Pennsylvania in {claimText("career.aps-founded")}. We bring
            experience with the way programs run to decisions about how their tools should work: from helping
            families claim tax credits to handling a benefits renewal.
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
                className="width-full height-auto radius-lg shadow-2"
              />
            </div>
            <div className="tablet:grid-col-9">
              <h2 id="founder-title" className="font-heading-xl margin-top-0">
                {claimText("identity.founder-name")}, founder
              </h2>
              <p className="measure-5">
                {claimText("identity.founder-name", "firstName")} has worked in benefits and free tax help for {claimText("career.experience-years")}.
                He directed the Office of Benefits Access at the Maryland Department of Human Services. He has served on the IRS Electronic
                Tax Administration Advisory Committee since {claimText("career.etac-start")}.
              </p>
              <p className="measure-5">
                He holds a {claimText("career.education", "sentence")}.
              </p>
            </div>
          </div>
        </section>

        <section className="margin-top-6" aria-labelledby="career-title">
          <h2 id="career-title" className="font-heading-xl">
            Graham’s work before APS
          </h2>
          <ul className="usa-list usa-list--unstyled">
            {CAREER.map((item) => (
              <li
                key={item.org}
                className="border-top-1px border-base-lighter padding-y-2"
              >
                <p className="margin-0 text-bold">{item.org}</p>
                <p className="margin-0">
                  {item.role} · {item.years}
                </p>
                <p className="margin-top-05 margin-bottom-0 text-base-dark measure-5">
                  {item.note}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="margin-top-6" aria-labelledby="principles-title">
          <h2 id="principles-title" className="font-heading-xl">
            How we work
          </h2>
          <p className="measure-5">
            We make it clear what a team can verify in a sample case and what still needs a program decision.
            A prototype can show how a calculation responds to a corrected fact; it doesn’t decide whether a
            person qualifies.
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

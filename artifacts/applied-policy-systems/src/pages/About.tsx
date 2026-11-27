import { Link } from "react-router-dom";
import { GridContainer } from "@trussworks/react-uswds";
import { claimText } from "@workspace/website-claims";

/** Roles from the Career Fact Base. Titles and dates match the confirmed records. */
const CAREER = [
  {
    years: claimText("career.maryland-range", "years"),
    org: claimText("career.maryland-company"),
    role: claimText("career.maryland-title", "short"),
    note: `Built a new office for benefits outreach, renewals and free tax help. Grew its VITA sites ${claimText("career.vita-sites-growth")} and designed the benefit navigator model, writing the application for up to ${claimText("results.navigator-cash-match")} in Maryland cash match.`,
  },
  {
    years: claimText("career.prosperity-range", "years"),
    org: claimText("career.prosperity-company"),
    role: claimText("career.prosperity-title"),
    note: `Directed the ${claimText("career.practitioner-network-ownership", "network")}, a national network of ${claimText("career.practitioner-network")} free tax practitioners. He ${claimText("career.practitioner-network-ownership")}.`,
  },
  {
    years: claimText("career.cwf-range", "years"),
    org: claimText("career.cwf-company"),
    role: claimText("career.cwf-title"),
    note: "Secured the GetYourRefund partnership within two weeks of COVID-19 closing the tax sites, and had free tax filing online within four.",
  },
  {
    years: claimText("career.philadelphia-revenue-range", "years"),
    org: claimText("career.philadelphia-revenue-company"),
    role: claimText("career.philadelphia-revenue-title"),
    note: "Ran the second and third seasons of You Earned It Philly, the City’s Earned Income Tax Credit campaign.",
  },
  {
    years: claimText("career.philadelphia-mayor-range", "years"),
    org: claimText("career.philadelphia-mayor-company"),
    role: claimText("career.philadelphia-mayor-title"),
    note: "Managed the 45-member partnership that built the City’s baseline count of people losing benefits at renewal.",
  },
  {
    years: claimText("career.bdt-range", "years"),
    org: claimText("career.bdt-company"),
    role: claimText("career.bdt-title", "short"),
    note: "Enrolled callers in benefits programs in Pennsylvania, Maryland and New York City.",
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
            {claimText("identity.founder-name")} founded it to keep working on benefits access, payment accuracy
            and the effects of H.R. 1 on the people who use these programs.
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
                {claimText("identity.founder-name", "firstName")} has worked in public benefits and free tax help for{" "}
                {claimText("career.experience-years")}. He started on the benefits phones at Benefits Data Trust in 2013 and
                most recently directed the Office of Benefits Access at the Maryland Department of Human Services. He has
                served on the IRS Electronic Tax Administration Advisory Committee since {claimText("career.etac-start")}.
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
          <p className="measure-5 margin-bottom-3">
            Each service on this site comes from these jobs: the office mapping from Maryland, the requirements
            work from the Revenue campaign and the free tax sites, and the software from all of them.
          </p>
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

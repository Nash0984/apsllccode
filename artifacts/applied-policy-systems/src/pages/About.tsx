import { Link } from "react-router-dom";
import { GridContainer } from "@trussworks/react-uswds";
import { Seo } from "../components/Seo";

/** Roles from the Career Fact Base. Titles and dates match the confirmed records. */
const CAREER = [
  {
    years: "2025 to 2026",
    org: "Maryland Department of Human Services",
    role: "Director, Office of Benefits Access",
    note: "Led a new office for benefits outreach, renewals and free tax help.",
  },
  {
    years: "2022 to 2024",
    org: "Prosperity Now",
    role: "Tax Policy Strategist, Taxpayer Opportunity Network",
    note: "Ran a national network of 10,000+ free tax preparers.",
  },
  {
    years: "2018 to 2021",
    org: "Campaign for Working Families, Philadelphia",
    role: "Director of Partnerships",
    note: "Moved free tax filing online when COVID-19 closed tax sites.",
  },
  {
    years: "2016 to 2018",
    org: "City of Philadelphia, Department of Revenue",
    role: "Director of Taxpayer Assistance & Credit Programs",
    note: "Ran You Earned It Philly, a campaign for the Earned Income Tax Credit.",
  },
  {
    years: "2015 to 2016",
    org: "City of Philadelphia, Mayor’s Office of Community Empowerment and Opportunity",
    role: "Benefits Access Coordinator",
    note: "Measured how many people lost benefits at renewal.",
  },
  {
    years: "2013 to 2015",
    org: "Benefits Data Trust",
    role: "Outreach Specialist to Policy Coordinator",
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
            description="Applied Policy Systems LLC helps teams build tax-filing and public-benefit systems, drawing on work across SNAP, Medicaid, LIHEAP and tax credits."
            path="/about"
          />
          <p className="site-eyebrow site-eyebrow--dark">About</p>
          <h1 id="about-title" className="font-heading-2xl margin-top-1">
            Built by someone who ran the programs
          </h1>
          <p className="usa-intro measure-5">
            Applied Policy Systems LLC is a Pennsylvania firm founded in March 2026. We help agencies and their vendors
            build tax-filing and public-benefit rules into systems, with examples across free tax filing, tax credits,
            SNAP, Medicaid and LIHEAP.
          </p>
        </GridContainer>
      </section>
      <GridContainer className="padding-y-6">
        <section aria-labelledby="founder-title">
          <div className="grid-row grid-gap-lg">
            <div className="tablet:grid-col-3">
              <img
                src="/graham-oneill.jpg"
                alt="Portrait of Graham O’Neill"
                width={385}
                height={385}
                className="width-full radius-lg shadow-2"
              />
            </div>
            <div className="tablet:grid-col-9">
              <h2 id="founder-title" className="font-heading-xl margin-top-0">
                Graham O’Neill, founder
              </h2>
              <p className="measure-5">
                Graham has worked in benefits and free tax help for 15 years.
                He directed the Office of Benefits Access at the Maryland
                Department of Human Services. He has served on the IRS Electronic
                Tax Administration Advisory Committee since September 2024.
              </p>
              <p className="measure-5">
                He holds a Bachelor of Arts in History from Dickinson
                College.
              </p>
            </div>
          </div>
        </section>

        <section className="margin-top-6" aria-labelledby="career-title">
          <h2 id="career-title" className="font-heading-xl">
            Career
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
            Public services should work in real life, not just on paper. Software should follow the law and show how it
            reached each result. Caseworkers make the decisions.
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

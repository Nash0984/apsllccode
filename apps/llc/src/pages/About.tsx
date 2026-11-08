import { Link } from "react-router-dom";
import { GridContainer } from "@trussworks/react-uswds";
import { Seo } from "../components/Seo";

/** Roles from the Career Fact Base. Titles and dates match the confirmed records. */
const CAREER = [
  {
    years: "2025 to 2026",
    org: "Maryland Department of Human Services",
    role: "Director, Office of Benefits Access, Family Investment Administration",
    note: "Led the new office for benefits outreach, renewals, partnerships and free tax preparation at local offices.",
  },
  {
    years: "2022 to 2024",
    org: "Prosperity Now",
    role: "Tax Policy Strategist, Taxpayer Opportunity Network",
    note: "Ran a national network that reached 10,000+ free tax preparation practitioners.",
  },
  {
    years: "2018 to 2021",
    org: "Campaign for Working Families, Philadelphia",
    role: "Director of Partnerships",
    note: "Moved free tax filing online through Code for America’s GetYourRefund when COVID closed tax sites.",
  },
  {
    years: "2016 to 2018",
    org: "City of Philadelphia, Department of Revenue",
    role: "Director of Taxpayer Assistance & Credit Programs",
    note: "Ran the You Earned It Philly EITC campaign and its contracts.",
  },
  {
    years: "2015 to 2016",
    org: "City of Philadelphia, Mayor’s Office of Community Empowerment and Opportunity",
    role: "Benefits Access Coordinator",
    note: "Managed the survey that set the City’s baseline for benefit renewal churn.",
  },
  {
    years: "2013 to 2015",
    org: "Benefits Data Trust",
    role: "Outreach Specialist to Policy Coordinator",
    note: "Enrolled clients in benefit programs across Pennsylvania, Maryland and New York City.",
  },
];

const PRINCIPLES = [
  {
    title: "Software should follow the law",
    text: "Every rule in a system should trace back to the statute, regulation or policy it carries out, so each result can be explained.",
  },
  {
    title: "Caseworkers decide",
    text: "Technology should cut paperwork and support a caseworker’s judgment. It should not replace that judgment.",
  },
  {
    title: "Show the work",
    text: "A system should keep a clear record of how it reached each decision, so reviewers and auditors can check it.",
  },
];

export default function About() {
  return (
    <>
      <section className="site-page-head" aria-labelledby="about-title">
        <GridContainer>
          <Seo
            title="About"
            description="Applied Policy Systems LLC was founded in 2026 by Graham O’Neill, former Director of Benefits Access at the Maryland Department of Human Services."
            path="/about"
          />
          <p className="site-eyebrow site-eyebrow--dark">About</p>
          <h1 id="about-title" className="font-heading-2xl margin-top-1">
            Built by someone who ran the programs
          </h1>
          <p className="usa-intro measure-5">
            Applied Policy Systems LLC is a Pennsylvania firm founded in March
            2026. It helps agencies and their technology partners build benefits
            and tax-credit rules into systems correctly.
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
                Graham has worked in public benefits, free tax preparation and
                government operations for 15 years. He directed the Office of
                Benefits Access at the Maryland Department of Human Services,
                and has served on the IRS Electronic Tax Administration Advisory
                Committee since September 2024.
              </p>
              <p className="measure-5">
                He has worked on both sides of a system: inside agencies, with
                their contracts, deadlines and program rules, and alongside the
                teams that build the technology. He holds a BA in History from
                Dickinson College.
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
          <div className="grid-row grid-gap-lg">
            {PRINCIPLES.map((p) => (
              <div key={p.title} className="tablet:grid-col-4 margin-bottom-3">
                <h3 className="font-heading-md margin-bottom-1">{p.title}</h3>
                <p className="margin-top-0">{p.text}</p>
              </div>
            ))}
          </div>
        </section>

        <p className="margin-top-4">
          <Link className="usa-button" to="/contact">
            Contact us
          </Link>
        </p>
      </GridContainer>
    </>
  );
}

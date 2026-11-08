import { Link } from 'react-router-dom';
import { GridContainer } from '@trussworks/react-uswds';
import { Seo } from '../components/Seo';
import { SERVICES } from '../content/services';

export default function Services() {
  return (
    <GridContainer className="padding-y-6">
      <Seo
        title="Services"
        description="Eligibility and quality control expertise, policy-to-requirements work, and rules-as-code prototypes for SNAP, Medicaid and tax-credit programs."
        path="/services"
      />
      <h1 className="font-heading-2xl margin-top-0">Services</h1>
      <p className="usa-intro measure-5">
        Three ways we help agencies and their technology partners get eligibility rules right. Work is led by the
        firm’s founder, Graham O’Neill.
      </p>

      {SERVICES.map((service) => (
        <section key={service.id} id={service.id} className="margin-top-6 border-top-1px border-base-lighter padding-top-4">
          <h2 className="font-heading-xl margin-top-0">{service.title}</h2>
          <p className="font-body-md measure-5">{service.summary}</p>
          <ul className="usa-list">
            {service.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
          <p className="measure-5">
            <strong>For:</strong> {service.forWhom}
          </p>
        </section>
      ))}

      <section className="margin-top-6 usa-summary-box" aria-labelledby="start-title">
        <div className="usa-summary-box__body">
          <h2 id="start-title" className="usa-summary-box__heading">
            Start with a conversation
          </h2>
          <div className="usa-summary-box__text">
            <p>
              Describe the program, the system and what is going wrong. We will say plainly whether we can help.
            </p>
            <Link className="usa-button" to="/contact">
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </GridContainer>
  );
}

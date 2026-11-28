import { GridContainer } from '@trussworks/react-uswds';

export default function Terms() {
  return (
    <GridContainer className="padding-y-6">
      <div className="usa-prose">
        <h1>Terms of use</h1>
        <p className="text-base-dark">Last updated November 2026</p>

        <h2>Information on this site</h2>
        <p>
          Content on this site is general information about our services. It is not legal advice, and it does not
          create a client relationship.
        </p>

        <h2>Tools</h2>
        <p>
          The tools run sample cases through software built on the rules agencies use. Their results are not benefit
          decisions and must not be used to decide anyone’s eligibility for a program.
        </p>

        <h2>Earlier experiments</h2>
        <p>
          The demos are prototypes provided as they are. Their results may be wrong and must not be used to decide
          anyone’s eligibility for a program.
        </p>

        <h2>Engagements</h2>
        <p>The terms of any paid work are set in a signed agreement between Applied Policy Systems LLC and the client.</p>
      </div>
    </GridContainer>
  );
}

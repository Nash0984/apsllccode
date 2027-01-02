import '../../styles/tool-shell';
import '../../styles/uswds-tools.css';
import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { CONTACT_EMAIL } from '../../components/Layout';
import { EVALUATE_ANSWER, EVALUATE_REQUEST, EXPLAIN_ANSWER, EXPLAIN_PATH, RULES_API } from '../../content/rules-api';
import { RulesApiPlayground } from './rules-api-playground.tsx';

function Code({ children }: { children: ReactNode }) {
  return <pre className="rules-api-code" tabIndex={0}><code>{children}</code></pre>;
}

/** One row of a two- or three-column table, with the first cell as the row's heading. */
function Rows({ caption, headers, rows }: { caption: string; headers: string[]; rows: ReactNode[][] }) {
  return (
    <table className="tool-table">
      <caption>{caption}</caption>
      <thead><tr>{headers.map((header) => <th key={header} scope="col">{header}</th>)}</tr></thead>
      <tbody>
        {rows.map((row, index) => (
          <tr key={index}>
            {row.map((cell, column) => (column === 0 ? <th key={column} scope="row" data-label={headers[column]}>{cell}</th> : <td key={column} data-label={headers[column]}>{cell}</td>))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function RulesApiGuide() {
  return (
    <div className="tool-page uswds-tool rules-api-guide">
      <header className="page-head">
        <p className="eyebrow"><Link to="/tools">Tools</Link></p>
        <h1>Rules API guide</h1>
        <p className="lede">
          The rules API gives software the dated benefit and tax rules behind several of our tools, with the law each rule
          comes from. The live public endpoints are open without a key for read-only evaluation and technical testing.
          They have no license for reuse yet, so <a href={`mailto:${CONTACT_EMAIL}`}>write to us</a> before you build on them.
        </p>
      </header>
        <p>Checked against the live API on <time dateTime={RULES_API.checkedOn.iso}>{RULES_API.checkedOn.words}</time></p>
        <p>
          This guide is for civic technology teams, agency staff and researchers who want to check a rule, compare
          jurisdictions or see how a rule works before talking about using it. To look around without writing code, open
          the <a href={`${RULES_API.origin}/`}>rule catalog</a>.
        </p>

        <h2 id="first-request">Make a first request</h2>
        <p>
          Paste this address into a browser. It asks who can get SNAP benefits within 7 days, under the rule in force on
          February 1, 2027.
        </p>
        <Code>{`${RULES_API.origin}${EXPLAIN_PATH}`}</Code>
        <p><a href={`${RULES_API.origin}${EXPLAIN_PATH}`}>Open that request</a>. The answer is JSON, shortened here:</p>
        <Code>{EXPLAIN_ANSWER}</Code>

        <h2 id="run-a-rule">Run a rule on facts</h2>
        <p>
          Send a <code>POST</code> request with a day and the facts the rule reads. Money is in cents. This household has $400
          in monthly income, $50 on hand, and $900 in rent and utilities.
        </p>
        <Code>{EVALUATE_REQUEST}</Code>
        <p>
          The answer, shortened, is <code>true</code>. Income and cash on hand together are less than rent and utilities, so
          the household meets the rule.
        </p>
        <Code>{EVALUATE_ANSWER}</Code>
        <p>
          If a fact is missing, the API doesn't guess. It returns an error that lists the missing facts. The rule's full
          record, at <code>/v1/rules/snap.exp.entitled</code>, names every fact and its unit.
        </p>

        <RulesApiPlayground />

        <h2 id="addresses">Main addresses</h2>
        <p>
          Each address starts with <code>{RULES_API.origin}</code>. The full list is in
          the <a href={`${RULES_API.origin}/v1/openapi.json`}>OpenAPI description</a>, a standard file that many API tools
          can read.
        </p>
        <Rows
          caption="Main addresses in the rules API"
          headers={['Address', 'What it gives you']}
          rows={[
            [<code>GET /v1</code>, 'The current release, how many rules it holds and every address'],
            [<code>GET /v1/programs</code>, 'Program codes to use in a search'],
            [<code>GET /v1/jurisdictions</code>, 'Jurisdiction codes, such as US or PA'],
            [<code>GET /v1/rules?program=snap&amp;jurisdiction=PA&amp;q=utility</code>, 'Rules that match, a page at a time'],
            [<code>GET /v1/rules/&#123;id&#125;?on=2027-02-01</code>, 'One rule: every dated version, its logic and its sources'],
            [<code>GET /v1/rules/&#123;id&#125;/explain?on=2027-02-01</code>, 'What the rule says that day, with links to the law'],
            [<code>POST /v1/rules/&#123;id&#125;/evaluate</code>, "The rule's answer for the facts you send"],
            [<code>GET /v1/decisions</code>, 'Which programs can give a result, where, and what each result leaves out'],
          ]}
        />
        <p>Some addresses change rules or run larger tests. The ones that change rules need a staff sign-in and aren't public.</p>

        <h2 id="coverage">What it covers</h2>
        <p>
          On {RULES_API.checkedOn.words}, the API held {RULES_API.rules} rules on food, health, cash, housing, child care
          and energy help, tax credits and more. They come from {RULES_API.jurisdictions} jurisdictions: the federal
          government, the 50 States, the District of Columbia, 5 territories, and Chicago, Cook County, New York City and
          Philadelphia.
        </p>
        <p>
          Coverage is uneven. A rule in the list doesn't mean its whole program is there. The API can give a result for a
          program in {RULES_API.programResults} combinations of program and jurisdiction, and each is a partial check that
          lists what it leaves out.
        </p>

        <h2 id="sources-and-dates">Sources and dates</h2>
        <p>
          Each rule has dated versions, so you can ask what was in force on a given day with <code>on</code>. Without it,
          you get today's rule.
        </p>
        <ul>
          <li>{RULES_API.rulesWithSourceLink} rules link to a source, and {RULES_API.rulesWithQuote} include a quote from it.</li>
          <li>Many records say when the source was read. Others don't yet.</li>
          <li>
            {RULES_API.rulesEnded} rules cover a period that has ended, such as a past year's income limit, and have nothing
            in force today.
          </li>
        </ul>
        <p>
          Open the source before you rely on a rule. The API is a research tool, and the agency that runs each program makes
          every eligibility decision.
        </p>

        <h2 id="releases">Keep answers from changing</h2>
        <p>
          Rules are published in releases, on no set schedule. Each answer names its release in
          the <code>Rules-Release-Commit</code> header. An address that starts with <code>/v1/releases/</code> and that
          release's code never changes, so a test or an audit gets the same rules every time. The release checked for this
          guide was:
        </p>
        <Code>{`${RULES_API.origin}/v1/releases/${RULES_API.release}`}</Code>

        <h2 id="limits">Limits</h2>
        <ul>
          <li>
            <strong>Private facts:</strong> an <code>evaluate</code> request sends its facts to the API's server. The service
            isn't built to store them, but don't send names, case numbers or anything else that identifies a person.
          </li>
          <li>
            <strong>Web pages:</strong> only this site and grahamoneill.com can call the API from a browser page. Other
            software must call it from a server.
          </li>
          <li><strong>Size:</strong> a search returns up to 200 rules a page, and a request can hold up to 64 KB.</li>
          <li>
            <strong>Reliability:</strong> there's no promise of uptime or support, and addresses and fields can still
            change between releases.
          </li>
          <li>
            <strong>AI assistants:</strong> an MCP server in the private rules-engine repository is separate from
            Policy Navigator&apos;s hosted assistant service and is not open to the public.
          </li>
        </ul>

        <h2 id="errors">Errors</h2>
        <p>Each error has a short code that stays the same and a message in plain words. These are the common ones:</p>
        <Rows
          caption="Common error codes"
          headers={['Code', 'Status', 'What to do']}
          rows={[
            [<code>bad_day</code>, '400', 'Write the date as YYYY-MM-DD'],
            [<code>unknown_rule</code>, '404', 'Check the rule id with a search'],
            [<code>no_version_in_force</code>, '404', 'Ask about a day the rule covers'],
            [<code>unsupported_media_type</code>, '415', 'Send the request as application/json'],
            [<code>rule_refused</code>, '422', 'Add the facts listed in missingFacts, or fix their type'],
          ]}
        />
        <p>
          An error response also carries a <code>type</code> URI. Treat it as an error identifier rather than a public
          web page; it does not resolve on the public internet.
        </p>

        <h2 id="work-with-us">License and working together</h2>
        <p>
          The code and rule records are private, and no license has been published. This guide doesn't give permission to
          copy, republish or build a product on them.
        </p>
        <p>
          If you'd like to use the rules, compare them with yours or work together on a program,{' '}
          <Link to="/contact?topic=rules-api" data-testid="link-rules-api-contact">use our contact form</Link> or
          email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Tell us the program, the jurisdiction and what you
          want to build.
        </p>
    </div>
  );
}

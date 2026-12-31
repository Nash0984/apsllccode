import '../../styles/tool-shell';
import '../../styles/uswds-tools.css';
import { Link } from 'react-router';
import SOURCE_CHANGES from '../../tools/source-changes.json' with { type: 'json' };
import LINK_CHECKS from '../../tools/source-link-checks.json' with { type: 'json' };
import { fillFacts } from '../../tools/shared-policy-facts/policy-facts';
import { readableDate } from '../../tools/source-record';

interface SourceChange { date: string; tool: string; change: string; reason: string }

/** Each entry with its shared facts filled in, so a date or case number here is the one the tools show. */
const CHANGES: SourceChange[] = SOURCE_CHANGES.changes.map((entry) => ({ ...entry, change: fillFacts(entry.change), reason: fillFacts(entry.reason) }));
/** The days with changes, newest first, each with its changes in the order the file lists them. */
const DAYS = [...new Set(CHANGES.map((entry) => entry.date))]
  .sort((a, b) => b.localeCompare(a))
  .map((date) => ({ date, changes: CHANGES.filter((entry) => entry.date === date) }));

export default function SourceChanges() {
  return (
    <div className="tool-page">
      <header className="page-head">
        <p className="eyebrow"><Link to="/tools">Tools</Link></p>
        <h1>Source changes</h1>
        <p className="lede">
          Every change to a source the tools cite, newest first, with the reason. Each tool shows the day its sources
          were last checked beside each link.
        </p>
      </header>
      <p data-testid="text-link-checks">
        A tool's own record gives that day where it keeps one, such as the day a rule's text was read. Other links show
        the day the site last opened them and found the page, most recently {readableDate(LINK_CHECKS.checkedOn)}. A link
        that opens an Internet Archive copy says so, because the government took the original page down.
      </p>
      {DAYS.map((day) => (
        <section key={day.date} aria-labelledby={`changes-${day.date}`} data-testid={`section-changes-${day.date}`}>
          <h2 id={`changes-${day.date}`}><time dateTime={day.date}>{readableDate(day.date)}</time></h2>
          <table className="tool-table">
            <caption className="sr-only">Source changes made on {readableDate(day.date)}</caption>
            <thead>
              <tr>
                <th scope="col">Tool</th>
                <th scope="col">What changed</th>
                <th scope="col">Why</th>
              </tr>
            </thead>
            <tbody>
              {day.changes.map((entry) => (
                <tr key={`${entry.tool}-${entry.change}`}>
                  <td data-label="Tool">{entry.tool}</td>
                  <td data-label="What changed">{entry.change}</td>
                  <td data-label="Why">{entry.reason}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ))}
    </div>
  );
}

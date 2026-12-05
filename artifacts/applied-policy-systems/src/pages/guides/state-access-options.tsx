import { Cite, GuidePage, GuideTable } from './guide-parts';
import { GUIDES_CHECKED_ON } from '../../content/guides';
import {
  STATE_ACCESS_OPTIONS,
  cellLines,
  type Program,
  type RosterEntry,
  type Source,
} from '../../content/state-access-options';

/** A page's address without the scheme, which reads better as link text than the whole URL. */
const pageName = (url: string) => {
  const { hostname, pathname } = new URL(url);
  return `${hostname}${pathname}`;
};

/** Every source behind one jurisdiction's row, with a repeated footnote listed once. */
function rowSources(program: Program, entry: RosterEntry): Source[] {
  const all = program.options.flatMap((option) =>
    option.values
      .filter((item) => item.jurisdiction === entry.id)
      .flatMap((item) => [...item.sources, ...item.exceptions.flatMap((exception) => exception.sources)]),
  );
  return all.filter(
    (source, index) =>
      all.findIndex((other) => other.label === source.label && other.quote === source.quote) === index,
  );
}

/** The distinct pages a program's table draws on, in the order they first appear. */
function pagesBehind(program: Program): string[] {
  const urls = [
    program.rosterSource.url,
    ...(program.notRun ?? []).map((item) => item.source.url),
    ...program.options.flatMap((option) =>
      option.values.flatMap((item) => [
        ...item.sources,
        ...item.exceptions.flatMap((exception) => exception.sources),
      ]).map((source) => source.url),
    ),
  ];
  return Array.from(new Set(urls));
}

function ProgramTable({ program }: { program: Program }) {
  const headers = ['Jurisdiction', ...program.options.map((option) => option.label), 'Exact words'];
  const rows = program.roster.map((entry) => {
    const sources = rowSources(program, entry);
    return [
      entry.name,
      ...program.options.map((option) => (
        <>
          {cellLines(option.values.filter((item) => item.jurisdiction === entry.id)).map((line, index) => (
            <span key={index} className="display-block">{line}</span>
          ))}
        </>
      )),
      <details>
        <summary>Open the {sources.length} source passages</summary>
        <ul className="usa-list">
          {sources.map((source, index) => (
            <li key={index}>
              <Cite href={source.url}>{source.label}</Cite>: “{source.quote}” (read {source.read})
            </li>
          ))}
        </ul>
      </details>,
    ];
  });
  return (
    <section aria-labelledby={`${program.id}-heading`}>
      <h2 id={`${program.id}-heading`}>{program.label}</h2>
      <p>
        {program.roster.length} jurisdictions run this program, as listed on{' '}
        <Cite href={program.rosterSource.url}>{pageName(program.rosterSource.url)}</Cite>.
      </p>
      {(program.notRun ?? []).map((item) => (
        <p key={item.name}>
          Not in this table: {item.name}. {item.reason}{' '}
          <Cite href={item.source.url}>{pageName(item.source.url)}</Cite>
        </p>
      ))}
      <dl>
        {program.options.flatMap((option) => [
          <dt key={`${option.id}-term`}>{option.label}</dt>,
          <dd key={`${option.id}-definition`}>{option.definition}</dd>,
        ])}
      </dl>
      <GuideTable caption={`${program.label}, by jurisdiction`} headers={headers} rows={rows} />
    </section>
  );
}

export default function StateAccessOptions() {
  const { programs } = STATE_ACCESS_OPTIONS;
  return (
    <GuidePage
      slug="state-access-options"
      lede="Each jurisdiction makes its own choices inside the federal programs. This guide lists each choice next to the exact words of the official page it comes from."
      sources={programs.flatMap((program) =>
        pagesBehind(program).map((url) => <Cite key={`${program.id}-${url}`} href={url}>{pageName(url)}</Cite>),
      )}
    >
      <p>
        Federal rules set the floor for SNAP, Medicaid and CHIP, TANF and WIC. Each jurisdiction picks among the options
        those rules allow, so two neighbors can treat the same household differently. The programs do not cover the same
        jurisdictions, so each table has its own list.
      </p>
      <h2>How to read the tables</h2>
      <ul>
        <li>Every value sits next to the exact words of its source. Open the passages in the last column to read them.</li>
        <li>“Not verified” means the official page did not confirm the value on {GUIDES_CHECKED_ON}. We show no number.</li>
        <li>A value with a group in brackets applies to that group. Other households follow the line without brackets.</li>
        <li>A jurisdiction missing from a table does not run that program, or runs it under another name.</li>
      </ul>
      <nav aria-label="Programs on this page">
        <ul>
          {programs.map((program) => (
            <li key={program.id}><a className="usa-link" href={`#${program.id}-heading`}>{program.label}</a></li>
          ))}
        </ul>
      </nav>
      {programs.map((program) => <ProgramTable key={program.id} program={program} />)}
    </GuidePage>
  );
}

import { useEffect, useState } from 'react';
import { Cite, GuidePage, GuideTable } from './guide-parts';
import { GUIDES_CHECKED_ON } from '../../content/guides';
import {
  PROGRAMS,
  cellLines,
  loadProgram,
  type Citation,
  type Program,
  type ProgramId,
  type RosterEntry,
  type Source,
} from '../../content/state-access-options';

/** A page's address without the scheme, which reads better as link text than the whole URL. */
const pageName = (url: string) => {
  const { hostname, pathname } = new URL(url);
  return `${hostname}${pathname}`;
};

/** The values of one jurisdiction's row. */
const rowValues = (program: Program, entry: RosterEntry) =>
  program.options.flatMap((option) => option.values.filter((item) => item.jurisdiction === entry.id));

/** Every source behind one jurisdiction's row, with a repeated footnote listed once. */
function rowSources(program: Program, entry: RosterEntry): Source[] {
  const all = rowValues(program, entry).flatMap((item) => [
    ...item.sources,
    ...item.exceptions.flatMap((exception) => exception.sources),
  ]);
  return all.filter(
    (source, index) =>
      all.findIndex((other) => other.label === source.label && other.quote === source.quote) === index,
  );
}

/** The legal citations behind one jurisdiction's reviewed values, each listed once. */
function rowCitations(program: Program, entry: RosterEntry): Citation[] {
  const all = rowValues(program, entry).flatMap((item) => item.citations ?? []);
  return all.filter(
    (citation, index) =>
      all.findIndex((other) => other.text === citation.text && other.effective === citation.effective) === index,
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
    const citations = rowCitations(program, entry);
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
        <summary>Open the sources ({sources.length + citations.length})</summary>
        <ul className="usa-list">
          {citations.map((citation, index) => (
            <li key={`citation-${index}`}>
              Reviewed rule: {citation.text}
              {citation.effective ? ` (effective ${citation.effective})` : ''}. Reviewed by the owner before loading.
            </li>
          ))}
          {sources.map((source, index) => (
            <li key={index}>
              <Cite href={source.url}>{source.label}</Cite>: &quot;{source.quote}&quot; (read {source.read})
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
        {program.roster.length} jurisdictions are in this table, as listed on{' '}
        <Cite href={program.rosterSource.url}>{pageName(program.rosterSource.url)}</Cite>.
      </p>
      {program.note && <p>{program.note}</p>}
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

/** The program named in the address (#mcd), or the first program. */
const programFromAddress = (): ProgramId =>
  PROGRAMS.find(({ id }) => `#${id}` === window.location.hash)?.id ?? PROGRAMS[0].id;

export default function StateAccessOptions() {
  const [selected, setSelected] = useState<ProgramId>(programFromAddress);
  const [program, setProgram] = useState<Program | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let current = true;
    setProgram(null);
    setFailed(false);
    loadProgram(selected)
      .then((loaded) => { if (current) setProgram(loaded); })
      .catch(() => { if (current) setFailed(true); });
    return () => { current = false; };
  }, [selected]);

  useEffect(() => {
    // A fragment that names a section of this page, such as #sources from its list of sections, keeps the
    // program on screen; only a program's own fragment, or none, changes it.
    const follow = () => {
      const named = PROGRAMS.some(({ id }) => `#${id}` === window.location.hash);
      if (named || !window.location.hash) setSelected(programFromAddress());
    };
    window.addEventListener('hashchange', follow);
    return () => window.removeEventListener('hashchange', follow);
  }, []);

  const status = program ? `Showing ${program.label}: ${program.roster.length} jurisdictions.` : failed ? '' : 'Loading the table.';

  const choose = (id: ProgramId) => {
    window.history.replaceState(null, '', `#${id}`);
    setSelected(id);
  };

  return (
    <GuidePage
      slug="state-access-options"
      lede="Each jurisdiction makes its own choices inside the federal programs. This guide lists each choice with its source. Where we quoted the official page, the exact words are shown."
      checked={`Quoted values were checked against their official pages on ${GUIDES_CHECKED_ON}. Reviewed rules were vetted by the owner, who confirmed this in December 2026.`}
      sources={program ? pagesBehind(program).map((url) => <Cite key={url} href={url}>{pageName(url)}</Cite>) : []}
    >
      <p>
        Federal rules set the floor for SNAP, Medicaid and CHIP, TANF, WIC and LIHEAP. Each jurisdiction picks among the options those
        rules allow, so two neighbors can treat the same household differently. The programs do not cover the same
        jurisdictions, so each table has its own list.
      </p>
      <h2 id="how-to-read-the-tables">How to read the tables</h2>
      <ul>
        <li>Every value sits next to the exact words of its source. Open the passages in the last column to read them.</li>
        <li><strong>Not verified</strong> means the official page did not confirm the value on {GUIDES_CHECKED_ON}. We show no number.</li>
        <li>A value with a group in brackets applies to that group. Other households follow the line without brackets.</li>
        <li>A value marked <em>reviewed rule</em> comes from a rule the owner reviewed before loading, with its legal citation. We show no quote from the official page for it.</li>
        <li>Some columns, such as most LIHEAP columns, give a federal figure for each grantee, not a choice the grantee made. The column notes say which.</li>
        <li>A jurisdiction missing from a table is not covered by that table. The note above each table says what it leaves out.</li>
      </ul>
      <nav aria-label="Programs on this page">
        <ul className="usa-list usa-list--unstyled">
          {PROGRAMS.map(({ id, label }) => (
            <li key={id} className="margin-bottom-1">
              <button
                type="button"
                className={id === selected ? 'usa-button' : 'usa-button usa-button--outline'}
                aria-pressed={id === selected}
                onClick={() => choose(id)}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
      {/* A short message is announced when the table changes; the table itself is not a live region. */}
      <p role="status" className="usa-sr-only">{status}</p>
      {failed && <p role="alert">The table for this program did not load. Reload the page to try again.</p>}
      {!failed && !program && <p>Loading the table.</p>}
      {program && <ProgramTable program={program} />}
    </GuidePage>
  );
}

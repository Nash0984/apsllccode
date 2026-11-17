import { type CSSProperties } from "react";
import "./_group.css";
import { contrastRatio, cssDownload, jsonDownload, paletteVariables, tokenData } from "./_utils";

const brand = tokenData.brands.portfolio;
const roles = [
  ["background", "Background"],
  ["foreground", "Reading ink"],
  ["primary", "Primary"],
  ["accent", "Annotation"],
  ["muted", "Quiet surface"],
];

function ContrastRows() {
  return brand.pairings.map((pair) => (
    <tr key={pair.use}>
      <td>{pair.use}</td>
      <td><span className="bb-ratio">{contrastRatio(pair.foreground, pair.background)}:1</span></td>
      <td>{pair.minimum}:1 target</td>
    </tr>
  ));
}

function ColorSpecimen({ colors, theme }: { colors: Record<string, string>; theme: string }) {
  return (
    <section className="bb-panel" data-theme={theme} style={paletteVariables(colors) as CSSProperties}>
      <p className="bb-kicker">{theme} identity specimen</p>
      <div className="bb-swatch-row">
        {roles.map(([key, label]) => (
          <div className="bb-swatch" key={key}>
            <div className="bb-swatch-color" style={{ backgroundColor: colors[key] }} aria-label={`${label} color`} />
            <code>{label}<br />{colors[key]}</code>
          </div>
        ))}
      </div>
      <p className="bb-meta">Primary action · <span className="bb-btn">Review the work</span></p>
    </section>
  );
}

export default function PortfolioSystemsBuilder() {
  return (
    <article data-brand-board="BRAND-PORT-2" style={paletteVariables(brand.colors) as CSSProperties}>
      <div className="bb-shell">
        <header className="bb-topbar">
          <a className="bb-brand" href="#port2-top" aria-label="Graham O’Neill brand board home">
            <span className="bb-brand-name">Graham O’Neill <span className="bb-meta">/ portfolio identity</span></span>
          </a>
          <nav className="bb-nav" aria-label="Board sections">
            <a href="#port2-direction">Direction</a>
            <a href="#port2-system">Visual system</a>
            <a href="#port2-voice">Voice</a>
            <a href="#port2-standards">Standards</a>
          </nav>
        </header>

        <main id="port2-top">
          <section className="bb-shared-thread" aria-labelledby="port2-shared-heading">
            <p className="bb-kicker">Shared foundation · proposed across both sites</p>
            <h2 id="port2-shared-heading">One body of work, two purposes.</h2>
            <p>Both sites reflect Graham’s work connecting public policy, program operations, and technology to people’s experience.</p>
            <ol className="bb-shared-path" aria-label="Shared professional throughline">
              <li>Public policy</li><li>Program operations</li><li>Technology</li><li>People’s experience</li>
            </ol>
            <div className="bb-shared-perspectives">
              <p><strong>Personal portfolio</strong><span>Graham’s leadership, contribution, writing, and technical work.</span></p>
              <p><strong>Applied Policy Systems LLC</strong><span>Company services, scoped deliverables, and client experience.</span></p>
            </div>
            <p className="bb-shared-status">Theme comparison only. No direction is selected; live websites are unchanged.</p>
          </section>
          <section className="bb-hero">
            <div className="bb-hero-layout">
              <div className="bb-hero-copy">
                <p className="bb-kicker">Proposed · BRAND-PORT-2 · Systems Builder</p>
                <span className="bb-status">Proposed direction</span>
                <h1>{brand.voice.headline}</h1>
                <p className="bb-lede">A personal identity for the person who can trace a public program from policy language to the point where someone has to use it—and show how the software was built along the way.</p>
                <div className="bb-downloads" aria-label="Download proposed direction files">
                  <a href={jsonDownload(brand)} download="brand-port-2-tokens.json">Download palette JSON</a>
                  <a href={cssDownload(brand)} download="brand-port-2-palette.css">Download palette CSS</a>
                </div>
              </div>
              <figure className="bb-portrait">
                <img src="/__mockup/images/graham-oneill.jpg" alt="Portrait of Graham O’Neill" />
                <figcaption className="bb-meta">Personal identity only · supplied portrait</figcaption>
              </figure>
            </div>
            <div className="bb-path-band"><strong>Policy → program operations → technology → people’s experience</strong> <span className="bb-meta">The shared route is the story; evidence shows who did what.</span></div>
          </section>

          <section className="bb-section" id="port2-direction">
            <div className="bb-section-head">
              <p className="bb-kicker">01 / Identity rationale</p>
              <h2>Make the system understandable, then make the work inspectable.</h2>
              <p>“Systems Builder” foregrounds the bridge between public-program judgment and hands-on engineering. It is not a claim about a particular software product or production outcome.</p>
            </div>
            <div className="bb-rail">
              <div className="bb-rail-item"><strong>Start with the friction</strong>Explain the program or operational problem in everyday terms.</div>
              <div className="bb-rail-item"><strong>Name my part</strong>Separate my decisions and work from the contribution of partners and teams.</div>
              <div className="bb-rail-item"><strong>Leave a trail</strong>Put sources, dates, scope and a relevant next step close to the evidence.</div>
            </div>
          </section>

          <section className="bb-section" id="port2-application">
            <div className="bb-section-head">
              <p className="bb-kicker">02 / Illustrative application</p>
              <h2>Project sheet, not a case-study claim</h2>
              <p>A reusable one-page reading order for a verified project. The sample below demonstrates structure only; no project result or capability is being asserted.</p>
            </div>
            <div className="bb-panel bb-project">
              <div className="bb-project-top">
                <h3 className="bb-project-title">From rule language to a reviewable path</h3>
                <span className="bb-project-label">Illustrative specimen · no project facts</span>
              </div>
              <p className="bb-lede">A reader should be able to see the public-service question, what I contributed, and where the record can be checked.</p>
              <ol className="bb-project-flow">
                <li><strong>Program question</strong> What was hard to understand, operate or maintain?</li>
                <li><strong>My contribution</strong> Name the decisions, artifacts and shared team work separately.</li>
                <li><strong>Evidence &amp; boundary</strong> Link source, period, geography and what the source does not establish.</li>
              </ol>
              <p className="bb-meta">Source note belongs beside the claim · role attribution stays explicit · no unsupported result figure.</p>
            </div>
          </section>

          <section className="bb-section" id="port2-system">
            <div className="bb-section-head">
              <p className="bb-kicker">03 / Visual system</p>
              <h2>Cool field notes with a route through the work.</h2>
              <p>Blue-green public-service tones distinguish this proposal from the current warm portfolio treatment. Rust annotation is used sparingly to mark a question or handoff—not to imply status.</p>
            </div>
            <div className="bb-light-dark">
              <ColorSpecimen colors={brand.colors} theme="light" />
              <ColorSpecimen colors={brand.darkColors} theme="dark" />
            </div>
            <div className="bb-grid bb-grid--2" style={{ marginTop: "1.25rem" }}>
              <section className="bb-panel">
                <h3>Neutral scale</h3>
                <div className="bb-scale">
                  {Object.entries(brand.neutralScale).map(([step, color]) => <div className="bb-scale-item" key={step}><span className="bb-scale-color" style={{ backgroundColor: color }} /><span>{step}</span><code>{color}</code></div>)}
                </div>
              </section>
              <section className="bb-panel">
                <h3>Typography specimens</h3>
                <div className="bb-type-sample"><p style={{ font: "600 1.65rem/1.15 'Source Serif 4', Georgia, serif" }}>A public program is a lived route.</p><span className="bb-type-name">Display · {brand.typography.display}</span></div>
                <div className="bb-type-sample"><p style={{ font: "1rem/1.55 'Source Sans 3', sans-serif" }}>I explain what I did, where the source comes from and what still needs a person’s review.</p><span className="bb-type-name">Body · {brand.typography.body} · 16px minimum</span></div>
                <div className="bb-type-sample"><p style={{ font: ".9rem/1.4 'Public Sans Web', sans-serif", letterSpacing: ".05em" }}>SOURCE · ROLE · PERIOD · SCOPE</p><span className="bb-type-name">Label · {brand.typography.mono}</span></div>
              </section>
            </div>
            <section className="bb-panel" style={{ marginTop: "1rem" }}>
              <h3>Compact contrast check</h3>
              <p className="bb-meta">Listed pairs only. Ratios use WCAG relative luminance; this is not a general WCAG compliance claim.</p>
              <table className="bb-contrast"><thead><tr><th scope="col">Context</th><th scope="col">Ratio</th><th scope="col">Reference</th></tr></thead><tbody><ContrastRows /></tbody></table>
            </section>
          </section>

          <section className="bb-section" id="port2-voice">
            <div className="bb-section-head">
              <p className="bb-kicker">04 / Voice in use</p>
              <h2>First person, specific about evidence and next steps.</h2>
            </div>
            <div className="bb-grid bb-grid--2">
              {Object.entries(brand.voice).map(([label, text]) => (
                <blockquote className="bb-panel bb-voice" key={label}>
                  <small>{label === "cta" ? "CTA proposal" : `${label} proposal`}</small>
                  <p>{text}</p>
                </blockquote>
              ))}
            </div>
          </section>

          <section className="bb-section" id="port2-standards">
            <div className="bb-section-head">
              <p className="bb-kicker">05 / Practical rules</p>
              <h2>Make a complete reading path—not a developer showcase.</h2>
              <p>Future software descriptions must reflect verified work. Where the scope is internal or illustrative, say so plainly rather than filling in an imagined public journey.</p>
            </div>
            <div className="bb-callout"><strong>Reader order:</strong> contribution → inspectable evidence → next step. For public-facing software, document the real entry, inputs, outcome, help/correction and role handoffs; otherwise state the internal scope.</div>
            <details>
              <summary>Open proposed graphic, motion and accessibility rules</summary>
              <ul>{brand.guidance.map((rule) => <li key={rule}>{rule}</li>)}</ul>
              <p>Keep path lines supplemental to labels; retain keyboard focus, reduce motion when requested and reflow to one column at phone widths.</p>
            </details>
            <details>
              <summary>Open expert walkthrough questions (not participant research)</summary>
              <div className="bb-examples">
                <p><strong>Hiring executive:</strong> Can I locate Graham’s contribution, evidence and a résumé/next step?</p>
                <p><strong>Technical reviewer:</strong> Can I inspect the software evidence without reading a fabricated product demo?</p>
                <p><strong>Public-program practitioner:</strong> Does the account include real entry, help, correction and staff handoffs—or state what is not known?</p>
              </div>
            </details>
          </section>
        </main>
        <footer className="bb-foot">
          <p><strong>Proposed direction only.</strong> Evidence basis: supplied voice guide, local portfolio style references and supplied portrait. No new outcome figures, product capabilities, affiliations or participant findings are claimed.</p>
          <a href="#port2-top">Back to board top ↑</a>
        </footer>
      </div>
    </article>
  );
}

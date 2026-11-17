import { type CSSProperties } from "react";
import "./_group.css";
import { contrastRatio, cssDownload, jsonDownload, paletteVariables, tokenData } from "./_utils";

const brand = tokenData.brands.aps;
const roles = [
  ["background", "Background"],
  ["foreground", "Reading ink"],
  ["primary", "Primary"],
  ["accent", "Review marker"],
  ["muted", "Quiet surface"],
];
const markUrl = "/__mockup/images/aps-cube.svg";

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
      <div className="bb-mini-header">
        <img src={markUrl} alt="Applied Policy Systems cube mark" />
        <span>Applied Policy Systems LLC</span>
      </div>
      <div className="bb-swatch-row" style={{ marginTop: ".9rem" }}>
        {roles.map(([key, label]) => (
          <div className="bb-swatch" key={key}>
            <div className="bb-swatch-color" style={{ backgroundColor: colors[key] }} aria-label={`${label} color`} />
            <code>{label}<br />{colors[key]}</code>
          </div>
        ))}
      </div>
      <p className="bb-meta">Primary action · <span className="bb-btn">Review the scope</span></p>
    </section>
  );
}

export default function ApsVerifiableSystems() {
  return (
    <article data-brand-board="BRAND-APS-2" style={paletteVariables(brand.colors) as CSSProperties}>
      <div className="bb-shell">
        <header className="bb-topbar">
          <a className="bb-brand" href="#aps2-top" aria-label="Applied Policy Systems brand board home">
            <img src={markUrl} alt="" />
            <span className="bb-brand-name">Applied Policy Systems LLC <span className="bb-meta">/ identity proposal</span></span>
          </a>
          <nav className="bb-nav" aria-label="Board sections">
            <a href="#aps2-direction">Direction</a>
            <a href="#aps2-system">Visual system</a>
            <a href="#aps2-voice">Voice</a>
            <a href="#aps2-standards">Standards</a>
          </nav>
        </header>

        <main id="aps2-top">
          <section className="bb-shared-thread" aria-labelledby="aps2-shared-heading">
            <p className="bb-kicker">Shared foundation · proposed across both sites</p>
            <h2 id="aps2-shared-heading">One body of work, two purposes.</h2>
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
              <div>
                <p className="bb-kicker">Proposed · BRAND-APS-2 · Verifiable Systems</p>
                <span className="bb-status">Proposed direction</span>
                <h1>{brand.voice.headline}</h1>
                <p className="bb-lede">A consultancy identity organized like a reviewable working document: what the firm can examine, what it can produce, and where judgment or further verification remains with people.</p>
                <div className="bb-downloads" aria-label="Download proposed direction files">
                  <a href={jsonDownload(brand)} download="brand-aps-2-tokens.json">Download palette JSON</a>
                  <a href={cssDownload(brand)} download="brand-aps-2-palette.css">Download palette CSS</a>
                </div>
              </div>
              <aside className="bb-doc-stamp">
                <strong>Reading order</strong>
                <p>Service → deliverable → limits → evidence / review → next step</p>
                <p className="bb-meta">A design-system reference, not a government relationship or certification.</p>
              </aside>
            </div>
          </section>

          <section className="bb-section" id="aps2-direction">
            <div className="bb-section-head">
              <p className="bb-kicker">01 / Identity rationale</p>
              <h2>Make the work inspectable before asking for trust.</h2>
              <p>“Verifiable Systems” puts scrutiny and scope on the page. The firm’s voice is “we”; founder-specific history belongs in an About context, not in a service pitch.</p>
            </div>
            <dl className="bb-ledger">
              <div className="bb-ledger-row"><dt>Approach</dt><dd>Connect policy language to program operations and the people who have to use the resulting process.</dd></div>
              <div className="bb-ledger-row"><dt>Possible work</dt><dd>Map rules, write build-ready requirements, or prototype traceable rules and tools as appropriate to the question—not as a fixed service count.</dd></div>
              <div className="bb-ledger-row"><dt>Boundary</dt><dd>A prototype is illustrative, not production software or an official eligibility decision. People make program decisions.</dd></div>
            </dl>
          </section>

          <section className="bb-section" id="aps2-application">
            <div className="bb-section-head">
              <p className="bb-kicker">02 / Illustrative application</p>
              <h2>Proposal cover + scope note</h2>
              <p>This is a format specimen only—not a live proposal, engagement promise, client outcome or product screen.</p>
            </div>
            <div className="bb-proposal">
              <div className="bb-proposal-head">
                <div className="bb-proposal-mark"><img src={markUrl} alt="Applied Policy Systems cube mark" /><span>Applied Policy Systems LLC</span></div>
                <span className="bb-project-label">Illustrative proposal specimen</span>
              </div>
              <div className="bb-proposal-body">
                <div>
                  <p className="bb-kicker">Program question</p>
                  <h3>Where do written rules become hard to apply consistently?</h3>
                  <p>We can help make the current process, requirements and review questions visible before a team decides what to change or build.</p>
                  <ol className="bb-project-flow">
                    <li><strong>Clarify the rule</strong> Identify source material and unresolved interpretation.</li>
                    <li><strong>Map the operating path</strong> Surface roles, handoffs and information needs for review.</li>
                    <li><strong>Document a next artifact</strong> Agree what can be specified or prototyped and who must review it.</li>
                  </ol>
                </div>
                <aside className="bb-limit">
                  <strong>Limits stay visible</strong>
                  <p>Scope, source authority and decision ownership must be agreed for a real engagement.</p>
                  <p>A model-generated draft needs review. No system or official determination is implied.</p>
                </aside>
              </div>
            </div>
          </section>

          <section className="bb-section" id="aps2-system">
            <div className="bb-section-head">
              <p className="bb-kicker">03 / Visual system</p>
              <h2>A formal review ledger with a clear mark.</h2>
              <p>Deep cyan, cool neutrals and a restrained gold review marker echo the supplied APS/USWDS context while shifting the composition toward documentation and traceability. The existing custom mark is used byte-for-byte.</p>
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
                <div className="bb-type-sample"><p style={{ font: "700 1.55rem/1.25 'Merriweather Web', Georgia, serif" }}>A reviewable rule has a source and a boundary.</p><span className="bb-type-name">Display · {brand.typography.display}</span></div>
                <div className="bb-type-sample"><p style={{ font: "1rem/1.55 'Public Sans Web', sans-serif" }}>We describe the work, the decision owner and the review needed before anyone relies on a prototype.</p><span className="bb-type-name">Body · {brand.typography.body} · 16px minimum</span></div>
                <div className="bb-type-sample"><p style={{ font: "700 .9rem/1.4 'Public Sans Web', sans-serif", letterSpacing: ".05em" }}>SOURCE / SCOPE / REVIEW</p><span className="bb-type-name">Label · {brand.typography.mono}</span></div>
              </section>
            </div>
            <section className="bb-panel" style={{ marginTop: "1rem" }}>
              <h3>Compact contrast check</h3>
              <p className="bb-meta">Listed pairs only. Ratios use WCAG relative luminance; this is not a general WCAG compliance claim.</p>
              <table className="bb-contrast"><thead><tr><th scope="col">Context</th><th scope="col">Ratio</th><th scope="col">Reference</th></tr></thead><tbody><ContrastRows /></tbody></table>
            </section>
          </section>

          <section className="bb-section" id="aps2-voice">
            <div className="bb-section-head">
              <p className="bb-kicker">04 / Voice in use</p>
              <h2>Company voice; plain about what needs review.</h2>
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

          <section className="bb-section" id="aps2-standards">
            <div className="bb-section-head">
              <p className="bb-kicker">05 / Practical rules</p>
              <h2>Show scope and review as part of the identity.</h2>
              <p>Clients should be able to question the proposed work, see its limits and know the next conversation is about scope—not a promised outcome.</p>
            </div>
            <div className="bb-callout"><strong>Public/client experience standard:</strong> Explain who enters, what information is used, what the outcome means, how to get help or correct an error, and where responsibility hands off. If the verified scope is internal, state that honestly.</div>
            <details>
              <summary>Open proposed mark, graphic and accessibility rules</summary>
              <ul>{brand.guidance.map((rule) => <li key={rule}>{rule}</li>)}</ul>
              <p>Do not add unverified clear-space or minimum-size requirements. Proposed use here keeps the supplied mark intact, paired with readable text and sufficient surrounding space.</p>
            </details>
            <details>
              <summary>Open expert walkthrough questions (not participant research)</summary>
              <div className="bb-examples">
                <p><strong>Prospective client:</strong> Can I identify the deliverable, boundary, review path and next step?</p>
                <p><strong>Technical reviewer:</strong> Is a prototype clearly distinguished from production readiness and an official decision?</p>
                <p><strong>Public-program practitioner:</strong> Are applicant/taxpayer entry, help, correction and role handoffs accounted for—or explicitly out of known scope?</p>
              </div>
            </details>
          </section>
        </main>
        <footer className="bb-foot">
          <p><strong>Proposed direction only.</strong> The APS mark is retained exactly; USWDS is a design-system reference only, not government affiliation or certification. Source limits do not support new result figures or product capabilities.</p>
          <a href="#aps2-top">Back to board top ↑</a>
        </footer>
      </div>
    </article>
  );
}

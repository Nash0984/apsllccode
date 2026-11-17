import "./_group.css";
import tokensRaw from "./_tokens.json?raw";
import type { CSSProperties } from "react";

const tokens = JSON.parse(tokensRaw);
const brand = tokens.brands.portfolio;
const contrast = (a: string, b: string) => {
  const lum = (hex: string) => {
    const c = hex.replace("#", "").match(/.{2}/g)!.map((v) => parseInt(v, 16) / 255).map((v) => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
    return .2126 * c[0] + .7152 * c[1] + .0722 * c[2];
  };
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return ((hi + .05) / (lo + .05)).toFixed(2);
};
const cssDownload = () => {
  const vars = (obj: Record<string, string>) => Object.entries(obj).map(([k,v]) => `  --${k.replace(/[A-Z]/g, (m: string) => `-${m.toLowerCase()}`)}: ${v};`).join("\n");
  return `/* Proposed ${brand.reference} palette; use data-theme="dark" for the companion set. */\n:root {\n${vars(brand.colors)}\n${Object.entries(brand.neutralScale).map(([k,v])=>`  --neutral-${k}: ${v};`).join("\n")}\n  --font-display: "${brand.typography.display}";\n  --font-body: "${brand.typography.body}";\n  --font-mono: ${brand.typography.mono};\n}\n:root[data-theme="dark"] {\n${vars(brand.darkColors)}\n}\n`;
};
const palette = (set: Record<string, string>) => ({
  "--bg": set.background, "--fg": set.foreground, "--primary": set.primary,
  "--primary-fg": set.primaryForeground, "--secondary": set.secondary,
  "--accent": set.accent, "--muted": set.muted, "--border": set.border, "--focus": set.focus,
}) as CSSProperties;
const swatches = ["background","foreground","primary","primaryForeground","secondary","accent","muted","border","focus"] as const;

export default function PortfolioLeadership() {
  const css = cssDownload();
  return <article data-brand-board data-reference="BRAND-PORT-1" style={palette(brand.colors)}>
    <div className="bb-shell">
      <header className="bb-top" id="port1-top">
        <div className="bb-meta"><span>Identity study · Personal portfolio</span><span className="bb-proposed">Proposed direction 01</span></div>
        <div className="bb-intro-grid">
          <div><p className="bb-kicker">BRAND-PORT-1 / Public leadership</p><h1>{brand.voice.headline}</h1>
            <p className="bb-lede">A personal identity for the experienced public-service leader who also builds useful software: approachable, grounded, quietly confident.</p>
            <p>Leadership and practical outcomes lead. Engineering remains tangible in the same story—not a footnote and not a claim without evidence.</p>
            <nav className="bb-jump" aria-label="Board sections"><a href="#port1-palette">Color</a><a href="#port1-type">Type</a><a href="#port1-applications">Applications</a><a href="#port1-voice">Voice &amp; standards</a></nav>
          </div>
          <figure><img className="bb-portrait" src="/__mockup/images/graham-oneill.jpg" alt="Portrait of Graham O’Neill" /><figcaption className="bb-fontlabel">Human introduction · supplied portrait</figcaption></figure>
        </div>
      </header>
      <section className="bb-shared-thread" aria-labelledby="port1-shared-heading">
        <p className="bb-kicker">Shared foundation · proposed across both sites</p>
        <h2 id="port1-shared-heading">One body of work, two purposes.</h2>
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
      <section className="bb-section" id="port1-rationale"><p className="bb-kicker">The central idea</p><h2>Public work, made legible.</h2>
        <div className="bb-split"><div><h3>Why this direction</h3><p>Readers meet a leader who understands both program operations and the tools people encounter. Warm editorial typography signals reflection; an earthy green foundation keeps the tone grounded in public service.</p></div>
          <div><h3>Same foundation, different role</h3><p>This is Graham’s first-person account of contribution, judgment, and evidence. A hiring executive or collaborator should be able to follow the work to its sources, then choose a resume, writing, or conversation path.</p></div></div>
      </section>
      <section className="bb-section" id="port1-palette"><p className="bb-kicker">Role-based color</p><h2>Warm paper, field-green, measured clay.</h2>
        <p>Use paper as the reading surface, evergreen as the anchor, and clay for purposeful emphasis. Ochre is annotation—not body text. Selectable values are embedded directly in each swatch.</p>
        <div className="bb-swatchgrid">{swatches.map((key) => <div className="bb-swatch" key={key}><i style={{background:brand.colors[key]}}/><span>{key.replace(/[A-Z]/g," $&")} · {brand.colors[key]}</span></div>)}</div>
        <p className="bb-fontlabel">Neutral scale · surfaces to deep ink</p><div className="bb-scale">{Object.entries(brand.neutralScale).map(([step,color])=><span key={step} style={{background:color as string,color:Number(step)<500?"#26342f":"#fff"}}>{step}</span>)}</div>
        <div className="bb-pair"><div className="bb-sample"><p className="bb-kicker">Light identity</p><h3>{brand.name}</h3><p>Clear evidence belongs beside the work it explains.</p><a href="#port1-applications">Explore project notes</a></div><div className="bb-sample dark"><p className="bb-kicker" style={{color:"#f2c66d"}}>Dark identity · companion treatment</p><h3>Same voice, darker field.</h3><p>Reserve for a contained feature or footer; never hide essential context in decorative contrast.</p></div></div>
        <h3>Selected contrast checks</h3><p>Calculated ratios for these specified foreground/background pairs only. This is not a general WCAG conformance claim.</p>
        <div className="bb-tablewrap"><table><thead><tr><th>Use</th><th>Foreground / background</th><th>Ratio</th><th>Reference</th></tr></thead><tbody>{brand.pairings.map((p:any)=><tr key={p.use}><td>{p.use}</td><td>{p.foreground} / {p.background}</td><td>{contrast(p.foreground,p.background)}:1</td><td>{p.minimum}:1 target</td></tr>)}</tbody></table></div>
      </section>
      <section className="bb-section" id="port1-type"><p className="bb-kicker">Typography specimens</p><h2>Editorial voice, practical reading.</h2>
        <div className="bb-specimen"><span className="bb-fontlabel">Display · Source Serif 4 · 42 / 48</span><div className="bb-serif" style={{fontSize:"clamp(2rem,5vw,3.1rem)"}}>Decisions start with people.</div></div>
        <div className="bb-specimen"><span className="bb-fontlabel">Body · Source Sans 3 · 18 / 28</span><p className="bb-lede">I connect policy, operations, and technology so public services are easier to use and easier to run.</p></div>
        <div className="bb-specimen"><span className="bb-fontlabel">Caption / metadata · Source Sans 3 · 14 / 20</span><p className="bb-fontlabel">PROJECT NOTE · ROLE, PERIOD, SOURCE, AND LIMITS STAY TOGETHER</p></div>
        <div className="bb-specimen"><span className="bb-fontlabel">Technical label · system monospace</span><code>source → contribution → evidence → next step</code></div>
      </section>
      <section className="bb-section" id="port1-applications"><p className="bb-kicker">Illustrative application · not a live page</p><h2>Project sheet / proposal insert</h2>
        <div className="bb-doc"><div className="bb-dochead"><div><span className="bb-doclabel">Selected work · illustrative layout</span><h3>From program intent to usable tools</h3></div><span className="bb-doclabel">01 / Field note</span></div>
          <div className="bb-docgrid"><div><h3>What I brought</h3><p>I connect public-program leadership with hands-on software work. A project account should say what I owned, what partners contributed, and where the source record can be checked.</p><h3>How to read the evidence</h3><p>Each case begins with the service context, then my role and the work product. Evidence and attribution sit next to any reported outcome; no unsupported result figures are added here.</p></div>
            <aside><p className="bb-doclabel">Reading sequence</p><ol className="bb-rulelist"><li>Contribution</li><li>Inspect the evidence</li><li>Read the limits</li><li>Choose a next step</li></ol><a className="bb-button" href="#port1-voice">Read the project notes</a></aside></div></div>
        <div className="bb-split" style={{marginTop:24}}><div className="bb-ui"><p className="bb-kicker">Component specimen · source cue</p><h3>Evidence near the claim</h3><p>Role, source, and context appear together so a reader can assess what the evidence supports.</p><a href="#port1-rationale">View contribution and context</a></div>
          <div className="bb-ui"><p className="bb-kicker">Component specimen · empty state</p><h3>No matching work</h3><p>No projects match this view yet. Clear the filters to see the full record.</p><a className="bb-button alt" href="#port1-top">Return to board overview</a></div></div>
      </section>
      <section className="bb-section" id="port1-voice"><p className="bb-kicker">Writing examples · proposed use</p><h2>Direct, personal, accountable.</h2>
        <div className="bb-copygrid">{Object.entries({Headline:brand.voice.headline,Welcome:brand.voice.welcome,Error:brand.voice.error,"Empty state":brand.voice.empty,"Call to action":brand.voice.cta}).map(([label,text])=><div className="bb-copy" key={label}><strong>{label} · first person</strong>{text as string}</div>)}</div>
        <details><summary>Reading order and future software presentation</summary><p>Help a personal-portfolio reader understand Graham’s contribution, inspect evidence and find a proportionate next step. Any future software explanation must identify actual public/applicant/taxpayer entry, inputs, outcome, help and correction, and role handoffs—or clearly identify internal-only scope. No software is being demonstrated by this identity board.</p></details>
        <details><summary>Practical visual and accessibility rules</summary><ul className="bb-rulelist">{brand.guidance.map((line:string)=><li key={line}>{line}</li>)}<li>Use visible keyboard focus, semantic reading order, descriptive links, at least 16px body text, and a single-column composition on narrow screens.</li></ul></details>
      </section>
      <section className="bb-section"><p className="bb-kicker">Use the source tokens</p><h2>Portable palette files</h2><p>Downloads are generated from this board’s shared proposed token source; this static page does not need an API.</p>
        <div className="bb-jump"><a className="bb-download" download="brand-port-1-tokens.json" href={`data:application/json;charset=utf-8,${encodeURIComponent(tokensRaw)}`}>Download JSON tokens</a><a className="bb-download" download="brand-port-1-palette.css" href={`data:text/css;charset=utf-8,${encodeURIComponent(css)}`}>Download CSS palette</a><a href="#port1-top">Back to beginning ↑</a></div>
      </section>
      <footer className="bb-foot">Proposed identity study · BRAND-PORT-1 · Source limits: approved website voice, supplied local styling and assets. Not a production website or software demo.</footer>
    </div>
  </article>;
}

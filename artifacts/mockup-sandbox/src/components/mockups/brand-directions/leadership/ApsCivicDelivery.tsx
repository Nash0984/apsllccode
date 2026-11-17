import "./_group.css";
import tokensRaw from "./_tokens.json?raw";
import type { CSSProperties } from "react";

const tokens = JSON.parse(tokensRaw);
const brand = tokens.brands.aps;
const contrast = (a:string,b:string) => {
  const lum=(hex:string)=>{const c=hex.replace("#","").match(/.{2}/g)!.map(v=>parseInt(v,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]};
  const [hi,lo]=[lum(a),lum(b)].sort((x,y)=>y-x);return ((hi+.05)/(lo+.05)).toFixed(2);
};
const vars=(obj:Record<string,string>)=>Object.entries(obj).map(([k,v])=>`  --${k.replace(/[A-Z]/g,(m:string)=>`-${m.toLowerCase()}`)}: ${v};`).join("\n");
const css=`/* Proposed ${brand.reference} palette; use data-theme="dark" for the companion set. */\n:root {\n${vars(brand.colors)}\n${Object.entries(brand.neutralScale).map(([k,v])=>`  --neutral-${k}: ${v};`).join("\n")}\n  --font-display: "${brand.typography.display}";\n  --font-body: "${brand.typography.body}";\n  --font-mono: ${brand.typography.mono};\n}\n:root[data-theme="dark"] {\n${vars(brand.darkColors)}\n}\n`;
const style=(set:Record<string,string>)=>({"--bg":set.background,"--fg":set.foreground,"--primary":set.primary,"--primary-fg":set.primaryForeground,"--secondary":set.secondary,"--accent":set.accent,"--muted":set.muted,"--border":set.border,"--focus":set.focus}) as CSSProperties;
const roles=["background","foreground","primary","primaryForeground","secondary","accent","muted","border","focus"] as const;

export default function ApsCivicDelivery() {
  return <article data-brand-board data-reference="BRAND-APS-1" className="is-aps" style={style(brand.colors)}>
    <div className="bb-shell">
      <header className="bb-top" id="aps1-start">
        <div className="bb-meta"><span>Identity study · Applied Policy Systems LLC</span><span className="bb-proposed">Proposed direction 01</span></div>
        <div className="bb-intro-grid">
          <div><p className="bb-kicker">BRAND-APS-1 / Civic delivery</p><h1>{brand.voice.headline}</h1>
            <p className="bb-lede">A capable, accountable collaborator turning policy questions into work public-program teams can examine, use, and maintain.</p>
            <p>Clarity about deliverables and limits is part of the service—not fine print after a promise.</p>
            <nav className="bb-jump" aria-label="Board sections"><a href="#aps1-idea">Position</a><a href="#aps1-palette">Palette</a><a href="#aps1-type">Type</a><a href="#aps1-specimens">Applications</a><a href="#aps1-voice">Voice</a></nav>
          </div>
          <div className="bb-ui"><div className="bb-mark-row"><img className="bb-mark" src="/__mockup/images/aps-cube.svg" alt="Applied Policy Systems custom cube mark" /><span>Applied Policy<br/>Systems LLC</span></div><p className="bb-fontlabel">Exact existing custom mark · paired with readable wordmark</p><p>Mark stays intact; do not redraw, crop, distort, or add text inside it.</p></div>
        </div>
      </header>
      <section className="bb-shared-thread" aria-labelledby="aps1-shared-heading">
        <p className="bb-kicker">Shared foundation · proposed across both sites</p>
        <h2 id="aps1-shared-heading">One body of work, two purposes.</h2>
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
      <section className="bb-section" id="aps1-idea"><p className="bb-kicker">Position before decoration</p><h2>Make the public program practical.</h2>
        <div className="bb-split"><div><h3>What prospects need to know</h3><p>We help connect policy to program operations, write build-ready requirements, and prototype traceable rules and tools. Those are flexible themes—not a fixed service count or universal promise.</p></div>
          <div><h3>Where trust comes from</h3><p>Show the client problem, possible work product, assumptions and boundaries, then the next conversation. Attribute prior career evidence to the founder’s earlier work rather than implying it was an LLC engagement.</p></div></div>
        <details><summary>How the firm relates to Graham’s portfolio</summary><p>APS uses “we” for the firm’s approach and services. The portfolio uses “I” for Graham’s own work and judgment. Both reflect the same underlying expertise; audience, attribution, and purpose differ.</p></details>
      </section>
      <section className="bb-section" id="aps1-palette"><p className="bb-kicker">Role-based color system</p><h2>Civic evergreen with a copper signal.</h2>
        <p>Green-blue carries dependable service structure; mineral neutrals keep documents readable. Copper marks a prompt or key detail, not a large field of body text. The palette retains a recognizable civic character without claiming government status.</p>
        <div className="bb-swatchgrid">{roles.map((r)=><div className="bb-swatch" key={r}><i style={{background:brand.colors[r]}}/><span>{r.replace(/[A-Z]/g," $&")} · {brand.colors[r]}</span></div>)}</div>
        <p className="bb-fontlabel">Neutral scale · mist to deep slate</p><div className="bb-scale">{Object.entries(brand.neutralScale).map(([step,color])=><span key={step} style={{background:color as string,color:Number(step)<500?"#1e3438":"#fff"}}>{step}</span>)}</div>
        <div className="bb-pair"><div className="bb-sample"><div className="bb-mark-row"><img className="bb-mark" src="/__mockup/images/aps-cube.svg" alt="" /><strong>Applied Policy Systems LLC</strong></div><p>Light mark treatment · preserve the exact source artwork and surrounding clear space.</p><a href="#aps1-specimens">See the delivery brief</a></div>
          <div className="bb-sample dark" style={{background:"#1e302f",borderColor:"#718580"}}><div className="bb-mark-row"><img className="bb-mark" src="/__mockup/images/aps-cube.svg" alt="" /><strong>Applied Policy Systems LLC</strong></div><p>Dark identity specimen · white wordmark and source mark remain individually legible.</p></div></div>
        <h3>Selected contrast checks</h3><p>Calculated ratios for these specified foreground/background pairs only. Not a blanket WCAG claim.</p>
        <div className="bb-tablewrap"><table><thead><tr><th>Use</th><th>Foreground / background</th><th>Ratio</th><th>Reference</th></tr></thead><tbody>{brand.pairings.map((p:any)=><tr key={p.use}><td>{p.use}</td><td>{p.foreground} / {p.background}</td><td>{contrast(p.foreground,p.background)}:1</td><td>{p.minimum}:1 target</td></tr>)}</tbody></table></div>
      </section>
      <section className="bb-section" id="aps1-type"><p className="bb-kicker">Type system</p><h2>Public information, with enough character.</h2>
        <div className="bb-specimen"><span className="bb-fontlabel">Display · Merriweather Web · bold</span><div className="bb-serif" style={{fontSize:"clamp(2rem,5vw,3rem)"}}>Policy, translated into work.</div></div>
        <div className="bb-specimen"><span className="bb-fontlabel">Body · Public Sans Web · 17 / 26</span><p className="bb-lede">We help program teams see how rules, operations, and people’s service experience connect.</p></div>
        <div className="bb-specimen"><span className="bb-fontlabel">Caption · Public Sans Web · 14 / 20</span><p className="bb-fontlabel">SCOPE NOTE · ILLUSTRATIVE EXAMPLE · HUMAN REVIEW REQUIRED</p></div>
        <div className="bb-specimen"><span className="bb-fontlabel">Technical annotation · system monospace</span><code>question → requirements → reviewable prototype</code></div>
      </section>
      <section className="bb-section" id="aps1-specimens"><p className="bb-kicker">Illustrative application · not a live page or product</p><h2>Engagement brief / proposal cover</h2>
        <div className="bb-doc"><div className="bb-dochead"><div className="bb-mark-row"><img className="bb-mark" src="/__mockup/images/aps-cube.svg" alt="" /><span>Applied Policy<br/>Systems LLC</span></div><span className="bb-doclabel">Illustrative engagement note<br/>01 / proposed format</span></div>
          <h3>Clarify the path from policy to operations</h3><p className="bb-lede">A working outline for a public-program team assessing where rules, tools, and service experience meet.</p>
          <div className="bb-docgrid"><div><h3>Possible work product</h3><ul className="bb-rulelist"><li>A map of policy questions and operational handoffs.</li><li>Build-ready requirements tied to the team’s confirmed needs.</li><li>A small, traceable prototype where useful, clearly labeled as illustrative.</li></ul></div>
            <aside className="bb-alert"><h3>Boundaries to make explicit</h3><p>Scope, data, assumptions, decision authority, review responsibilities, and what remains outside the engagement are agreed with the client. A prototype is not a production service or official eligibility determination.</p><a className="bb-button" href="#aps1-voice">See proposed CTA language</a></aside></div></div>
        <div className="bb-split" style={{marginTop:24}}><div className="bb-ui"><p className="bb-kicker">Component / status and scope</p><h3>Illustrative material</h3><p>This example uses no program data. Model-generated drafts require review; people make program decisions.</p><span className="bb-proposed">Sample / fabricated data only</span></div>
          <div className="bb-ui"><p className="bb-kicker">Component / empty collection</p><h3>No materials listed</h3><p>There are no materials in this collection yet. Ask us what documentation is available.</p><a className="bb-button alt" href="#aps1-voice">Ask about available documentation</a></div></div>
      </section>
      <section className="bb-section" id="aps1-voice"><p className="bb-kicker">Writing examples · company voice</p><h2>Capable, specific, measured.</h2>
        <div className="bb-copygrid">{Object.entries({Headline:brand.voice.headline,Welcome:brand.voice.welcome,Error:brand.voice.error,"Empty state":brand.voice.empty,"Call to action":brand.voice.cta}).map(([label,text])=><div className="bb-copy" key={label}><strong>{label} · company “we”</strong>{text as string}</div>)}</div>
        <details><summary>Client reading order and future software standards</summary><p>Help a prospective client understand the service, possible deliverable, engagement limits, and next step. No new capabilities or outcomes are claimed here. Future software presentation must show actual public/applicant/taxpayer entry, inputs, outcome, help and correction paths, and role handoffs—or honestly identify internal scope.</p></details>
        <details><summary>USWDS alignment and practical logo rules</summary><ul className="bb-rulelist"><li>Use USWDS as a reference for familiar, accessible public-service patterns; this board does not imply government affiliation, certification, or full USWDS adoption.</li><li>Use the exact existing APS SVG mark beside the readable “Applied Policy Systems LLC” wordmark. Proposed spacing and scale are design guidance only; no strict source-approved measurements were found.</li><li>Do not recolor, crop, distort, redraw, rotate, or place words over the mark. Check its contrast in every actual setting.</li><li>Use labels as well as color for statuses, visible keyboard focus, semantic headings, descriptive links and native disclosures. Maintain at least 16px body text.</li>{brand.guidance.map((g:string)=><li key={g}>{g}</li>)}</ul></details>
      </section>
      <section className="bb-section"><p className="bb-kicker">Portable palette files</p><h2>Tokens and CSS, ready to inspect</h2><p>Both downloads are generated from the shared proposed token source and work directly from this static board.</p>
        <div className="bb-jump"><a className="bb-download" download="brand-aps-1-tokens.json" href={`data:application/json;charset=utf-8,${encodeURIComponent(tokensRaw)}`}>Download JSON tokens</a><a className="bb-download" download="brand-aps-1-palette.css" href={`data:text/css;charset=utf-8,${encodeURIComponent(css)}`}>Download CSS palette</a><a href="#aps1-start">Back to beginning ↑</a></div>
      </section>
      <footer className="bb-foot">Proposed identity study · BRAND-APS-1 · No live service, government affiliation, certification, client outcome, or software capability is implied.</footer>
    </div>
  </article>;
}

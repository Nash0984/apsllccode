// src/components/mockups/site-review/_group.css
var style = document.createElement("style");
style.textContent = `/* Scoped copies of the two source sites' page styles. */
@font-face {
  font-family: "Source Sans 3";
  src: url("/__mockup/images/source-sans-3-v20-latin.woff2") format("woff2");
  font-weight: 400 700;
  font-display: swap;
}
@font-face {
  font-family: "Source Serif 4";
  src: url("/__mockup/images/source-serif-4-v15-latin.woff2") format("woff2");
  font-weight: 600;
  font-display: swap;
}
@font-face {
  font-family: "Source Serif 4";
  src: url("/__mockup/images/source-serif-4-v15-italic-latin.woff2") format("woff2");
  font-weight: 600;
  font-style: italic;
  font-display: swap;
}
@font-face {
  font-family: "Public Sans Web";
  src: url("/__mockup/images/aps-public-sans-regular.woff2") format("woff2");
  font-weight: 400;
  font-display: swap;
}
@font-face {
  font-family: "Public Sans Web";
  src: url("/__mockup/images/aps-public-sans-bold.woff2") format("woff2");
  font-weight: 700;
  font-display: swap;
}
@font-face {
  font-family: "Merriweather Web";
  src: url("/__mockup/images/aps-merriweather-regular.woff2") format("woff2");
  font-weight: 400;
  font-display: swap;
}
@font-face {
  font-family: "Merriweather Web";
  src: url("/__mockup/images/aps-merriweather-bold.woff2") format("woff2");
  font-weight: 700;
  font-display: swap;
}

.portfolio-preview,
.portfolio-preview *,
.portfolio-preview *::before,
.portfolio-preview *::after,
.aps-preview,
.aps-preview *,
.aps-preview *::before,
.aps-preview *::after { box-sizing: border-box; }

.portfolio-preview {
  --bg: #f6f1e8;
  --surface: #fffdf8;
  --surface-2: #eee6d9;
  --text: #27241f;
  --muted: #5e554b;
  --rule: #d9cfbf;
  --accent: #963c22;
  --link: #843319;
  --focus: #205b48;
  --rust: #963c22;
  --green: #2e5e4e;
  --ochre: #775000;
  --plum: #683c66;
  --highlight: #efd6b2;
  --serif: "Source Serif 4", Georgia, serif;
  --sans: "Source Sans 3", "Segoe UI", system-ui, sans-serif;
  color: var(--text);
  background: var(--bg);
  font: 1.125rem/1.58 var(--sans);
  color-scheme: light;
}
.portfolio-preview html { scroll-behavior: smooth; }
.portfolio-preview button,
.portfolio-preview input { font: inherit; }
.portfolio-preview img { display: block; max-width: 100%; height: auto; }
.portfolio-preview a { color: var(--link); text-decoration-thickness: 1px; text-underline-offset: .2em; }
.portfolio-preview a:hover { text-decoration-thickness: 2px; }
.portfolio-preview :focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; border-radius: 3px; }
.portfolio-preview ::selection { background: var(--highlight); color: var(--text); }
.portfolio-preview .wrap { width: min(100% - 2rem, 70rem); margin-inline: auto; }
.portfolio-preview .skip-link { position: absolute; z-index: 20; top: -5rem; left: 1rem; padding: .7rem 1rem; color: var(--surface); background: var(--accent); border-radius: 0 0 6px 6px; }
.portfolio-preview .skip-link:focus { top: 0; }
.portfolio-preview .site-header { position: sticky; top: 0; z-index: 10; border-top: 4px solid var(--accent); border-bottom: 1px solid var(--rule); background: var(--bg); }
.portfolio-preview .header-row { min-height: 4.5rem; display: flex; align-items: center; justify-content: space-between; gap: 1rem; }
.portfolio-preview .site-name { display: inline-flex; align-items: center; gap: .65rem; color: var(--text); text-decoration: none; font: 600 1.35rem/1 var(--serif); white-space: nowrap; }
.portfolio-preview .mark { width: 2rem; height: 2rem; display: grid; place-items: center; color: var(--surface); background: var(--accent); border-radius: 50%; font: 600 .9rem var(--serif); }
.portfolio-preview .site-nav ul { display: flex; gap: .3rem; list-style: none; margin: 0; padding: 0; }
.portfolio-preview .site-nav a { min-height: 2.75rem; padding: .5rem .8rem; display: flex; align-items: center; border-bottom: 2px solid transparent; color: var(--text); text-decoration: none; font-size: 1rem; }
.portfolio-preview .site-nav a:hover,
.portfolio-preview .site-nav [aria-current="page"] { border-bottom-color: var(--accent); }
.portfolio-preview .site-nav [aria-current="page"] { font-weight: 700; }
.portfolio-preview .menu-toggle { display: none; min-width: 2.75rem; min-height: 2.75rem; align-items: center; justify-content: center; gap: .5rem; border: 1px solid var(--rule); border-radius: 999px; padding: .45rem .8rem; background: var(--surface); color: var(--text); cursor: pointer; }
.portfolio-preview .menu-bars { width: 1rem; height: 1rem; display: inline-block; position: relative; border-top: 2px solid currentColor; border-bottom: 2px solid currentColor; }
.portfolio-preview .menu-bars::after { content: ""; position: absolute; left: 0; right: 0; top: 5px; border-top: 2px solid currentColor; }
.portfolio-preview .menu-bars[data-open="true"] { border-color: transparent; }
.portfolio-preview .menu-bars[data-open="true"]::after { top: 5px; transform: rotate(45deg); box-shadow: 0 0 0 1px var(--bg); }
.portfolio-preview .menu-bars[data-open="true"]::before { content: ""; position: absolute; left: 0; right: 0; top: 5px; border-top: 2px solid currentColor; transform: rotate(-45deg); }
.portfolio-preview main { min-height: 65vh; padding: 2.5rem 0 5rem; }
.portfolio-preview h1,
.portfolio-preview h2,
.portfolio-preview h3 { font-family: var(--serif); font-weight: 600; line-height: 1.13; letter-spacing: -.018em; }
.portfolio-preview h1 { margin: 0 0 1rem; font-size: clamp(2.5rem, 6.5vw, 4.8rem); }
.portfolio-preview h2 { margin: 3rem 0 1.35rem; font-size: clamp(1.8rem, 4vw, 2.45rem); }
.portfolio-preview h3 { margin: 1.5rem 0 .5rem; font-size: 1.35rem; }
.portfolio-preview p,
.portfolio-preview li { max-width: 68ch; }
.portfolio-preview .eyebrow { margin: 0 0 .7rem; color: var(--accent); font-size: .95rem; font-weight: 700; letter-spacing: .07em; text-transform: uppercase; }
.portfolio-preview .lede { font-size: clamp(1.15rem, 2vw, 1.35rem); line-height: 1.55; }
.portfolio-preview .meta,
.portfolio-preview .muted { color: var(--muted); }
.portfolio-preview .page-head { margin: 0 0 2.2rem; padding: 0 0 1.6rem; border-bottom: 1px solid var(--rule); }
.portfolio-preview .page-head .lede { max-width: 62ch; margin-bottom: 0; }
.portfolio-preview .actions { display: flex; flex-wrap: wrap; gap: .75rem; margin: 1.5rem 0; }
.portfolio-preview .button { display: inline-flex; min-height: 2.9rem; align-items: center; justify-content: center; gap: .55rem; border: 2px solid var(--accent); border-radius: 999px; padding: .55rem 1.1rem; color: var(--surface); background: var(--accent); text-decoration: none; font-weight: 700; line-height: 1.25; cursor: pointer; transition: transform .18s ease, background-color .18s ease; }
.portfolio-preview .button:hover { color: var(--surface); background: #7e3019; transform: translateY(-2px); }
.portfolio-preview .button.secondary { color: var(--link); background: transparent; }
.portfolio-preview .button.secondary:hover { color: var(--link); background: var(--surface-2); }
.portfolio-preview .button.ghost { color: var(--text); border-color: var(--rule); background: var(--surface); }
.portfolio-preview .btn-arrow { transition: transform .18s ease; }
.portfolio-preview .button:hover .btn-arrow { transform: translateX(3px); }
.portfolio-preview .sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }
.portfolio-preview .hero { display: grid; grid-template-columns: minmax(0, 1fr) minmax(15rem, 21rem); align-items: center; gap: clamp(2rem, 7vw, 6rem); padding: 2.3rem 0 3rem; }
.portfolio-preview .hero h1 { max-width: 13ch; font-size: clamp(3rem, 7vw, 5.35rem); line-height: 1.02; }
.portfolio-preview .hero h1 em { font-weight: 600; background: linear-gradient(transparent 65%, var(--highlight) 65%); padding-inline: .035em; }
.portfolio-preview .hero .lede { max-width: 58ch; margin: 0 0 1.4rem; }
.portfolio-preview .hero-software { max-width: 52ch; margin: 0 0 1.25rem; padding-left: .9rem; border-left: 3px solid var(--green); font-size: 1.08rem; line-height: 1.45; }
.portfolio-preview .audience { margin: 1.4rem 0; }
.portfolio-preview .audience-label { display: block; margin-bottom: .55rem; font-size: .95rem; font-weight: 700; }
.portfolio-preview .audience-chips { display: flex; flex-wrap: wrap; gap: .45rem; }
.portfolio-preview .chip { border: 1px solid var(--rule); border-radius: 999px; padding: .25rem .75rem; background: var(--surface); color: var(--muted); font-size: .94rem; }
.portfolio-preview .hero-portrait { position: relative; justify-self: center; width: min(100%, 21rem); padding: .7rem; }
.portfolio-preview .portrait-frame { position: relative; padding: .65rem; background: var(--surface); border: 1px solid var(--rule); border-radius: 48% 48% 10px 10px; box-shadow: 18px 18px 0 var(--surface-2); }
.portfolio-preview .portrait-frame img { width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 48% 48% 6px 6px; }
.portfolio-preview .bridge { display: flex; align-items: center; justify-content: center; gap: .5rem; margin: 1.5rem 0 0; color: var(--muted); font-size: .92rem; font-weight: 700; }
.portfolio-preview .bridge-line { width: 4rem; fill: none; stroke: var(--accent); stroke-width: 2; }
.portfolio-preview .band { margin: 2rem -1rem 3rem; padding: clamp(1.5rem, 4vw, 3rem); background: var(--surface-2); border-radius: 9px; }
.portfolio-preview .band h2 { margin: 0 0 1.4rem; }
.portfolio-preview .stats { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; list-style: none; margin: 0; padding: 0; }
.portfolio-preview .stat { display: flex; flex-direction: column; gap: .55rem; max-width: none; min-height: 14rem; padding: 1.4rem; background: var(--surface); border: 1px solid var(--rule); border-top: 4px solid var(--case-accent, var(--accent)); border-radius: 9px; }
.portfolio-preview .num { color: var(--case-accent, var(--accent)); font: 600 2.6rem/1.05 var(--serif); }
.portfolio-preview .stat .label { font-size: 1rem; line-height: 1.45; }
.portfolio-preview .stat-source { display: inline-flex; min-height: 2.75rem; align-items: center; gap: .25rem; margin-top: auto; padding-top: .4rem; font-size: .98rem; }
.portfolio-preview .credential { margin: 1.5rem 0 0; padding: .3rem 0 .3rem 1rem; border-left: 3px solid var(--green); font: 600 1.15rem/1.45 var(--serif); }
.portfolio-preview .accent-rust { --case-accent: var(--rust); }
.portfolio-preview .accent-green { --case-accent: var(--green); }
.portfolio-preview .accent-ochre { --case-accent: var(--ochre); }
.portfolio-preview .accent-plum { --case-accent: var(--plum); }
.portfolio-preview .strengths { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; margin: 0; padding: 0; list-style: none; }
.portfolio-preview .strength { max-width: none; position: relative; padding: 1.55rem 1.4rem 1.5rem 4rem; border: 1px solid var(--rule); border-radius: 9px; background: var(--surface); }
.portfolio-preview .strength-n { position: absolute; top: 1.5rem; left: 1.35rem; color: var(--accent); font: 600 1.4rem/1 var(--serif); }
.portfolio-preview .strength h3 { margin: 0 0 .55rem; font-size: 1.35rem; }
.portfolio-preview .strength p { margin: 0; font-size: 1.04rem; }
.portfolio-preview .cta { margin-top: 3rem; padding: 1.6rem 1.7rem; border: 1px solid var(--rule); border-left: 6px solid var(--accent); border-radius: 9px; background: var(--surface); }
.portfolio-preview .cta h2 { margin: 0; }
.portfolio-preview .cta .actions { margin-bottom: 0; }
.portfolio-preview .case-browser-title { margin: 2rem 0 1rem; }
.portfolio-preview .browser-controls { display: grid; grid-template-columns: minmax(0, 1.6fr) minmax(15rem, .9fr); gap: 1rem; align-items: end; }
.portfolio-preview .case-filters { min-width: 0; margin: 0; padding: 1rem; border: 1px solid var(--rule); border-radius: 9px; background: var(--surface); }
.portfolio-preview .case-filters legend { padding: 0 .35rem; font-weight: 700; }
.portfolio-preview .case-filter-hint { margin: 0 0 .75rem; color: var(--muted); font-size: .96rem; }
.portfolio-preview .case-filter-buttons { display: flex; flex-wrap: wrap; gap: .45rem; }
.portfolio-preview .case-filter { display: inline-flex; min-height: 2.75rem; align-items: center; gap: .5rem; padding: .4rem .75rem; border: 1px solid var(--rule); border-radius: 999px; background: var(--surface); font-size: .95rem; cursor: pointer; }
.portfolio-preview .case-filter:has(input:checked) { color: var(--surface); background: var(--accent); border-color: var(--accent); }
.portfolio-preview .case-filter input { width: 1rem; height: 1rem; margin: 0; accent-color: var(--accent); }
.portfolio-preview .case-filter .count { font-size: .82rem; opacity: .8; }
.portfolio-preview .case-filter:focus-within { outline: 3px solid var(--focus); outline-offset: 3px; }
.portfolio-preview .search { min-width: 0; }
.portfolio-preview .search > label { display: block; margin: 0 0 .45rem; font-size: .95rem; font-weight: 700; }
.portfolio-preview .search-box { display: flex; min-height: 3.1rem; align-items: center; gap: .55rem; padding: 0 .8rem; border: 1px solid var(--rule); border-radius: 9px; background: var(--surface); color: var(--muted); }
.portfolio-preview .search-box input { width: 100%; min-width: 0; border: 0; outline: 0; color: var(--text); background: transparent; font-size: 1rem; }
.portfolio-preview .search-box input:focus-visible { outline: 0; }
.portfolio-preview .search-box:focus-within { outline: 3px solid var(--focus); outline-offset: 2px; }
.portfolio-preview .search-clear { display: grid; width: 2.75rem; height: 2.75rem; flex: 0 0 auto; place-items: center; border: 0; border-radius: 50%; background: transparent; color: var(--text); cursor: pointer; }
.portfolio-preview .result-count { margin: 1rem 0; color: var(--muted); font-size: .98rem; }
.portfolio-preview .cases { display: grid; gap: 1rem; list-style: none; margin: 0; padding: 0; }
.portfolio-preview .case { max-width: none; overflow: hidden; border: 1px solid var(--rule); border-left: 6px solid var(--case-accent, var(--accent)); border-radius: 9px; background: var(--surface); }
.portfolio-preview .case article { padding: clamp(1.1rem, 3vw, 1.8rem); }
.portfolio-preview .case-top { display: flex; gap: 1rem; }
.portfolio-preview .case-index { flex: 0 0 auto; padding-top: .2rem; color: var(--case-accent, var(--accent)); font: 600 1.1rem var(--serif); }
.portfolio-preview .case-main { min-width: 0; flex: 1; }
.portfolio-preview .case-kicker { margin: 0 0 .45rem; color: var(--muted); font-size: .96rem; font-weight: 700; }
.portfolio-preview .case h2 { margin: 0 0 .85rem; font-size: clamp(1.55rem, 3.5vw, 2rem); }
.portfolio-preview .case-figure { display: flex; flex-wrap: wrap; align-items: baseline; gap: .3rem .75rem; max-width: none; margin: 0 0 .8rem; padding: .85rem 1rem; border-radius: 6px; background: var(--surface-2); }
.portfolio-preview .case-figure .num { font-size: clamp(1.8rem, 4.5vw, 2.45rem); }
.portfolio-preview .figure-label { font-weight: 600; line-height: 1.4; }
.portfolio-preview .case-tags { display: flex; flex-wrap: wrap; gap: .4rem; margin: .8rem 0 0; padding: 0; list-style: none; }
.portfolio-preview .case-tags li { max-width: none; padding: .18rem .6rem; border: 1px solid var(--rule); border-radius: 999px; color: var(--muted); font-size: .82rem; }
.portfolio-preview .case-toggle { display: inline-flex; min-height: 2.75rem; align-items: center; gap: .5rem; margin: 1rem 0 .1rem; padding: .4rem .75rem; border: 1px solid var(--rule); border-radius: 999px; background: var(--surface); color: var(--link); font-size: .96rem; font-weight: 700; cursor: pointer; }
.portfolio-preview .case-toggle-icon { transition: transform .2s ease; }
.portfolio-preview .case.is-open .case-toggle-icon { transform: rotate(45deg); }
.portfolio-preview .case-details { margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--rule); }
.portfolio-preview .case-details[hidden] { display: none; }
.portfolio-preview .case-cols { display: grid; grid-template-columns: 1fr 1fr; gap: .75rem 2rem; }
.portfolio-preview .case-cols section { min-width: 0; }
.portfolio-preview .case-cols section:first-child { grid-column: 1 / -1; }
.portfolio-preview .case-cols h3 { margin: .35rem 0 .25rem; font: 700 1rem var(--sans); letter-spacing: 0; }
.portfolio-preview .case-cols p,
.portfolio-preview .case-cols ul { margin: 0; }
.portfolio-preview .case-cols ul { padding-left: 1.3rem; }
.portfolio-preview .case-cols li + li { margin-top: .3rem; }
.portfolio-preview .case-source { max-width: none; margin: 1rem 0 0; padding-top: .85rem; border-top: 1px solid var(--rule); color: var(--muted); font-size: .96rem; }
.portfolio-preview .ext { vertical-align: -.2em; margin-left: .15rem; }
.portfolio-preview mark { padding: 0 .08em; background: var(--highlight); color: var(--text); }
.portfolio-preview .empty { display: grid; justify-items: start; gap: .35rem; padding: 1.6rem; border: 1px dashed var(--rule); border-radius: 9px; background: var(--surface); }
.portfolio-preview .empty p { margin: 0; }
.portfolio-preview .empty-title { font: 600 1.45rem var(--serif); }
.portfolio-preview .empty .button { margin-top: .8rem; }
.portfolio-preview .more { margin-top: 3rem; }
.portfolio-preview .more h2 { margin-bottom: 1rem; }
.portfolio-preview .more-list { display: grid; gap: .75rem; margin: 0; padding: 0 0 0 1.4rem; }
.portfolio-preview .more-list li { padding-left: .2rem; }
.portfolio-preview .site-footer { padding: 2rem 0 3rem; border-top: 1px solid var(--rule); color: var(--muted); font-size: 1rem; }
.portfolio-preview .footer-grid { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: .5rem 2rem; }
.portfolio-preview .site-footer p { margin: .2rem 0; }
.portfolio-preview .footer-line { color: var(--text); font: 600 1.08rem var(--serif); }
.portfolio-preview .footer-links { display: flex; flex-wrap: wrap; gap: .5rem 1rem; grid-row: span 2; list-style: none; margin: 0; padding: 0; }
.portfolio-preview .footer-links a { display: inline-flex; min-height: 2.75rem; align-items: center; }
.portfolio-preview .footer-note { font-size: .9rem; }
.portfolio-preview .stagger { animation: portfolio-stagger .65s both; animation-delay: calc(var(--d, 0) * 90ms); }
@keyframes portfolio-stagger { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }

/* APS uses the production page's USWDS theme colors, typography and grid proportions. */
.aps-preview {
  --aps-teal: #00687d;
  --aps-teal-dark: #0b4778;
  --aps-ink: #112f4e;
  --aps-gold: #ffbe2e;
  --aps-mist: #e7f6f8;
  color: #1b1b1b;
  background: #fff;
  font: 1rem/1.5 "Public Sans Web", "Helvetica Neue", Arial, sans-serif;
}
.aps-preview a { color: #005ea2; }
.aps-preview a:focus-visible,
.aps-preview button:focus-visible { outline: .25rem solid #2491ff; outline-offset: .15rem; }
.aps-preview p { max-width: 68ch; }
.aps-preview h1,
.aps-preview h2,
.aps-preview h3 { font-family: "Merriweather Web", Georgia, serif; font-weight: 700; line-height: 1.3; }
.aps-preview h2 { font-size: 2rem; }
.aps-preview .usa-skipnav { position: absolute; z-index: 100; top: -5rem; left: 1rem; padding: .75rem 1rem; background: #fff; color: #005ea2; }
.aps-preview .usa-skipnav:focus { top: 0; }
.aps-preview .usa-header { background: #fff; border-bottom: 1px solid #dfe1e2; }
.aps-preview .usa-nav-container,
.aps-preview .grid-container { width: min(100% - 2rem, 75rem); margin-inline: auto; }
.aps-preview .usa-navbar { min-height: 5rem; display: flex; align-items: center; justify-content: space-between; }
.aps-preview .site-brand { display: inline-flex; min-height: 2.75rem; align-items: center; gap: .75rem; color: var(--aps-ink); text-decoration: none; white-space: nowrap; }
.aps-preview .site-brand:hover { text-decoration: underline; text-decoration-thickness: .08em; text-underline-offset: .12em; }
.aps-preview .site-brand__mark { display: block; flex: 0 0 auto; width: 2.75rem; height: 2.75rem; }
.aps-preview .site-brand__wordmark { display: flex; flex-direction: column; line-height: 1.1; font-weight: 700; }
.aps-preview .usa-menu-btn { display: none; min-height: 2.75rem; padding: .5rem 1rem; border: 0; border-radius: .25rem; color: #fff; background: #005ea2; font: inherit; cursor: pointer; }
.aps-preview .usa-nav__primary { display: flex; align-items: center; justify-content: flex-end; gap: 1rem; margin: 0; padding: 0; list-style: none; }
.aps-preview .usa-nav__link { display: flex; align-items: center; min-height: 2.75rem; color: #1b1b1b; text-decoration: none; font-weight: 600; }
.aps-preview .usa-nav__link:hover { color: #005ea2; text-decoration: underline; }
.aps-preview main { min-height: 65vh; }
.aps-preview .grid-row { display: flex; flex-wrap: wrap; margin-inline: -.5rem; }
.aps-preview .grid-gap { gap: 1rem; }
.aps-preview .grid-gap-lg { gap: 2rem; }
.aps-preview .tablet-lg\\:grid-col-9,
.aps-preview .tablet-lg\\:grid-col-8,
.aps-preview .tablet-lg\\:grid-col-7,
.aps-preview .tablet-lg\\:grid-col-5,
.aps-preview .tablet-lg\\:grid-col-4,
.aps-preview .mobile-lg\\:grid-col-8,
.aps-preview .mobile-lg\\:grid-col-4 { width: 100%; }
.aps-preview .site-eyebrow { margin: 0; color: var(--aps-gold); font-size: 1rem; font-weight: 700; }
.aps-preview .site-eyebrow--dark { color: var(--aps-teal); }
.aps-preview .site-hero { padding: 5rem 0 4.5rem; color: #fff; background: linear-gradient(115deg, rgb(17 47 78 / 96%) 0%, rgb(0 104 125 / 92%) 100%), repeating-linear-gradient(0deg, transparent 0 39px, rgb(255 255 255 / 6%) 39px 40px), repeating-linear-gradient(90deg, transparent 0 39px, rgb(255 255 255 / 6%) 39px 40px), var(--aps-ink); }
.aps-preview .site-hero__title { margin: .75rem 0 1rem; color: #fff; font-size: clamp(2.1rem, 5vw, 3.4rem); line-height: 1.15; }
.aps-preview .site-hero__lede { max-width: 40rem; font-size: 1.25rem; line-height: 1.6; }
.aps-preview .site-hero__actions { display: flex; flex-wrap: wrap; gap: .75rem; margin-top: 2rem; }
.aps-preview .usa-button { display: inline-flex; min-height: 2.75rem; align-items: center; justify-content: center; margin: 0; padding: .75rem 1.25rem; border: 0; border-radius: .25rem; background: #005ea2; color: #fff; text-decoration: none; font-weight: 700; cursor: pointer; }
.aps-preview .usa-button:hover { background: #1a4480; }
.aps-preview .usa-button--big { padding: 1rem 1.5rem; }
.aps-preview .usa-button--secondary { background: var(--aps-gold); color: var(--aps-ink); }
.aps-preview .usa-button--secondary:hover { background: #e5a000; color: var(--aps-ink); }
.aps-preview .usa-button--outline { box-shadow: inset 0 0 0 2px currentColor; background: transparent; }
.aps-preview .usa-button--inverse { color: #fff; }
.aps-preview .usa-button--outline:hover { background: rgb(255 255 255 / 12%); }
.aps-preview .padding-y-8 { padding-block: 4rem; }
.aps-preview .padding-y-6 { padding-block: 3rem; }
.aps-preview .margin-top-1 { margin-top: .5rem; }
.aps-preview .margin-top-2 { margin-top: 1rem; }
.aps-preview .margin-bottom-1 { margin-bottom: .5rem; }
.aps-preview .margin-y-0 { margin-block: 0; }
.aps-preview .margin-top-05 { margin-top: .25rem; }
.aps-preview .margin-bottom-0 { margin-bottom: 0; }
.aps-preview .margin-0 { margin: 0; }
.aps-preview .font-heading-xl { font-size: 2rem; }
.aps-preview .font-heading-lg { font-size: 1.5rem; }
.aps-preview .font-heading-md { font-size: 1.25rem; }
.aps-preview .font-body-md { font-size: 1.125rem; line-height: 1.5; }
.aps-preview .measure-5 { max-width: 68ch; }
.aps-preview .site-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr)); gap: 1.5rem; margin: 2rem 0 0; padding: 0; list-style: none; }
.aps-preview .site-card { max-width: none; padding: 1.5rem; background: #fff; border: 1px solid #dfe1e2; border-top: 4px solid var(--aps-teal); border-radius: .5rem; box-shadow: 0 1px 2px rgb(0 0 0 / 6%), 0 6px 18px rgb(17 47 78 / 6%); }
.aps-preview .service-icon { display: inline-flex; align-items: center; justify-content: center; width: 3.5rem; height: 3.5rem; color: var(--aps-teal); background: var(--aps-mist); border-radius: 50%; }
.aps-preview .service-icon svg { width: 2rem; height: 2rem; fill: currentColor; }
.aps-preview .site-proof { background: var(--aps-mist); }
.aps-preview .site-proof__list { display: grid; grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr)); gap: 1.5rem; margin: 2rem 0 0; padding: 0; list-style: none; }
.aps-preview .site-proof__item { max-width: none; padding: 1.5rem; background: #fff; border-radius: .5rem; border-left: 4px solid var(--aps-gold); }
.aps-preview .site-proof__figure { margin: 0; color: var(--aps-ink); font: 700 2.5rem/1.1 "Merriweather Web", Georgia, serif; }
.aps-preview .site-proof__label { margin: .25rem 0 .75rem; font-weight: 700; }
.aps-preview .site-proof__context { margin: 0 0 .75rem; color: #3d4551; }
.aps-preview .usa-link { color: #005ea2; }
.aps-preview .usa-process-list { margin: 0; padding-left: 2.5rem; list-style: none; counter-reset: process; }
.aps-preview .usa-process-list__item { position: relative; margin: 0 0 1.5rem; padding: 0 0 0 1.25rem; border-left: .25rem solid #dfe1e2; counter-increment: process; }
.aps-preview .usa-process-list__item::before { position: absolute; top: 0; left: -1.45rem; display: grid; width: 2.5rem; height: 2.5rem; place-items: center; border: .25rem solid #fff; border-radius: 50%; background: var(--aps-teal); color: #fff; content: counter(process); font-weight: 700; }
.aps-preview .usa-process-list__heading { margin: 0; font: 700 1.125rem/1.4 "Public Sans Web", Arial, sans-serif; }
.aps-preview .site-cta { background: var(--aps-ink); color: #fff; }
.aps-preview .site-cta h2 { color: #fff; }
.aps-preview .site-cta .usa-button { color: var(--aps-ink); background: var(--aps-gold); }
.aps-preview .site-cta .usa-button:hover { background: #e5a000; }
.aps-preview .usa-footer { color: #1b1b1b; font-size: .875rem; }
.aps-preview .usa-footer__primary-section { padding: 2rem 0; background: #f0f0f0; }
.aps-preview .usa-footer__nav ul { display: flex; flex-wrap: wrap; gap: .25rem 1.25rem; margin: 0; padding: 0; list-style: none; }
.aps-preview .usa-footer__primary-link { display: inline-flex; min-height: 2.75rem; align-items: center; color: #005ea2; font-weight: 700; }
.aps-preview .usa-footer__address { font-style: normal; }
.aps-preview .usa-footer__contact-info a { display: inline-flex; min-height: 2.75rem; align-items: center; overflow-wrap: anywhere; }
.aps-preview .usa-footer__secondary-section { padding: 1.5rem 0; background: #e6e6e6; }
.aps-preview .usa-footer__secondary-section p { max-width: none; }

@media (max-width: 900px) {
  .portfolio-preview .wrap { width: min(100% - 1.5rem, 70rem); }
  .portfolio-preview .hero { grid-template-columns: 1fr; gap: 1.3rem; padding: .8rem 0 2rem; }
  .portfolio-preview .hero h1 { max-width: 15ch; font-size: clamp(2.75rem, 10vw, 4.5rem); }
  .portfolio-preview .hero-portrait { width: min(70%, 19rem); justify-self: start; margin-left: .3rem; }
  .portfolio-preview .band { margin-inline: -.35rem; }
  .portfolio-preview .browser-controls { grid-template-columns: 1fr; }
}
@media (min-width: 64rem) {
  .aps-preview .tablet-lg\\:grid-col-9 { width: 75%; }
  .aps-preview .tablet-lg\\:grid-col-8 { width: 66.6667%; }
  .aps-preview .tablet-lg\\:grid-col-7 { width: 58.3333%; }
  .aps-preview .tablet-lg\\:grid-col-5 { width: 41.6667%; }
  .aps-preview .tablet-lg\\:grid-col-4 { width: 33.3333%; }
  .aps-preview .mobile-lg\\:grid-col-8 { width: 66.6667%; }
  .aps-preview .mobile-lg\\:grid-col-4 { width: 33.3333%; }
  .aps-preview .tablet-lg\\:text-right { text-align: right; }
  .aps-preview .tablet-lg\\:margin-top-0 { margin-top: 0; }
}
@media (max-width: 760px) {
  .portfolio-preview .header-row { min-height: 4rem; flex-wrap: wrap; }
  .portfolio-preview .menu-toggle { display: inline-flex; }
  .portfolio-preview .site-nav { display: none; width: 100%; padding: 0 0 .75rem; }
  .portfolio-preview .site-nav.is-open { display: block; }
  .portfolio-preview .site-nav ul { display: grid; gap: .15rem; }
  .portfolio-preview .site-nav a { min-height: 2.8rem; border-bottom: 0; border-left: 3px solid transparent; padding: .55rem .8rem; }
  .portfolio-preview .site-nav [aria-current="page"] { border-left-color: var(--accent); background: var(--surface-2); }
}
@media (max-width: 640px) {
  .portfolio-preview { font-size: 1.06rem; }
  .portfolio-preview main { padding-top: 1.7rem; }
  .portfolio-preview .hero .actions { display: grid; grid-template-columns: 1fr; }
  .portfolio-preview .hero .button { width: 100%; }
  .portfolio-preview .stats,
  .portfolio-preview .strengths,
  .portfolio-preview .case-cols { grid-template-columns: 1fr; }
  .portfolio-preview .stat { min-height: auto; }
  .portfolio-preview .case-cols section:first-child { grid-column: auto; }
  .portfolio-preview .case-top { gap: .65rem; }
  .portfolio-preview .case-index { font-size: .95rem; }
  .portfolio-preview .case-toggle { max-width: 100%; }
  .portfolio-preview .footer-grid { grid-template-columns: 1fr; }
  .portfolio-preview .footer-links { grid-row: auto; }
  .aps-preview .usa-navbar { min-height: 4rem; }
  .aps-preview .usa-menu-btn { display: inline-flex; align-items: center; }
  .aps-preview .usa-nav { display: none; }
  .aps-preview .usa-nav.is-open { display: block; padding-bottom: .75rem; }
  .aps-preview .usa-nav__primary { display: grid; gap: .15rem; }
  .aps-preview .usa-nav__link { min-height: 2.75rem; }
  .aps-preview .grid-row { display: block; margin: 0; }
  .aps-preview .grid-gap { gap: 0; }
  .aps-preview .grid-gap-lg { gap: 0; }
  .aps-preview .tablet-lg\\:grid-col-9,
  .aps-preview .tablet-lg\\:grid-col-8,
  .aps-preview .tablet-lg\\:grid-col-7,
  .aps-preview .tablet-lg\\:grid-col-5,
  .aps-preview .tablet-lg\\:grid-col-4,
  .aps-preview .mobile-lg\\:grid-col-8,
  .aps-preview .mobile-lg\\:grid-col-4 { width: 100%; }
  .aps-preview .mobile-lg\\\\:grid-col-8,
  .aps-preview .mobile-lg\\\\:grid-col-4 { margin-top: 1rem; }
  .aps-preview .site-hero { padding: 3rem 0; }
  .aps-preview .site-hero__actions { align-items: stretch; flex-direction: column; }
}
@media (prefers-reduced-motion: reduce) {
  .portfolio-preview *,
  .portfolio-preview *::before,
  .portfolio-preview *::after { scroll-behavior: auto !important; animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
}
`;
document.head.append(style);
//# sourceMappingURL=/__mockup/assets/chunk-4IDR4KSO.js.map

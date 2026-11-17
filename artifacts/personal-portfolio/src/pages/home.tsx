import { Link } from 'wouter';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { usePageMeta } from '@/hooks/use-page-meta';
import { META } from '@/data/site';
import { AUDIENCES, CREDENTIAL, STATS, STRENGTHS } from '@/data/home';
import { BUILDS } from '@/data/builds';
import { CountUp, Reveal } from '@/components/motion';
import { claimText } from '@workspace/website-claims';

const portrait = `${import.meta.env.BASE_URL}graham-oneill.jpg`;

export default function Home() {
  usePageMeta({ ...META.home, home: true });
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-text">
          <p className="eyebrow stagger" style={{ ['--d' as string]: 0 }}>Public benefits and tax administration</p>
          <h1 id="hero-title" className="stagger" style={{ ['--d' as string]: 1 }}>
            I make <em>complex public programs</em> easier to use—and easier to run.
          </h1>
          <p className="lede stagger" style={{ ['--d' as string]: 2 }}>
            Families often deal with tax filing and public benefits through separate offices. For {claimText('career.experience-years')}, I have worked
            across that divide—from free tax sites to directing a state benefits office.
          </p>
          <p className="hero-software stagger" style={{ ['--d' as string]: 2 }}>
            <strong>I also write code</strong> to turn policy into practical tools. My software work includes tax
            preparation, VITA administration, tax-benefit screening and predictive analytics.
          </p>
          <p className="audience stagger" style={{ ['--d' as string]: 3 }}>
            I work with {AUDIENCES.slice(0, -1).join(', ')} and {AUDIENCES[AUDIENCES.length - 1]}.
          </p>
          <div className="actions">
            <Link className="button" href="/work" data-testid="link-hero-work">
              See the case studies <ArrowRight size={18} aria-hidden="true" className="btn-arrow" />
            </Link>
            <a className="button secondary" href="#software" data-testid="link-hero-software">See the software</a>
            <Link className="button ghost" href="/resume" data-testid="link-hero-resume">Résumé</Link>
          </div>
        </div>
        <div className="hero-portrait stagger" style={{ ['--d' as string]: 1 }}>
          <div className="portrait-frame">
            <img src={portrait} alt={`Portrait of ${claimText('identity.founder-name')}`} width={385} height={385} data-testid="img-portrait" />
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="results-title">
        <Reveal as="h2" id="results-title">Selected results</Reveal>
        <ul className="stats">
          {STATS.map((s, i) => (
            <Reveal as="li" key={s.num} delay={i * 40} className={`stat accent-${s.accent}`} data-testid={`stat-${i}`}>
              {s.count ? <CountUp {...s.count} finalText={s.num} /> : <span className="num">{s.num}</span>}
              <span className="label">{s.label}</span>
              <a className="stat-source" href={s.source.href}>
                {s.source.label}
                <ArrowUpRight size={15} aria-hidden="true" className="ext" />
              </a>
            </Reveal>
          ))}
        </ul>
        <Reveal as="p" className="credential">{CREDENTIAL}</Reveal>
      </section>

      {BUILDS.length > 0 && (
      <section className="builds" id="software" aria-labelledby="builds-title">
        <Reveal as="div" className="builds-heading">
          <p className="eyebrow">Software I built</p>
          <h2 id="builds-title">The same problems, worked out in code.</h2>
          <p className="lede">
            The programs above showed me where families and staff get stuck. Each project below is listed with
            its purpose and its main limit; the Work page carries the architecture, decisions and sources.
          </p>
        </Reveal>
        <ol className="sw-list">
          {BUILDS.map((b) => (
            <li key={b.id} className={`sw-item accent-${b.accent}`} data-testid={`card-home-build-${b.id}`}>
              <div className="sw-body">
                <p className="sw-kind">{b.kind}</p>
                <h3 className="sw-title">{b.title}</h3>
                <p className="sw-purpose">{b.purpose}</p>
                {b.boundary[0] && (
                  <p className="sw-limit"><span className="sw-limit-tag">Limit</span> {b.boundary[0]}</p>
                )}
              </div>
            </li>
          ))}
        </ol>
        <div className="sw-cta">
          <Link className="button" href="/work#software" data-testid="link-home-software-work">
            Explore the software on Work <ArrowRight size={18} aria-hidden="true" className="btn-arrow" />
          </Link>
          <p className="muted">Architecture, trade-offs, source links and try-it scenarios. Scenarios are local scripts, not the original applications.</p>
        </div>
      </section>
      )}

      <section aria-labelledby="bring-title" className="bring">
        <Reveal as="h2" id="bring-title">Making public services simpler to reach, use, and deliver.</Reveal>
        <ul className="strengths">
          {STRENGTHS.map((s) => (
            <li key={s.title} className="strength">
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <Reveal as="section" className="cta" aria-labelledby="cta-title">
        <div className="cta-copy">
          <p className="eyebrow">Hiring or collaborating</p>
          <h2 id="cta-title">Let’s talk about what you’re working on.</h2>
          <p>
            I’m open to conversations about public-program leadership roles and about work where policy, operations
            and software meet. Whether you’re hiring, shaping a program or building software for one, I’d like to hear
            what you’re trying to solve.
          </p>
        </div>
        <div className="actions">
          <Link className="button" href="/contact" data-testid="link-cta-contact">
            Get in touch <ArrowRight size={18} aria-hidden="true" className="btn-arrow" />
          </Link>
          <Link className="button secondary" href="/resume" data-testid="link-cta-resume">Read my résumé</Link>
        </div>
      </Reveal>
    </>
  );
}

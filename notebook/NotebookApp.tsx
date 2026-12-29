import React, { useEffect, useRef, useState } from 'react';
import { ARCHIVE, EDUCATION, EXPERIENCE, FEATURED, LINKS, LIVE_SITES, RESEARCH_LIST, type Featured, type Tag } from './content';
import { Filmstrip, GateDemo, GitHubFeed, LiveSites, LiveStrip, Stats, TAG_COLOR, TagSentence } from './Extras';
import { CareerGraph, ChatSketch, DagSketch, Dock, Sticker } from './Visuals';
import './notebook.css';

type Time = '30' | '5' | 'all';

const SHOTS = [
  ...FEATURED.filter((w) => w.img).map((w) => ({ src: w.img!, name: w.name, href: `#${w.id}` })),
  ...ARCHIVE.filter((a) => a.img).map((a) => ({ src: a.img!, name: a.name.split(':')[0].split('(')[0].trim(), href: a.url ?? '#archive' })),
];

const readTime = (): Time => {
  try { const t = localStorage.getItem('readingTime'); if (t === '30' || t === '5' || t === 'all') return t; } catch { /* storage unavailable */ }
  return '5';
};

function Links({ links }: { links: [string, string][] }) {
  return <p className="links">{links.map(([t, u]) => <a key={u} href={u} target="_blank" rel="noreferrer">{t}</a>)}</p>;
}

function SketchChart() {
  const ref = useRef<HTMLElement>(null);
  const [drawn, setDrawn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) { setDrawn(true); return; }
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { setDrawn(true); io.disconnect(); } }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <figure ref={ref} className={`sketch${drawn ? ' drawn' : ''}`}>
      <svg viewBox="0 0 520 320" role="img" aria-label="Effect of doubling ad spend: plus 480 thousand dollars on paper, minus 912 thousand from feedback, minus 432 thousand net">
        <line className="axis" x1="40" y1="160" x2="500" y2="160" />
        <path className="bar up" pathLength={1} d="M80 160 V64 H170 V160" />
        <path className="bar down" pathLength={1} d="M230 64 V246 H320 V64" />
        <path className="bar net" pathLength={1} d="M380 160 V246 H470 V160" />
        <path className="link" d="M170 64 H230 M320 246 H380" />
        <text x="125" y="54">+480</text><text x="275" y="270">−912</text><text x="425" y="270">−432</text>
        <text className="lab" x="125" y="190">on paper</text><text className="lab" x="275" y="44">feedback</text><text className="lab" x="425" y="140">net</text>
      </svg>
      <figcaption className="note n2">the part nobody puts in the pitch deck ↑ ($ thousands)</figcaption>
    </figure>
  );
}

const Entry: React.FC<{ w: Featured }> = ({ w }) => {
  return (
    <article className="entry" id={w.id}>
      <div>
        <p className="when">{w.kind}</p>
        <h3>{w.name}</h3>
        <p>{w.line}</p>
        <p className="proof">{w.proof}</p>
        {w.cmd && <code className="cmd">{w.cmd}</code>}
        <p className="stack">{w.stack.join(' · ')}</p>
        <Links links={w.links} />
      </div>
      <div className="panel" style={{ background: w.tint }}>
        <span className="tab">{w.name}</span>
        {w.id === 'twokey' && <GateDemo />}
        {w.chart ? <SketchChart /> : w.img ? (
          <figure className="shot"><img src={w.img} alt={w.alt} loading="lazy" /><figcaption className="note">{w.note}</figcaption></figure>
        ) : <ChatSketch />}
      </div>
    </article>
  );
};

export default function NotebookApp() {
  const [split, setSplit] = useState(false);
  const [tag, setTag] = useState<Tag | null>(null);
  const [time, setTimeState] = useState<Time>(readTime);
  const [cvOpen, setCvOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLElement>(null);

  const setTime = (t: Time) => { setTimeState(t); try { localStorage.setItem('readingTime', t); } catch { /* ignore */ } };
  useEffect(() => { document.documentElement.classList.remove('dark'); }, []);
  useEffect(() => { document.body.dataset.timeLevel = time; }, [time]);
  useEffect(() => { document.body.classList.toggle('split', split); }, [split]);
  useEffect(() => {
    document.body.style.overflow = cvOpen ? 'hidden' : '';
    if (cvOpen) sheet.current?.focus();
  }, [cvOpen]);

  const pickTag = (t: Tag | null) => {
    setTag(t);
    if (t && time !== 'all') setTime('all');
    if (t) requestAnimationFrame(() => document.getElementById('entries')?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
  };
  const shownFeatured = tag ? FEATURED.filter((w) => w.tags.includes(tag)) : FEATURED;
  const shownArchive = tag ? ARCHIVE.filter((a) => a.tags.includes(tag)) : ARCHIVE;

  const closeCv = () => {
    const done = () => { setCvOpen(false); setClosing(false); opener.current?.focus(); };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return done();
    setClosing(true); setTimeout(done, 320);
  };

  return (
    <>
      <a className="skip" href="#entries">Skip to work</a>
      <header className="bar">
        <a href="#top" className="name">Vibhor Joshi</a>
        <div className="time" role="group" aria-label="How much time do you have?">
          <span>I have</span>
          {([['30', '30 seconds'], ['5', '5 minutes'], ['all', 'all night']] as [Time, string][]).map(([t, label]) => (
            <button key={t} type="button" aria-pressed={time === t} onClick={() => setTime(t)}>{label}</button>
          ))}
        </div>
        <button ref={opener} type="button" className="recruiter" aria-expanded={cvOpen} aria-controls="cv" onClick={() => setCvOpen(true)}>Recruiter mode</button>
      </header>

      <main id="top">
        <section className="hero">
          <div className="timeline factual">
            <p className="tl-label">Observed</p>
            <h1>I build tools that show <mark className="hl hl-sun">what actually caused what</mark>, and AI that <mark className="hl hl-mint">checks before it acts</mark>.</h1>
            <p className="sub">AI engineer and M.Sc. Data Science student in Marburg. Causal inference, simulation, and guardrails for AI agents, shipped as open source.</p>
            <ul className="mini" aria-label="Selected work">
              <li>twokey <span>blocked 13 of 13 attacks</span></li>
              <li>SHIFT <span>finds where a model breaks</span></li>
              <li>SecondOrder <span>splits a decision into its feedback loops</span></li>
              <li>Counterfactual Lab <span>what would have happened otherwise</span></li>
            </ul>
            <p className="note n1">↓ flip the switch below. n = 1, so treat the effect with care</p>
          </div>
          <div className="hero-visual" hidden={split}>
            <p className="note dock-note">my apps, more or less ↓</p>
            <Dock items={FEATURED} />
            <Sticker text="open to work in Germany" />
            <a href="#live" className="sticky sticky-pink">7 of my sites are live: open them →</a>
            <a href="https://pypi.org/project/twokey-agents/" className="sticky sticky-blue" target="_blank" rel="noreferrer">2 packages on PyPI this month</a>
          </div>
          <div className="effect" aria-live="polite" hidden={!split}>
            <p className="tl-label">Estimated effect</p>
            <p className="big">−3 projects</p>
            <p>−1 headline worth reading</p>
            <p>+1 stock photo of a laptop</p>
            <p className="ci">95% interval: wide. It is a joke, but the method is real.</p>
          </div>
          <div className="timeline counterfactual" aria-hidden={!split} hidden={!split}>
            <p className="tl-label">Counterfactual: no causal inference</p>
            <div className="generic">
              <p className="hi">Hi, I&apos;m Vibhor</p>
              <h2>Passionate data enthusiast</h2>
              <p>Python · Excel · Machine Learning · Problem Solver</p>
              <div className="stock" aria-hidden="true">laptop.jpg</div>
              <ul><li>Titanic survival prediction</li></ul>
              <span className="btn-generic">Download Resume</span>
            </div>
          </div>
          <div className="switch-row">
            <button type="button" role="switch" aria-checked={split} className="switch" onClick={() => setSplit((s) => !s)}>
              <span className="track"><span className="knob" /></span>
              <span>What if Vibhor never learned causal inference?</span>
            </button>
          </div>
        </section>

        <section className="index band band-sun" aria-label="Overview">
          <TagSentence active={tag} onPick={pickTag} />
          <Stats items={[['17', 'projects, from causal labs to a game'], ['7', 'live sites you can open'], ['2', 'packages on PyPI'], ['3', 'research papers']]} />
          <LiveStrip />
          <Filmstrip shots={SHOTS} />
        </section>

        <section id="live" className="live-sec band band-ink">
          <h2>Live right now</h2>
          <p className="sec-sub">Seven sites you can open and use today. Click one.</p>
          <LiveSites sites={LIVE_SITES} />
        </section>

        <section id="entries" className="entries">
          <h2 className="section-title">Selected work{tag && <span className="filtering"> · #{tag}</span>}</h2>
          {shownFeatured.map((w) => <Entry key={w.id} w={w} />)}
          {shownFeatured.length === 0 && <p className="note">nothing featured under #{tag}; see more projects below ↓</p>}
        </section>

        <section className="experience band band-mint" data-min="5" id="experience">
          <h2>Experience</h2>
          <CareerGraph />
          <ol>
            {EXPERIENCE.map((e) => (
              <li key={e.role + e.period}>
                <p className="when">{e.period}</p>
                <h3>{e.role} · {e.org}</h3>
                <p>{e.line}</p>
                <p className="proof">{e.proof}</p>
                {e.role === 'Founding AI Engineer' && <DagSketch />}
              </li>
            ))}
          </ol>
        </section>

        <section className="archive band band-sky" data-min="all" id="archive">
          <h2>More projects</h2>
          <ul className="cards">
            {shownArchive.map((a) => {
              const body = (
                <>
                  <span className="thumb">{a.img ? <img src={a.img} alt="" loading="lazy" /> : <span className="initial" aria-hidden="true">{a.name.slice(0, 1)}</span>}
                    {a.live && <span className="live-badge">● live</span>}</span>
                  <strong>{a.name}</strong>
                  <span>{a.line}</span>
                  <span className="tags">{a.tags.map((t) => <i key={t} style={{ background: TAG_COLOR[t] }}>#{t}</i>)}</span>
                  <small>{a.stack.join(' · ')}</small>
                  <span className="card-links">
                    {a.live && <a href={a.live} target="_blank" rel="noreferrer">Live site ↗</a>}
                    {a.url && <a href={a.url} target="_blank" rel="noreferrer">Code</a>}
                  </span>
                </>
              );
              const c = a.tags[0] ? TAG_COLOR[a.tags[0]] : '#999';
              return <li key={a.name}><div className="card" style={{ ['--c' as string]: c }}>{body}</div></li>;
            })}
          </ul>
          <p className="fineprint">Pictures are from each project's own demo; where the demo is a simulation, so are its numbers.</p>
        </section>

        <GitHubFeed user="vibhorrrrr" />

        <section className="research" data-min="all" id="research">
          <h2>Research</h2>
          <ul>
            {RESEARCH_LIST.map((r) => (
              <li key={r.id}>
                {r.url ? <a href={r.url} target="_blank" rel="noreferrer">{r.title}</a> : <strong>{r.title}</strong>}
                <span>{r.venue}, {r.year}. {r.abstract}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="about" data-min="5" id="about">
          <h2>Education</h2>
          <dl>{EDUCATION.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
          <p className="note n3">open to AI engineering and working student roles in Germany</p>
        </section>

        <section className="contact" id="contact">
          <h2>Say hello</h2>
          <p className="links"><a href={`mailto:${LINKS.email}`}>Email</a><span className="addr">{LINKS.email}</span><a href={LINKS.github}>GitHub</a><a href={LINKS.linkedin}>LinkedIn</a></p>
        </section>
      </main>

      {cvOpen && <div className={`scrim${closing ? ' closing' : ''}`} onClick={closeCv} />}
      {cvOpen && (
        <aside id="cv" ref={sheet} className={`cv${closing ? ' closing' : ''}`} tabIndex={-1} aria-label="Recruiter summary"
          onKeyDown={(e) => { if (e.key === 'Escape') closeCv(); }}>
          <div className="cv-inner">
            <button type="button" className="close" onClick={closeCv}>Back to the notebook</button>
            <h2>Vibhor Joshi</h2>
            <p className="cv-sub">AI engineer · M.Sc. Data Science, Philipps-Universität Marburg · open to working student roles in Germany</p>
            <h3>Experience</h3>
            <ol>{EXPERIENCE.map((e) => <li key={e.role + e.period}><strong>{e.role}, {e.org}</strong> <span>{e.period}. {e.proof}</span></li>)}</ol>
            <h3>Projects</h3>
            <ol>{FEATURED.map((w) => <li key={w.id}><strong>{w.name}</strong> {w.line} <span>{w.proof}</span> <Links links={w.links} /></li>)}</ol>
            <h3>Education</h3>
            <dl>{EDUCATION.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
            <p className="links"><a href={`mailto:${LINKS.email}`}>Email</a><span className="addr">{LINKS.email}</span><a href={LINKS.github}>GitHub</a><a href={LINKS.linkedin}>LinkedIn</a></p>
          </div>
        </aside>
      )}
      <footer><span>Vibhor Joshi · Marburg</span><a href={LINKS.github}>Source on GitHub</a></footer>
    </>
  );
}

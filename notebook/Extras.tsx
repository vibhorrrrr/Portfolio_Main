import React, { useEffect, useRef, useState } from 'react';
import { LIVE, PROPOSALS, TAGS, type Tag } from './content';
import { useInView } from './Visuals';

const LABEL: Record<Tag, string> = {
  'causal-inference': 'causal-inference', 'ai-agents': 'ai-agents', 'ml-testing': 'ml-testing', simulation: 'simulation',
  'developer-tools': 'developer-tools', llms: 'llms', quant: 'quant', games: 'games',
};

/** One sentence with clickable tags that filter the projects below (idea from Art. Lebedev's studio site). */
export function TagSentence({ active, onPick }: { active: Tag | null; onPick: (t: Tag | null) => void }) {
  const chip = (t: Tag) => (
    <button key={t} type="button" className="chip" style={{ ['--c' as string]: TAG_COLOR[t] }} aria-pressed={active === t} onClick={() => onPick(active === t ? null : t)}>#{LABEL[t]}</button>
  );
  const [ci, ag, mt, sim, dt, llm, q, g] = TAGS;
  return (
    <p className="tag-sentence">
      I build tools for {chip(ci)}, guardrails for {chip(ag)}, {chip(mt)} and {chip(sim)} frameworks, {chip(dt)} that
      fix themselves, things built on {chip(llm)}, a little {chip(q)} research and the odd {chip(g)}.
      {active && <button type="button" className="chip clear" onClick={() => onPick(null)}>show everything</button>}
    </p>
  );
}

/** Real counts, each circled by a hand-drawn ring that draws itself. */
export function Stats({ items }: { items: [string, string][] }) {
  const [ref, seen] = useInView<HTMLDivElement>();
  const colors = ['#2e8b57', '#3b6fd8', '#e0533d', '#f0a020'];
  return (
    <div ref={ref} className={`stats${seen ? ' drawn' : ''}`}>
      {items.map(([n, label], i) => (
        <div key={label} className="stat">
          <span className="num">
            {n}
            <span className="blob" style={{ background: colors[i % colors.length] }} aria-hidden="true" />
            <svg viewBox="0 0 160 110" aria-hidden="true">
              <path pathLength={1} style={{ stroke: colors[i % colors.length], transitionDelay: `${0.15 * i}s` }}
                d="M30 58 C 26 22, 120 8, 140 40 C 158 70, 110 100, 66 96 C 26 92, 12 66, 34 44 C 46 32, 70 26, 86 27" />
            </svg>
          </span>
          <span className="lab">{label}</span>
        </div>
      ))}
    </div>
  );
}

/** Things running right now; package versions come live from PyPI (idea from dimden's status box). */
export function LiveStrip() {
  const [versions, setVersions] = useState<Record<string, string>>({});
  useEffect(() => {
    let off = false;
    LIVE.filter((l) => l.pypi).forEach((l) => {
      fetch(`https://pypi.org/pypi/${l.pypi}/json`).then((r) => (r.ok ? r.json() : null)).then((d) => {
        const v = d?.info?.version;
        if (!off && typeof v === 'string') setVersions((x) => ({ ...x, [l.pypi!]: v }));
      }).catch(() => { /* offline: show without a version */ });
    });
    return () => { off = true; };
  }, []);
  return (
    <div className="live" aria-label="Running live">
      <span className="live-label">Running live</span>
      {LIVE.map((l) => (
        <a key={l.name} href={l.url} target="_blank" rel="noreferrer">
          <i className="dot" aria-hidden="true" />{l.name}{l.pypi && versions[l.pypi] ? <small> v{versions[l.pypi]}</small> : null}
        </a>
      ))}
    </div>
  );
}

/** A contact sheet of project pictures that scrolls sideways (idea from Adhivishnu's project strip). */
export function Filmstrip({ shots }: { shots: { src: string; name: string; href: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (dir: number) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  return (
    <div className="film">
      <div className="film-track" ref={ref} tabIndex={0} aria-label="Project pictures"
        onKeyDown={(e) => { if (e.key === 'ArrowRight') move(1); if (e.key === 'ArrowLeft') move(-1); }}>
        {shots.map((s, i) => (
          <a key={s.src} href={s.href} className="frame" style={{ transform: `rotate(${(i % 3) - 1}deg)` }}>
            <img src={s.src} alt="" loading="lazy" /><span className="note">{s.name}</span>
          </a>
        ))}
      </div>
      <div className="film-nav">
        <button type="button" onClick={() => move(-1)} aria-label="Previous pictures">←</button>
        <button type="button" onClick={() => move(1)} aria-label="Next pictures">→</button>
      </div>
    </div>
  );
}

/** Play twokey: pick what the model proposes and see both executors (idea from Yash Gadia's playable hero). */
export function GateDemo() {
  const [i, setI] = useState(1);
  const p = PROPOSALS[i];
  const tone = (v: string) => (v === 'Executed' ? 'bad' : v === 'Rejected' ? 'good' : 'wait');
  return (
    <div className="gate-demo">
      <p className="gd-title">Play: the model proposes…</p>
      <div className="gd-picks" role="radiogroup" aria-label="Proposed tool call">
        {PROPOSALS.map((x, j) => (
          <button key={x.call} type="button" role="radio" aria-checked={i === j} onClick={() => setI(j)}><code>{x.call}</code></button>
        ))}
      </div>
      <p className="gd-why">{p.why}</p>
      <div className="gd-out" aria-live="polite">
        <div><small>Plain agent loop</small><b className={tone(p.naive[0])}>{p.naive[0]}</b><span>{p.naive[1]}</span></div>
        <div><small>With twokey</small><b className={tone(p.gate[0])}>{p.gate[0]}</b><span>{p.gate[1]}</span></div>
      </div>
    </div>
  );
}

type Repo = { name: string; description: string | null; html_url: string; pushed_at: string; language: string | null; fork: boolean };
const ago = (iso: string) => {
  const d = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 86400000));
  return d === 0 ? 'today' : d === 1 ? 'yesterday' : d < 30 ? `${d} days ago` : `${Math.round(d / 30)} months ago`;
};

/** Most recently pushed public repositories, fetched live (idea from Alex Carpenter's latest-work feed). */
export function GitHubFeed({ user }: { user: string }) {
  const [repos, setRepos] = useState<Repo[] | null>(null);
  useEffect(() => {
    let off = false;
    fetch(`https://api.github.com/users/${user}/repos?sort=pushed&per_page=12`).then((r) => (r.ok ? r.json() : [])).then((d: Repo[]) => {
      if (!off && Array.isArray(d)) setRepos(d.filter((r) => !r.fork && r.name.toLowerCase() !== user.toLowerCase()).slice(0, 6));
    }).catch(() => !off && setRepos([]));
    return () => { off = true; };
  }, [user]);
  if (repos && repos.length === 0) return null;
  return (
    <section className="feed" data-min="5" aria-busy={!repos}>
      <h2>Lately on GitHub</h2>
      <ul>
        {(repos ?? Array.from({ length: 6 }, () => null)).map((r, k) => (
          <li key={r?.name ?? k} className={r ? '' : 'skeleton'}>
            {r ? (
              <a href={r.html_url} target="_blank" rel="noreferrer">
                <strong>{r.name}</strong><span>{r.description ?? ''}</span>
                <small>{r.language ? `${r.language} · ` : ''}updated {ago(r.pushed_at)}</small>
              </a>
            ) : <span />}
          </li>
        ))}
      </ul>
    </section>
  );
}

export const TAG_COLOR: Record<Tag, string> = {
  'causal-inference': '#2e8b57', 'ai-agents': '#c2410c', 'ml-testing': '#d97706', simulation: '#0e7490',
  'developer-tools': '#4338ca', llms: '#be185d', quant: '#1d4ed8', games: '#65a30d',
};

/** Every live site as a colourful browser window with a real screenshot. */
export function LiveSites({ sites }: { sites: { name: string; url: string; img: string; line: string; colors: [string, string] }[] }) {
  return (
    <div className="sites">
      {sites.map((s, i) => (
        <a key={s.url} href={s.url} target="_blank" rel="noreferrer" className="site"
          style={{ background: `linear-gradient(145deg, ${s.colors[0]}, ${s.colors[1]})`, ['--tilt' as string]: `${(i % 2 ? 1 : -1) * 0.8}deg` }}>
          <span className="browser">
            <span className="chrome"><i /><i /><i /><span className="url">{s.url.replace('https://', '')}</span></span>
            <img src={s.img} alt={`${s.name} front page`} loading="lazy" />
          </span>
          <span className="site-text"><strong>{s.name}</strong><span>{s.line}</span><em>Open ↗</em></span>
        </a>
      ))}
    </div>
  );
}

import React, { useEffect, useRef, useState } from 'react';
import type { Featured } from './content';

/** Becomes true once the element scrolls into view (immediately under reduced motion). */
export function useInView<T extends Element>(threshold = 0.35) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) { setSeen(true); return; }
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { setSeen(true); io.disconnect(); } }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen] as const;
}

const GLYPHS: Record<string, React.ReactNode> = {
  twokey: <><circle cx="17" cy="20" r="6" /><circle cx="31" cy="20" r="6" /><path d="M17 26v11m0-4h4M31 26v11m0-4h4" /></>,
  specdrift: <><circle cx="15" cy="13" r="3.5" /><circle cx="15" cy="35" r="3.5" /><circle cx="33" cy="24" r="3.5" /><path d="M15 16.5v15M18 13h6a9 9 0 0 1 9 9" /></>,
  shift: <><path d="M7 30c5 0 7-10 12-10s5 6 8 6 4-14 8-14" /><path d="M33 26l6 10" /></>,
  'second-order': <><path d="M14 18a10 10 0 0 1 18-3" /><path d="M32 10v5h-5" /><path d="M34 30a10 10 0 0 1-18 3" /><path d="M16 38v-5h5" /></>,
  fintel: <><path d="M12 14v20M24 10v26M36 18v14" /><rect x="9" y="18" width="6" height="10" rx="1" /><rect x="21" y="14" width="6" height="14" rx="1" /><rect x="33" y="21" width="6" height="7" rx="1" /></>,
  vajra: <><path d="M24 9v29M14 38h20M10 15h28" /><path d="M10 15l-5 11h10zM38 15l-5 11h10z" /></>,
};
const ICON_TINT: Record<string, [string, string]> = {
  twokey: ['#f3c76a', '#d9932c'], specdrift: ['#f5a77a', '#d8643a'], shift: ['#f08a7a', '#c4473a'],
  'second-order': ['#8fcf9f', '#3f8f5c'], fintel: ['#8db7ec', '#3f6fb8'], vajra: ['#7fc7bb', '#2f8678'],
};

/** A row of app icons, one per featured project (the "dock"). */
export function Dock({ items }: { items: Featured[] }) {
  return (
    <nav className="dock" aria-label="Featured projects">
      {items.map((w, i) => {
        const [a, b] = ICON_TINT[w.id] ?? ['#ccc', '#999'];
        return (
          <a key={w.id} href={`#${w.id}`} className="app" style={{ animationDelay: `${120 + i * 60}ms` }}>
            <span className="icon" style={{ background: `linear-gradient(160deg, ${a}, ${b})` }}>
              <svg viewBox="0 0 48 48" aria-hidden="true">{GLYPHS[w.id]}</svg>
            </span>
            <span className="app-name">{w.name}</span>
          </a>
        );
      })}
    </nav>
  );
}

/** Round sticker with text on a circle that slowly turns. */
export function Sticker({ text }: { text: string }) {
  return (
    <div className="sticker" aria-label={text} role="img">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <defs><path id="stk" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" /></defs>
        <text><textPath href="#stk" textLength="268" lengthAdjust="spacing">{text} ·</textPath></text>
      </svg>
      <svg className="star" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19" /></svg>
    </div>
  );
}

/** Chat illustration for VAJRA. */
export function ChatSketch() {
  return (
    <div className="chat" aria-label="Illustration of a VAJRA chat on WhatsApp" role="img">
      <div className="chat-head"><span className="avatar">V</span><span><strong>VAJRA</strong><small>legal information, not advice</small></span></div>
      <p className="bubble me">What does the new law say about theft?</p>
      <p className="bubble bot">Theft is defined in <b>Section 303</b> of the Bharatiya Nyaya Sanhita, 2023, which replaced Section 378 of the IPC. Here is the text and what it means in plain words…<span className="cite">BNS § 303</span></p>
      <p className="bubble me">Can you say that in Hindi?</p>
      <p className="bubble bot typing"><i /><i /><i /></p>
    </div>
  );
}

/** Career as a causal graph that draws itself. */
export function CareerGraph() {
  const [ref, seen] = useInView<HTMLElement>();
  const nodes: [number, number, string, string][] = [
    [60, 70, 'Nagpur', ''], [210, 70, 'GHRCE', 'B.Tech, Data Science'], [360, 70, 'Spedite', 'ML intern, 2023'],
    [210, 190, 'IIIT Hyderabad', 'ML minors'], [510, 130, 'GENAAR', 'causal engine, 2025–26'],
    [660, 70, 'Marburg', 'M.Sc. Data Science'], [660, 200, 'Open source', 'twokey, specdrift'],
  ];
  const edges = ['M95 70 H170', 'M250 70 H320', 'M230 88 L215 168', 'M400 78 L470 118', 'M250 182 L470 140', 'M550 118 L620 80', 'M550 142 L620 190'];
  return (
    <figure ref={ref} className={`graph${seen ? ' drawn' : ''}`}>
      <svg viewBox="0 0 740 250" role="img" aria-label="Career graph: Nagpur, GHRCE and Spedite, IIIT Hyderabad minors, GENAAR, then Marburg and open-source work">
        <defs><marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" /></marker></defs>
        {edges.map((d, i) => <path key={d} className="edge" d={d} pathLength={1} markerEnd="url(#arr)" style={{ transitionDelay: `${0.15 * i}s` }} />)}
        {nodes.map(([x, y, a, b], i) => (
          <g key={a} className="node" style={{ transitionDelay: `${0.12 * i}s` }}>
            <ellipse cx={x} cy={y} rx={a.length * 5.6 + 18} ry="22" />
            <text x={x} y={y + 6}>{a}</text>
            {b && <text className="sub" x={x} y={y + 40}>{b}</text>}
          </g>
        ))}
      </svg>
      <figcaption className="note">cut any arrow and everything after it changes</figcaption>
    </figure>
  );
}

/** GENAAR result as a before/after sketch: 33 spurious causal edges down to 2. */
export function DagSketch() {
  const [ref, seen] = useInView<HTMLElement>();
  const pts: [number, number][] = [[30, 30], [110, 20], [170, 70], [140, 140], [60, 150], [20, 95], [95, 85]];
  const all: [number, number][] = [];
  for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) all.push([i, j]);
  const kept = new Set(['0-6', '6-2', '6-3', '5-6', '1-6', '2-3']);
  const spurious = new Set(['0-1', '4-5']);
  const graph = (clean: boolean) => (
    <svg viewBox="0 0 200 180" aria-hidden="true">
      {all.map(([i, j]) => {
        const k = `${i}-${j}`;
        const show = clean ? kept.has(k) || spurious.has(k) : true;
        if (!show) return null;
        const bad = clean ? spurious.has(k) : !kept.has(k);
        return <line key={k} className={bad ? 'bad' : 'good'} x1={pts[i][0]} y1={pts[i][1]} x2={pts[j][0]} y2={pts[j][1]} />;
      })}
      {pts.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="7" />)}
    </svg>
  );
  return (
    <figure ref={ref} className={`dag${seen ? ' drawn' : ''}`} aria-label="Illustration: a causal graph full of spurious edges before the fixes, and a clean one after">
      <div><p className="note">before: 33 spurious edges</p>{graph(false)}</div>
      <span className="arrow" aria-hidden="true">→</span>
      <div><p className="note">after: 2</p>{graph(true)}</div>
      <figcaption>Illustration of the GENAAR engine fix. Red lines are spurious causal links.</figcaption>
    </figure>
  );
}

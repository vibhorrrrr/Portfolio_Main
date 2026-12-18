import React, { useMemo, useState } from 'react';
import { TrendingUp, ExternalLink } from 'lucide-react';

// Factor percentiles from the Fintel snapshot of 14 Dec 2026.
const STOCKS = {
  ICICIBANK: { score: 100, rank: 1, f: [53, 55, 49, 88, 78] },
  HDFCBANK: { score: 82, rank: 10, f: [71, 46, 65, 63, 49] },
  TCS: { score: 69, rank: 16, f: [51, 86, 28, 59, 31] },
} as const;
const FACTORS = ['Value', 'Quality', 'Growth', 'Momentum', 'Low risk'];

// Seeded RNG so the fan is identical on every render.
function rng(seed: number) {
  let t = seed >>> 0;
  return () => {
    t = (t + 0x6d2b79f5) >>> 0;
    let x = Math.imul(t ^ (t >>> 15), 1 | t);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

function fan(vol: number) {
  const r = rng(7), paths = 400, steps = 52, drift = Math.log(1.12) / steps, sd = vol / Math.sqrt(steps);
  const cols: number[][] = Array.from({ length: steps + 1 }, () => []);
  for (let p = 0; p < paths; p++) {
    let lv = 0;
    cols[0].push(1);
    for (let t = 1; t <= steps; t++) {
      const z = Math.sqrt(-2 * Math.log(r() + 1e-12)) * Math.cos(2 * Math.PI * r());
      lv += drift - (sd * sd) / 2 + sd * z;
      cols[t].push(Math.exp(lv));
    }
  }
  const q = (a: number[], k: number) => a[Math.floor(k * (a.length - 1))];
  return cols.map((c) => { const s = [...c].sort((a, b) => a - b); return [q(s, 0.1), q(s, 0.5), q(s, 0.9)]; });
}

const FintelVisual: React.FC = () => {
  const [sym, setSym] = useState<keyof typeof STOCKS>('ICICIBANK');
  const [vol, setVol] = useState(0.24);
  const bands = useMemo(() => fan(vol), [vol]);
  const s = STOCKS[sym];
  const W = 360, H = 150, lo = 0.4, hi = 2.0;
  const x = (t: number) => (t / 52) * W;
  const y = (v: number) => H - ((Math.min(hi, Math.max(lo, v)) - lo) / (hi - lo)) * H;
  const line = (k: number) => bands.map((b, t) => `${t ? 'L' : 'M'}${x(t).toFixed(1)},${y(b[k]).toFixed(1)}`).join('');
  const area = line(2) + [...bands].reverse().map((b, i) => `L${x(52 - i).toFixed(1)},${y(b[0]).toFixed(1)}`).join('') + 'Z';
  const end = bands[52];

  return (
    <div className="w-full h-full bg-neutral-950 p-5 flex flex-col gap-4 font-mono text-xs text-neutral-300 overflow-hidden">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-neutral-500"><TrendingUp size={12} /> Factor model · NIFTY 50</div>
        <a href="https://fintel-vibhor.vercel.app" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-amber-400 hover:text-amber-300">Live app <ExternalLink size={11} /></a>
      </div>
      <div className="flex gap-2">
        {(Object.keys(STOCKS) as (keyof typeof STOCKS)[]).map((k) => (
          <button key={k} onClick={() => setSym(k)} className={`px-2.5 py-1 border transition-colors ${sym === k ? 'border-amber-400 text-amber-300 bg-amber-400/10' : 'border-neutral-800 text-neutral-500 hover:text-neutral-300'}`}>{k}</button>
        ))}
      </div>
      <div className="grid grid-cols-[auto_1fr] gap-5 items-center">
        <div className="text-center">
          <div className="text-4xl font-bold text-white">{s.score}</div>
          <div className="text-[10px] text-neutral-500">score · rank #{s.rank}/50</div>
        </div>
        <div className="flex flex-col gap-1.5">
          {FACTORS.map((f, i) => (
            <div key={f} className="grid grid-cols-[64px_1fr_24px] items-center gap-2">
              <span className="text-neutral-500">{f}</span>
              <div className="h-1.5 bg-neutral-800"><div className="h-full transition-all duration-500" style={{ width: `${s.f[i]}%`, background: s.f[i] >= 60 ? '#5bc98a' : s.f[i] <= 40 ? '#ef6b5b' : '#f0b440' }} /></div>
              <span className="text-right text-neutral-300">{s.f[i]}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="flex-1 min-h-0 flex flex-col">
        <div className="flex justify-between text-[10px] text-neutral-500 mb-1">
          <span>One-year outcome range (P10 · P50 · P90)</span>
          <span>P10 {((end[0] - 1) * 100).toFixed(0)}% · P90 +{((end[2] - 1) * 100).toFixed(0)}%</span>
        </div>
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full flex-1" preserveAspectRatio="none">
          <line x1="0" x2={W} y1={y(1)} y2={y(1)} stroke="#333" strokeDasharray="3 4" />
          <path d={area} fill="#f0b440" opacity="0.15" />
          <path d={line(1)} fill="none" stroke="#f0b440" strokeWidth="2" />
        </svg>
        <label className="flex items-center gap-3 mt-2 text-[10px] text-neutral-500">
          Volatility {(vol * 100).toFixed(0)}%
          <input type="range" min={0.12} max={0.5} step={0.01} value={vol} onChange={(e) => setVol(Number(e.target.value))} className="flex-1 accent-amber-400" />
        </label>
      </div>
    </div>
  );
};

export default FintelVisual;

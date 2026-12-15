import React, { useEffect, useState } from 'react';
import { Sun, Activity } from 'lucide-react';

// GOES classes by 1-8 Å flux (W/m²). The trace below is simulated telemetry.
const CLASSES = [['A', 1e-8], ['B', 1e-7], ['C', 1e-6], ['M', 1e-5], ['X', 1e-4]] as const;
const classify = (f: number) => {
  let c = 'A', base = 1e-8;
  for (const [k, v] of CLASSES) if (f >= v) { c = k; base = v; }
  return `${c}${(f / base).toFixed(1)}`;
};

function flux(t: number) {
  const quiet = 2.2e-7 * (1 + 0.15 * Math.sin(t / 9));
  const flare = (t0: number, peak: number, rise: number, decay: number) =>
    t < t0 ? 0 : t < t0 + rise ? peak * ((t - t0) / rise) ** 2 : peak * Math.exp(-(t - t0 - rise) / decay);
  return quiet + flare(40, 3.4e-6, 6, 14) + flare(110, 1.8e-5, 8, 22);
}

const SolarFlareVisual: React.FC = () => {
  const [t, setT] = useState(0);
  useEffect(() => { const id = setInterval(() => setT((v) => (v + 1) % 180), 90); return () => clearInterval(id); }, []);
  const W = 360, H = 170, win = 120;
  const lx = (f: number) => (Math.log10(f) + 8) / 4; // 1e-8..1e-4 -> 0..1
  const pts = Array.from({ length: win }, (_, i) => { const tt = t - win + i; return tt < 0 ? null : flux(tt); });
  const d = pts.map((f, i) => (f == null ? '' : `${pts[i - 1] == null ? 'M' : 'L'}${((i / (win - 1)) * W).toFixed(1)},${(H - lx(f) * H).toFixed(1)}`)).join('');
  const now = flux(t);
  const cls = classify(now);
  const alert = now >= 1e-5 ? 'M-class alert' : now >= 1e-6 ? 'C-class watch' : 'Quiet';
  const color = now >= 1e-5 ? '#ef6b5b' : now >= 1e-6 ? '#f0b440' : '#5bc98a';

  return (
    <div className="w-full h-full bg-neutral-950 p-5 flex flex-col gap-3 font-mono text-xs text-neutral-300 overflow-hidden">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-neutral-500"><Sun size={12} /> Aditya-L1 · SoLEXS nowcast</div>
        <div className="flex items-center gap-1.5 text-[10px] text-neutral-500"><Activity size={11} /> 1 Hz stream (simulated)</div>
      </div>
      <div className="flex items-end gap-6">
        <div><div className="text-[10px] text-neutral-500">GOES-equivalent class</div><div className="text-4xl font-bold" style={{ color }}>{cls}</div></div>
        <div className="pb-1"><span className="px-2 py-1 border text-[10px] uppercase tracking-wider" style={{ borderColor: color, color }}>{alert}</span></div>
      </div>
      <div className="flex-1 min-h-0 relative">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-full" preserveAspectRatio="none">
          {CLASSES.map(([k, v]) => (
            <g key={k}>
              <line x1="0" x2={W} y1={H - lx(v) * H} y2={H - lx(v) * H} stroke="#262626" strokeDasharray="2 4" />
              <text x={W - 4} y={H - lx(v) * H - 3} textAnchor="end" fontSize="9" fill="#555">{k}</text>
            </g>
          ))}
          <path d={d} fill="none" stroke={color} strokeWidth="1.8" />
        </svg>
      </div>
      <div className="grid grid-cols-3 gap-2 text-[10px] text-neutral-500">
        <div className="border border-neutral-800 p-2">Physics solver<br /><span className="text-neutral-300">T, EM → GOES flux</span></div>
        <div className="border border-neutral-800 p-2">Forecast<br /><span className="text-neutral-300">LSTM + boosting</span></div>
        <div className="border border-neutral-800 p-2">Drift<br /><span className="text-neutral-300">KS test · TSS</span></div>
      </div>
    </div>
  );
};

export default SolarFlareVisual;

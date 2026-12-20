import React, { useState } from 'react';
import { Activity, ExternalLink } from 'lucide-react';

// Measured by SHIFT on its bundled breast-cancer example (random forest, seed 42):
// relative F1 loss per stress family and severity. null = not tested at that severity.
const BASELINE = 0.954;
const LEVELS = ['low', 'medium', 'high'] as const;
const LOSS: Record<string, (number | null)[]> = {
  'scale shift': [0.06, 0.68, 1.0],
  'mean shift': [0.07, 0.25, 0.82],
  'numeric noise': [0.01, 0.02, 0.06],
  'missing values': [0.0, 0.0, 0.03],
  outliers: [-0.01, 0.02, 0.01],
  'class prior': [0.01, -0.02, -0.02],
};

const ink = (d: number) => `rgba(212, 54, 31, ${d <= 0 ? 0.04 : 0.12 + Math.sqrt(Math.min(d, 1)) * 0.88})`;

const ShiftVisual: React.FC = () => {
  const [family, setFamily] = useState('scale shift');
  const [level, setLevel] = useState(2);
  const loss = LOSS[family][level] ?? 0;
  const f1 = Math.max(0, BASELINE * (1 - loss));
  const broken = loss > 0.1;

  return (
    <div className="w-full h-full bg-neutral-950 p-5 flex flex-col gap-4 font-mono text-xs text-neutral-300 overflow-hidden">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-neutral-500"><Activity size={12} /> Stress test · breast cancer</div>
        <a href="https://shift-ml.vercel.app" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-amber-400 hover:text-amber-300">Live app <ExternalLink size={11} /></a>
      </div>

      <div className="grid grid-cols-[1fr_auto] gap-5 items-center">
        <div>
          <div className="text-[10px] uppercase tracking-widest text-neutral-500">F1 under {family}, {LEVELS[level]}</div>
          <div className="flex items-baseline gap-3 mt-1">
            <span className={`text-4xl font-bold transition-colors ${broken ? 'text-[#ef6b5b]' : 'text-white'}`}>{f1.toFixed(3)}</span>
            <span className="text-neutral-500">was {BASELINE.toFixed(3)}</span>
          </div>
        </div>
        <div className={`border-2 px-2.5 py-1 text-center transition-all duration-300 ${broken ? 'border-[#ef6b5b] text-[#ef6b5b] -rotate-6 opacity-100' : 'border-neutral-800 text-neutral-600 rotate-0 opacity-60'}`}>
          <div className="text-[9px] tracking-[0.2em]">{broken ? 'BREAKING POINT' : 'HOLDS'}</div>
          <div className="text-lg font-bold">{loss <= 0 ? '0%' : `−${Math.round(loss * 100)}%`}</div>
        </div>
      </div>

      <div className="flex-1 min-h-0">
        <div className="grid grid-cols-[96px_repeat(3,1fr)] gap-px text-[10px]">
          <span />
          {LEVELS.map((l, i) => (
            <button key={l} onClick={() => setLevel(i)} className={`pb-1 uppercase tracking-widest ${level === i ? 'text-amber-300' : 'text-neutral-600 hover:text-neutral-400'}`}>{l}</button>
          ))}
          {Object.entries(LOSS).map(([fam, row]) => (
            <React.Fragment key={fam}>
              <button onClick={() => setFamily(fam)} className={`text-right pr-2 py-1.5 truncate ${family === fam ? 'text-amber-300' : 'text-neutral-500 hover:text-neutral-300'}`}>{fam}</button>
              {row.map((d, i) => (
                <button key={i} onClick={() => { setFamily(fam); setLevel(i); }}
                  className={`py-1.5 transition-all ${family === fam && level === i ? 'outline outline-1 outline-amber-400 z-10' : ''}`}
                  style={{ background: d == null ? '#111' : ink(d), color: d != null && d > 0.4 ? '#fff' : '#a3a3a3' }}>
                  {d == null ? '' : `${Math.round(d * 100)}%`}
                </button>
              ))}
            </React.Fragment>
          ))}
        </div>
      </div>
      <div className="text-[10px] text-neutral-600">Measured F1 loss per seeded scenario. Click a cell to read it.</div>
    </div>
  );
};

export default ShiftVisual;

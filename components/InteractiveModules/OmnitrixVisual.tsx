import React, { useState } from 'react';
import { Swords, ExternalLink } from 'lucide-react';

// A one-fight taste of the game's rules: d20 to hit against armour class,
// damage dice plus a stat modifier, and an enemy that hits back.
const LIVE = 'https://omnitrix-chronicles.vercel.app';
const d = (sides: number) => 1 + Math.floor(Math.random() * sides);
const HERO_HP = 52, DRONE_HP = 18;

type Line = { who: 'hero' | 'drone' | 'end'; text: string };

const OmnitrixVisual: React.FC = () => {
  const [hero, setHero] = useState(HERO_HP);
  const [drone, setDrone] = useState(DRONE_HP);
  const [energy, setEnergy] = useState(40);
  const [log, setLog] = useState<Line[]>([{ who: 'end', text: 'A Techadon Drone blocks the road. Heatblast steps forward.' }]);
  const over = hero <= 0 || drone <= 0;

  function act(kind: 'punch' | 'fireball') {
    if (over) return;
    const lines: Line[] = [];
    let dHp = drone, hHp = hero, en = energy;
    const roll = d(20), hit = roll + 1;
    if (kind === 'fireball') en -= 10;
    if (roll === 1 || hit < 11) {
      lines.push({ who: 'hero', text: `${kind === 'fireball' ? 'Fireball' : 'Punch'}: d20 [${roll}]+1 = ${hit} vs AC 11, miss` });
    } else {
      const crit = roll === 20;
      const dmg = kind === 'fireball' ? d(8) + d(8) + (crit ? d(8) + d(8) : 0) + 1 : d(6) + (crit ? d(6) : 0) + 1;
      dHp = Math.max(0, dHp - dmg);
      lines.push({ who: 'hero', text: `${kind === 'fireball' ? 'Fireball' : 'Punch'}: d20 [${roll}]+1 = ${hit}${crit ? ' critical!' : ''}, ${dmg} damage` });
    }
    if (dHp > 0) {
      const r = d(20), atk = r - 1;
      if (r === 1 || atk < 10) lines.push({ who: 'drone', text: `Arm Laser: d20 [${r}]-1 = ${atk} vs AC 10, miss` });
      else {
        const dmg = Math.max(1, d(8) - 1);
        hHp = Math.max(0, hHp - dmg);
        lines.push({ who: 'drone', text: `Arm Laser: d20 [${r}]-1 = ${atk}, ${dmg} damage` });
      }
    }
    if (dHp <= 0) lines.push({ who: 'end', text: 'Drone down! +25 XP' });
    else if (hHp <= 0) lines.push({ who: 'end', text: 'Heatblast falls back. Try again.' });
    setDrone(dHp); setHero(hHp); setEnergy(Math.min(40, en + 4));
    setLog((l) => [...lines.reverse(), ...l].slice(0, 6));
  }

  const reset = () => { setHero(HERO_HP); setDrone(DRONE_HP); setEnergy(40); setLog([{ who: 'end', text: 'Another drone rolls in.' }]); };
  const bar = (v: number, max: number, c: string) => (
    <div className="h-1.5 bg-neutral-800"><div className="h-full transition-all duration-300" style={{ width: `${(v / max) * 100}%`, background: c }} /></div>
  );

  return (
    <div className="w-full h-full bg-neutral-950 p-5 flex flex-col gap-4 font-mono text-xs text-neutral-300 overflow-hidden">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-neutral-500"><Swords size={12} /> Turn-based combat · server dice</div>
        <a href={LIVE} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-emerald-400 hover:text-emerald-300">Play live <ExternalLink size={11} /></a>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="border border-neutral-800 p-3 flex flex-col gap-1.5">
          <div className="flex justify-between"><span className="text-orange-400 font-bold">Heatblast</span><span>{hero}/{HERO_HP}</span></div>
          {bar(hero, HERO_HP, '#5bc98a')}
          <div className="flex justify-between text-[10px] text-neutral-500"><span>Energy</span><span>{energy}/40</span></div>
          {bar(energy, 40, '#22d3ee')}
        </div>
        <div className="border border-neutral-800 p-3 flex flex-col gap-1.5">
          <div className="flex justify-between"><span className="font-bold text-white">Techadon Drone</span><span>{drone}/{DRONE_HP}</span></div>
          {bar(drone, DRONE_HP, '#ef6b5b')}
          <div className="text-[10px] text-neutral-500">AC 11 · aggressive</div>
        </div>
      </div>
      <div className="flex gap-2">
        {over ? (
          <button onClick={reset} className="px-3 py-1.5 border border-emerald-400 text-emerald-300 bg-emerald-400/10">New fight</button>
        ) : (
          <>
            <button onClick={() => act('punch')} className="px-3 py-1.5 border border-neutral-700 hover:border-emerald-400 hover:text-emerald-300 transition-colors">Punch · 1d6+1</button>
            <button onClick={() => act('fireball')} disabled={energy < 10} className="px-3 py-1.5 border border-orange-500/60 text-orange-300 hover:bg-orange-500/10 disabled:opacity-40 transition-colors">Fireball · 2d8+1 · 10⚡</button>
          </>
        )}
      </div>
      <ol className="flex-1 min-h-0 flex flex-col gap-1.5 overflow-hidden">
        {log.map((l, i) => (
          <li key={log.length - i} className={`px-2 py-1.5 border-l-2 ${l.who === 'hero' ? 'border-orange-400 bg-orange-400/5' : l.who === 'drone' ? 'border-red-500 bg-red-500/5' : 'border-emerald-400 text-emerald-300'}`}>{l.text}</li>
        ))}
      </ol>
    </div>
  );
};

export default OmnitrixVisual;

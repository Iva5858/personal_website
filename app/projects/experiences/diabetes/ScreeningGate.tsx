'use client';

import { useMemo, useState } from 'react';

/**
 * 1,000 people at the survey's 5.9 to 1 ratio. Scores follow two bell curves whose
 * separation gives the AUC of the project's best model, 0.815.
 */
const PEOPLE = 1000, SICK = 145, SEPARATION = 1.268;

/** Inverse of the normal distribution, by bisection. */
function quantile(p: number) {
  let lo = -6, hi = 6;
  for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (cdf(m) < p) lo = m; else hi = m; }
  return (lo + hi) / 2;
}
function cdf(z: number) {
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const tail = 0.39894228 * Math.exp((-z * z) / 2) * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  return z > 0 ? 1 - tail : tail;
}

const crowd = (() => {
  const people = Array.from({ length: PEOPLE }, (_, i) => {
    const sick = i < SICK;
    const score = sick ? SEPARATION + quantile((i + 0.5) / SICK) : quantile((i - SICK + 0.5) / (PEOPLE - SICK));
    return { sick, score };
  });
  let seed = 7; // a fixed shuffle, the same on the server and in the browser
  for (let i = PEOPLE - 1; i > 0; i--) { seed = (seed * 16807) % 2147483647; const j = seed % (i + 1); [people[i], people[j]] = [people[j], people[i]]; }
  return people;
})();

const COLORS = { found: '#0f7a6c', missed: '#d62f4b', alarm: '#f0a93b', clear: '#b9b4d3' };

export function ScreeningGate() {
  const [reach, setReach] = useState(35);
  const cut = 3 - (reach / 100) * 5; // strict at 0, everyone called in at 100
  const counts = useMemo(() => {
    const c = { found: 0, missed: 0, alarm: 0, clear: 0 };
    for (const p of crowd) c[p.score > cut ? (p.sick ? 'found' : 'alarm') : p.sick ? 'missed' : 'clear']++;
    return c;
  }, [cut]);
  const called = counts.found + counts.alarm;

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_20rem]">
      <svg viewBox="0 0 400 252" role="img" aria-label={`${counts.found} found, ${counts.missed} missed, ${counts.alarm} false alarms`} className="w-full">
        {crowd.map((p, i) => {
          const kind = p.score > cut ? (p.sick ? 'found' : 'alarm') : p.sick ? 'missed' : 'clear';
          const cx = (i % 40) * 10 + 5, y = Math.floor(i / 40) * 10;
          return (
            <g key={i} fill={COLORS[kind]} style={{ transition: 'fill 200ms' }}>
              <circle cx={cx} cy={y + 2.6} r={1.7} />
              <path d={`M${cx - 2.6} ${y + 9}v-1.6a2.6 2.6 0 0 1 5.2 0v1.6z`} />
            </g>
          );
        })}
      </svg>
      <div>
        <label htmlFor="reach" className="font-bold">Who gets called in for a blood test?</label>
        <input id="reach" type="range" min={0} max={100} value={reach} onChange={(e) => setReach(Number(e.target.value))}
          aria-valuetext={`${called} of 1,000 people`} className="mt-4 block w-full accent-[#2f2566]" />
        <p className="mt-1 flex justify-between text-sm"><span>only the riskiest</span><span>almost everyone</span></p>
        <dl className="mt-6 space-y-2.5">
          {([['found', 'have diabetes, found'], ['missed', 'have diabetes, missed'], ['alarm', 'healthy, called in anyway'], ['clear', 'healthy, left alone']] as const).map(([k, label]) => (
            <div key={k} className="flex items-baseline gap-3">
              <span aria-hidden className="h-3.5 w-3.5 shrink-0 self-center rounded-full" style={{ background: COLORS[k] }} />
              <dd className="w-12 text-right text-2xl font-bold tabular-nums">{counts[k]}</dd>
              <dt>{label}</dt>
            </div>
          ))}
        </dl>
        <p role="status" className="mt-6 min-h-20 leading-relaxed">
          You find {Math.round((counts.found / SICK) * 100)}% of the people with diabetes. {called ? `Of the ${called} you call in, ${Math.round((counts.found / called) * 100)}% really have it.` : 'You call in nobody.'}
        </p>
        <button type="button" onClick={() => setReach(50)} className="mt-2 cursor-pointer rounded-full bg-[#2f2566] px-5 py-2.5 font-semibold text-white hover:bg-[#46399a]">Show my best model&apos;s setting</button>
      </div>
    </div>
  );
}

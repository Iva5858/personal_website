'use client';

import { useEffect, useState } from 'react';

const STEPS = [
  { until: 2, text: 'Instagram tells Vera’s server that it was tagged' },
  { until: 8, text: 'Reading the post and pulling out the claim' },
  { until: 21, text: 'Searching 500+ fact-checking sources' },
  { until: 29, text: 'Comparing what the best matches say' },
  { until: 36, text: 'Writing the reply, with its sources' },
];
const END = 36, SOURCES = 500;
const HITS = [88, 217, 403]; // the three sources the made-up reply cites

export function FortySeconds() {
  const [time, setTime] = useState<number | null>(null);
  const [rate, setRate] = useState(1);
  const running = time !== null && time < END;

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setTime((v) => Math.min(END, (v ?? 0) + 0.1 * rate)), 100);
    return () => clearInterval(t);
  }, [running, rate]);

  const now = time ?? 0, step = STEPS.findIndex((s) => now < s.until), done = time !== null && !running;
  const searched = Math.max(0, Math.min(1, (now - 8) / 13)) * SOURCES;

  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <div className="border-2 border-black bg-white">
        <p className="border-b border-black/20 px-4 py-3 font-bold">space.facts.daily</p>
        <div className="flex aspect-[16/10] items-center justify-center bg-black p-6 text-center text-2xl font-bold leading-snug text-white sm:text-3xl">The Great Wall of China is the only thing we built that you can see from the Moon 🌕</div>
        <ul className="space-y-3 px-4 py-4 leading-relaxed">
          <li><strong>marta_k</strong> wait, is this true??</li>
          {time !== null && <li><strong>you</strong> <span className="text-[#1440ff]">@askvera_org</span> is this true?</li>}
          {done && (
            <li className="border-l-4 border-[#1440ff] pl-3">
              <strong>askvera_org</strong> This is false. From the Moon, no single human structure can be seen with the naked eye. The wall is long but only a few meters wide, and it is close in color to the ground around it. [1] [2] [3]
            </li>
          )}
        </ul>
        <div className="border-t border-black/20 p-4">
          {time === null || done
            ? <button type="button" onClick={() => { setRate(1); setTime(0); }} className="w-full cursor-pointer bg-black py-3.5 text-lg font-bold text-white hover:bg-[#1440ff]">{done ? 'Tag Vera again' : 'Tag @askvera_org'}</button>
            : <button type="button" aria-pressed={rate > 1} onClick={() => setRate(rate > 1 ? 1 : 6)} className="w-full cursor-pointer border-2 border-black py-3 text-lg font-bold hover:bg-black/5">{rate > 1 ? 'Back to real time' : 'I can’t wait: speed it up'}</button>}
        </div>
      </div>
      <div>
        <p className="flex items-baseline gap-3 tabular-nums" aria-hidden><span className="text-7xl font-bold tracking-tight sm:text-8xl">{Math.floor(now)}</span><span className="text-xl">seconds of 40</span></p>
        <div aria-hidden className="mt-3 h-2 bg-black/10"><div className="h-full bg-[#1440ff]" style={{ width: `${(now / 40) * 100}%` }} /></div>
        <ol className="mt-6 space-y-2">
          {STEPS.map((s, i) => {
            const past = done || (time !== null && i < step), current = running && i === step;
            return <li key={s.text} aria-current={current ? 'step' : undefined} className={current ? 'font-bold' : past ? '' : 'text-black/60'}>{past ? '✓ ' : current ? '→ ' : ''}{s.text}</li>;
          })}
        </ol>
        <p role="status" className="sr-only">{done ? 'Vera replied: this is false, with three sources.' : running ? STEPS[step]?.text : ''}</p>
        <svg viewBox="0 0 500 104" className="mt-8 w-full" role="img" aria-label="500 small marks, one per source">
          {Array.from({ length: SOURCES }, (_, i) => {
            const hit = now >= 21 && HITS.includes(i);
            return <rect key={i} x={(i % 50) * 10} y={Math.floor(i / 50) * 10 + (hit ? -1 : 0)} width={hit ? 9 : 6} height={hit ? 9 : 6} fill={hit ? '#1440ff' : '#000'} opacity={hit ? 1 : now >= 21 ? 0.12 : i < searched ? 0.85 : 0.2} />;
          })}
        </svg>
        <p className="mt-2 text-sm">Each mark is one source. The three in blue are the ones the reply cites.</p>
      </div>
    </div>
  );
}

'use client';

import { useEffect, useRef, useState } from 'react';
import { Walk, type WalkStats } from './walk';

const STEPS = [0.001, 0.01, 0.05, 0.2, 1, 2.5, 10, 50];

function verdict(step: number, s: WalkStats) {
  if (s.rhat === null) return 'Six walkers, starting far apart.';
  if (s.rhat < 1.05) return 'The walkers agree. R-hat below 1.05 is the usual sign that the samples can be trusted.';
  if (step < 0.2) return 'Steps this small barely move them. Each walker piles sand near where it started.';
  if (step > 5) return 'Steps this big nearly always land somewhere unlikely, so most are refused and the walkers stand still.';
  return 'Still settling. The walkers do not agree on the shape yet.';
}

export function DuneWalk() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const walk = useRef<Walk | null>(null);
  const [at, setAt] = useState(4);
  const [stats, setStats] = useState<WalkStats>({ samples: 0, accepted: 0, rhat: null });

  useEffect(() => {
    if (!canvas.current) return;
    const w = new Walk(canvas.current, setStats);
    walk.current = w;
    return () => w.destroy();
  }, []);

  return (
    <div>
      <canvas ref={canvas} role="img" aria-label="Six walkers dropping sand that builds up under a pointed curve" className="block h-[46vh] min-h-72 w-full border-b-4 border-[#e8b868]" />
      <div className="mt-6 grid gap-8 md:grid-cols-[1fr_auto] md:items-start">
        <div>
          <label htmlFor="step" className="font-bold">Step size: {STEPS[at]}</label>
          <input id="step" type="range" min={0} max={STEPS.length - 1} value={at} aria-valuetext={String(STEPS[at])}
            onChange={(e) => { const i = Number(e.target.value); setAt(i); walk.current?.setStep(STEPS[i]); }}
            className="mt-3 block w-full max-w-md accent-[#e8b868]" />
          <p className="mt-1 flex max-w-md justify-between text-sm text-white/75"><span>tiny</span><span>huge</span></p>
          <p className="mt-4 min-h-14 max-w-xl leading-relaxed text-white/90">{verdict(STEPS[at], stats)}</p>
          <button type="button" onClick={() => walk.current?.restart()} className="mt-3 cursor-pointer rounded-full border border-white/50 px-5 py-2.5 font-semibold hover:bg-white/10">Sweep the sand away</button>
        </div>
        <dl className="grid grid-cols-3 gap-x-8 tabular-nums">
          {[['Steps each', stats.samples.toLocaleString('en-US')], ['Accepted', `${Math.round(stats.accepted * 100)}%`], ['R-hat', stats.rhat === null ? '–' : stats.rhat > 99 ? '>99' : stats.rhat.toFixed(2)]].map(([k, v]) => (
            <div key={k}><dt className="text-sm text-white/75">{k}</dt><dd className="text-2xl font-bold">{v}</dd></div>
          ))}
        </dl>
      </div>
    </div>
  );
}

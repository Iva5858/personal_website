'use client';

import { useEffect, useRef, useState } from 'react';

/** Juan's measured speeds on the real robot (juan_learns_to_walk README, December 2026). */
const PACES = [
  { name: 'Everyday walk', speed: 0.16, body: 'fill-slate-800 dark:fill-slate-600' },
  { name: 'Speed policy, on average', speed: 0.32, body: 'fill-indigo-600' },
  { name: 'Fastest second, if held', speed: 0.45, body: 'fill-rose-600' },
];
const TRACK_M = 2;
const END = TRACK_M / PACES[0].speed;

/** `stride` swings from -1 to 1. */
function Walker({ stride, body }: { stride: number; body: string }) {
  return (
    <svg viewBox="0 0 42 58" className="h-16 w-auto text-slate-400 dark:text-slate-500 sm:h-20" aria-hidden="true">
      {[-1, 1].map((dir) => {
        const foot = 20 + dir * stride * 9, knee = 24 + dir * stride * 4;
        return (
          <g key={dir}>
            <path d={`M20 28 L${knee} 41 L${foot} 54`} fill="none" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
            <rect x={foot - 4} y={53} width="13" height="4" rx="2" className="fill-amber-400" />
          </g>
        );
      })}
      <rect x="9" y="6" width="23" height="23" rx="4" className={body} />
      <circle cx="24" cy="15" r="1.8" fill="white" />
      <circle cx="29" cy="15" r="1.8" fill="white" />
    </svg>
  );
}

/** Three Juans cover the same two meters in real time, each at a speed measured on the robot. */
export function PaceTrack() {
  const box = useRef<HTMLDivElement>(null);
  const [time, setTime] = useState(0);
  const [run, setRun] = useState(0); // 0 until the track scrolls into view

  useEffect(() => {
    const seen = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setRun((r) => r || 1); seen.disconnect(); }
    }, { threshold: 0.6 });
    if (box.current) seen.observe(box.current);
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    if (!run) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const start = performance.now();
    let frame = requestAnimationFrame(function tick() {
      // without motion, show the moment the fastest one arrives
      const t = still ? TRACK_M / PACES[2].speed : Math.min(END, (performance.now() - start) / 1000);
      setTime(t);
      if (!still && t < END) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [run]);

  return (
    <div ref={box}>
      {PACES.map((p) => {
        const x = Math.min(TRACK_M, time * p.speed), there = x >= TRACK_M - 1e-6;
        return (
          <div key={p.name} className="mb-3">
            <p className="flex flex-wrap justify-between gap-x-4 text-sm text-slate-600 dark:text-slate-300">
              <span><strong className="text-slate-900 dark:text-slate-100">{p.name}</strong>, {p.speed} m/s</span>
              <span className="tabular-nums">{there ? `2 m in ${(TRACK_M / p.speed).toFixed(1)} s` : `${Math.round(x * 100)} cm`}</span>
            </p>
            <div className="relative mr-12 h-16 sm:mr-14 sm:h-20">
              <div className="absolute bottom-0" style={{ left: `${(x / TRACK_M) * 100}%` }}><Walker stride={there ? 0.4 : Math.sin(x * 60)} body={p.body} /></div>
            </div>
          </div>
        );
      })}

      {/* Tape measure, like the one on the table in Juan's first walking clip */}
      <div className="relative mr-12 h-9 bg-amber-400 text-slate-950 sm:mr-14" aria-hidden="true"
        style={{ backgroundImage: 'repeating-linear-gradient(90deg, #0f172a 0 1px, transparent 1px 2.5%)', backgroundSize: '100% 8px', backgroundRepeat: 'no-repeat' }}>
        {[0, 50, 100, 150, 200].map((cm) => (
          <span key={cm} className="absolute bottom-0.5 whitespace-nowrap text-xs font-bold tabular-nums"
            style={{ left: `${cm / 2}%`, transform: `translateX(${cm === 0 ? '4px' : cm === 200 ? 'calc(-100% - 4px)' : '-50%'})` }}>
            {cm}{cm === 200 ? ' cm' : ''}
          </span>
        ))}
      </div>
      <button type="button" onClick={() => { setTime(0); setRun((r) => r + 1); }}
        className="mt-5 cursor-pointer rounded-lg border border-slate-400 px-5 py-2.5 font-semibold text-slate-800 hover:border-slate-900 dark:border-slate-600 dark:text-slate-200 dark:hover:border-slate-300">
        Walk again
      </button>
    </div>
  );
}

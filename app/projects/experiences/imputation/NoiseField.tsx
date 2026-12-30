'use client';

import { useState } from 'react';

const COUNT = 37, W = 760, SPAN = 12, MID = COUNT + 0.5, DOTS = 260;
const x = (v: number) => ((v - MID + SPAN) / (2 * SPAN)) * W;
const WITH = '#ff5a3c', WITHOUT = '#7db7ff';

/** Fixed pseudo-random numbers, so the server and the browser draw the same dots. */
const rand = (() => { let s = 11; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
const dots = Array.from({ length: DOTS }, (_, i) => {
  const u = rand() - 0.5;
  // one draw of Laplace noise, the standard way to make a count differentially private
  return { mine: i % 2 === 0, noise: -Math.sign(u) * Math.log(1 - 2 * Math.abs(u)), y: 20 + rand() * 130 };
});

/** Laplace curve around `center`, scaled so that its peak always has the same height. */
const curve = (center: number, e: number) => {
  const pts = new Set([center]);
  for (let i = 0; i <= 240; i++) pts.add(MID - SPAN + (i / 240) * 2 * SPAN);
  return [...pts].sort((a, b) => a - b).map((v) => `${x(v).toFixed(1)},${(150 - 125 * Math.exp(-Math.abs(v - center) * e)).toFixed(1)}`).join(' ');
};
/** How often the best possible guesser, shown one count from each list, tells them apart. */
const ceiling = (e: number) => 1 - Math.exp(-e) * (0.5 + e / 4);

export function NoiseField() {
  const [slide, setSlide] = useState(25);
  const e = 0.1 * 100 ** (slide / 100); // 0.1 to 10
  const shown = e < 1 ? e.toFixed(2) : e.toFixed(1);
  const right = Math.round(ceiling(e) * 100);

  return (
    <div className="grid gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,1fr)_18rem]">
      <div>
        <svg viewBox={`0 0 ${W} 345`} className="w-full" role="img" aria-label={`Published counts with you and without you, at epsilon ${shown}`}>
          <polygon points={`0,150 ${curve(COUNT, e)} ${W},150`} fill={WITHOUT} fillOpacity={0.35} stroke={WITHOUT} strokeWidth={2} />
          <polygon points={`0,150 ${curve(COUNT + 1, e)} ${W},150`} fill={WITH} fillOpacity={0.35} stroke={WITH} strokeWidth={2} />
          {dots.map((d, i) => {
            const at = x(COUNT + (d.mine ? 1 : 0) + d.noise / e);
            return <circle key={i} cx={at.toFixed(1)} cy={(155 + d.y).toFixed(1)} r={4} fill={d.mine ? WITH : WITHOUT} opacity={at < 0 || at > W ? 0 : 0.9} />;
          })}
          {[27, 32, 37, 42, 47].map((v) => <text key={v} x={x(v)} y={338} textAnchor="middle" fill="#d4d4d4" className="text-[17px] max-sm:text-[30px]">{v}</text>)}
        </svg>
        <p className="mt-2 text-sm text-neutral-300">Each dot is one published count. The curves show how likely each value is, scaled to the same height.</p>
      </div>
      <div>
        <ul className="space-y-1.5">
          <li className="flex items-center gap-3"><span aria-hidden className="size-3.5 rounded-full" style={{ background: WITH }} />You are in the data (38 people)</li>
          <li className="flex items-center gap-3"><span aria-hidden className="size-3.5 rounded-full" style={{ background: WITHOUT }} />You are not (37 people)</li>
        </ul>
        <label htmlFor="epsilon" className="mt-8 block font-bold">Noise added</label>
        <input id="epsilon" type="range" min={0} max={100} value={slide} onChange={(ev) => setSlide(Number(ev.target.value))} aria-valuetext={`Epsilon ${shown}`} className="mt-3 block w-full accent-white" />
        <p className="mt-1 flex justify-between text-sm text-neutral-300"><span>a lot</span><span>ε = {shown}</span><span>almost none</span></p>
        <p role="status" className="mt-6 leading-relaxed text-neutral-200">
          A count is typically off by {(1 / e).toFixed(1)}. The best possible guesser could tell the two apart <strong className="text-white">{right}%</strong> of the time{right < 58 ? ', barely better than a coin toss.' : right > 95 ? ', so your privacy is gone.' : '.'}
        </p>
      </div>
    </div>
  );
}

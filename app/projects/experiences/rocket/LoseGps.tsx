'use client';

import { useEffect, useRef, useState } from 'react';
import { Flight } from './flight';

const SPEEDUP = 3;
interface Panel { t: number; alt: number; mach: number; error: number; bubble: number; gps: boolean; top: number; fastest: number; landed: boolean }

function draw(canvas: HTMLCanvasElement, f: Flight) {
  const g = canvas.getContext('2d');
  if (!g) return;
  const dpr = Math.min(2, devicePixelRatio || 1), W = canvas.clientWidth, H = canvas.clientHeight;
  if (W < 80 || H < 80) return; // not laid out yet
  if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) { canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); }
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.clearRect(0, 0, W, H);
  g.font = '13px ui-monospace, monospace';

  // the whole flight
  const wide = W > 640, side = wide ? W * 0.44 : W, high = wide ? H : H * 0.42;
  const k = (high - 40) / Math.max(3000, f.top * 1.08), ox = side * 0.16, oy = high - 18;
  g.strokeStyle = 'rgba(255,255,255,.16)'; g.fillStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 1;
  const every = f.top > 9000 ? 4000 : f.top > 4000 ? 2000 : 1000;
  for (let a = 0; oy - a * k > 14; a += every) {
    g.beginPath(); g.moveTo(0, oy - a * k); g.lineTo(side - 16, oy - a * k); g.stroke();
    g.fillText(a ? `${a / 1000} km` : 'ground', 0, oy - a * k - 5);
  }
  g.lineWidth = 2.5; g.strokeStyle = '#fff'; g.beginPath();
  f.path.forEach(([x, y]) => g.lineTo(ox + x * k, oy - y * k)); g.stroke();
  g.strokeStyle = '#ff9d2e'; g.lineWidth = 2; g.beginPath();
  f.guess.forEach(([x, y]) => g.lineTo(ox + x * k, oy - y * k)); g.stroke();
  g.fillStyle = '#fff'; g.beginPath(); g.arc(ox + f.x * k, oy - f.y * k, 4, 0, 7); g.fill();

  // close-up that follows the rocket
  const cx = wide ? side + (W - side) / 2 : W / 2, cy = wide ? H / 2 : high + (H - high) / 2, R = Math.min(wide ? (W - side) / 2 : W / 2, wide ? H / 2 : (H - high) / 2) - 8;
  const need = Math.max(12, f.bubble * 1.3, f.error * 1.25), scale = R / need;
  g.save();
  g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fillStyle = '#060b18'; g.fill(); g.clip();
  g.strokeStyle = 'rgba(255,255,255,.13)'; g.lineWidth = 1;
  const ring = [5, 10, 25, 50, 100, 250, 500, 1000].find((r) => r > need / 3) ?? 1000;
  for (let r = ring; r < need * 1.1; r += ring) { g.beginPath(); g.arc(cx, cy, r * scale, 0, 7); g.stroke(); }
  g.fillStyle = 'rgba(255,255,255,.75)'; g.fillText(`${ring} m`, cx + 5, cy - ring * scale - 5);
  const ex = cx + (f.ex.p - f.x) * scale, ey = cy - (f.ey.p - f.y) * scale;
  g.fillStyle = 'rgba(255,157,46,.2)'; g.strokeStyle = '#ff9d2e'; g.lineWidth = 2;
  g.beginPath(); g.ellipse(ex, ey, 2.45 * f.ex.spread * scale, 2.45 * f.ey.spread * scale, 0, 0, 7); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(ex - 8, ey); g.lineTo(ex + 8, ey); g.moveTo(ex, ey - 8); g.lineTo(ex, ey + 8); g.stroke();
  if (f.fix) { g.fillStyle = '#6fe0ff'; g.beginPath(); g.arc(cx + (f.fix.x - f.x) * scale, cy - (f.fix.y - f.y) * scale, 5, 0, 7); g.fill(); }
  g.translate(cx, cy);
  g.rotate(f.speed > 5 ? Math.atan2(f.vx, f.vy) : 0);
  g.fillStyle = '#fff'; g.beginPath(); g.moveTo(0, -17); g.lineTo(5, -7); g.lineTo(5, 9); g.lineTo(9, 15); g.lineTo(-9, 15); g.lineTo(-5, 9); g.lineTo(-5, -7); g.fill();
  g.restore();
  g.strokeStyle = f.gps ? 'rgba(255,255,255,.4)' : '#ff5a4d'; g.lineWidth = 2.5; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke();
}

export function LoseGps() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const flight = useRef<Flight | null>(null);
  const [running, setRunning] = useState(false);
  const [gps, setGps] = useState(true);
  const [p, setP] = useState<Panel | null>(null);

  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    flight.current ??= new Flight();
    const redraw = () => draw(c, flight.current!);
    const watch = new ResizeObserver(redraw);
    watch.observe(c);
    let frame = 0, last = 0, owed = 0;
    const tick = (t: number) => {
      const f = flight.current!;
      owed += Math.min(0.1, last ? (t - last) / 1000 : 0) * SPEEDUP * (f.top - f.y > 60 ? 6 : 1); // hurry the parachute descent
      last = t;
      while (owed > 0.02) { f.step(); owed -= 0.02; }
      redraw();
      setP({ t: f.t, alt: f.y, mach: f.mach, error: f.error, bubble: f.bubble, gps: f.gps, top: f.top, fastest: f.fastest, landed: f.landed });
      if (f.landed) setRunning(false); else frame = requestAnimationFrame(tick);
    };
    if (running) frame = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(frame); watch.disconnect(); };
  }, [running]);

  const launch = () => { flight.current = new Flight(); flight.current.gps = gps; setRunning(true); };
  const toggle = () => { const on = !gps; setGps(on); if (flight.current) flight.current.gps = on; };

  let words = 'White is where the rocket really is. Orange is where its computer thinks it is, and the bubble is how unsure it is.';
  if (p?.landed) words = `Down safely. It reached ${(p.top / 1000).toFixed(1)} km and Mach ${p.fastest.toFixed(1)}. Launch again and cut the GPS at a worse moment.`;
  else if (p && !p.gps) words = `No GPS. The computer adds up its accelerometer readings, and small errors pile up. It is ${p.error.toFixed(0)} m off.`;
  else if (p) words = 'GPS on. Each fix (the blue dot) pulls the estimate back. Cut it and watch the bubble.';

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-3">
        <button type="button" onClick={launch} className="cursor-pointer rounded-lg bg-white px-6 py-3 font-bold text-[#0d1730] hover:bg-[#cfe0ff]">{running ? 'Start over' : p ? 'Launch again' : 'Launch'}</button>
        <button type="button" onClick={toggle} aria-pressed={!gps} className={`cursor-pointer rounded-lg px-6 py-3 font-bold ${gps ? 'bg-[#ff5a4d] text-black hover:bg-[#ff8076]' : 'bg-[#6fe0ff] text-black hover:bg-[#a5ecff]'}`}>{gps ? 'Cut the GPS' : 'Bring GPS back'}</button>
      </div>
      <p className="mb-4 min-h-14 max-w-2xl leading-relaxed text-white/90 sm:min-h-7">{words}</p>
      <dl className="mb-4 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-3 font-mono tabular-nums sm:grid-cols-4">
        {[['Altitude', p ? `${Math.round(p.alt).toLocaleString('en-US')} m` : '0 m'], ['Speed', `Mach ${(p?.mach ?? 0).toFixed(2)}`], ['Real error', p ? `${p.error.toFixed(1)} m` : '–'], ['It thinks within', p ? `${p.bubble.toFixed(1)} m` : '–']].map(([k, v]) => (
          <div key={k}><dt className="font-sans text-sm text-white/75">{k}</dt><dd className="text-lg font-bold">{v}</dd></div>
        ))}
      </dl>
      <canvas ref={canvas} role="img" aria-label="The flight path, and a close-up of the rocket with its estimated position" className="block h-[150vw] max-h-[42rem] w-full sm:h-[30rem]" />
    </div>
  );
}

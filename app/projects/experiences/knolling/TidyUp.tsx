'use client';

import { useEffect, useRef, useState } from 'react';
import { Player, type PlayerStatus, type Recordings } from './player';

const COUNTS = [12, 24, 48];
type Status = PlayerStatus | { phase: 'loading' | 'failed' };

function describe(s: Status): string {
  switch (s.phase) {
    case 'loading': return 'Loading the bricks…';
    case 'failed': return 'The recordings could not load. Reload the page to try again.';
    case 'pile': return `${s.bricks} bricks in a pile. Tidy them, or mess them up again.`;
    case 'tidying': return s.again ? 'Another layout for the same bricks.' : 'It picks up the bricks on top first, then the ones that were underneath.';
    case 'done': return 'Tidied. The same bricks can be tidied in more than one way.';
  }
}

export function TidyUp() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const player = useRef<Player | null>(null);
  const [status, setStatus] = useState<Status>({ phase: 'loading' });
  const [count, setCount] = useState(24);

  useEffect(() => {
    let gone = false;
    fetch('/data/knolling/tidyups.json').then((r) => (r.ok ? r.json() : Promise.reject(r.status))).then((data: Recordings) => {
      if (!gone && canvas.current) player.current = new Player(canvas.current, data, setStatus);
    }).catch(() => { if (!gone) setStatus({ phase: 'failed' }); });
    return () => { gone = true; player.current?.destroy(); player.current = null; };
  }, []);

  const busy = status.phase === 'tidying' || status.phase === 'loading' || status.phase === 'failed';
  const quiet = 'rounded-md border border-white/40 px-4 py-2.5 font-semibold text-white hover:bg-white/10 cursor-pointer';

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <button type="button" aria-disabled={busy} onClick={() => { if (!busy) player.current?.tidy(); }}
          className="rounded-md bg-[#f2b705] px-5 py-2.5 font-bold text-[#17302b] hover:bg-[#ffc929] cursor-pointer aria-disabled:cursor-default aria-disabled:opacity-60">
          {status.phase === 'done' ? 'Tidy it another way' : 'Tidy it'}
        </button>
        <button type="button" onClick={() => player.current?.messUp()} className={quiet}>Mess it up</button>
        <div role="group" aria-label="Number of bricks" className="flex overflow-hidden rounded-md border border-white/40">
          {COUNTS.map((n) => (
            <button key={n} type="button" aria-pressed={count === n} aria-label={`New set of ${n} bricks`}
              onClick={() => { setCount(n); player.current?.pour(n); }}
              className={`px-3.5 py-2.5 font-semibold cursor-pointer ${count === n ? 'bg-white text-[#17403a]' : 'text-white hover:bg-white/10'}`}>
              {n}
            </button>
          ))}
        </div>
      </div>
      <p role="status" className="mb-4 min-h-12 max-w-2xl leading-6 text-white/90 sm:min-h-6">{describe(status)}</p>
      <canvas ref={canvas} role="img" aria-label="A table with LEGO bricks in a pile, beside the mat where they are tidied" className="block w-full" />
    </div>
  );
}

'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import { ROUNDS } from './items';

const PAPER = ['#ffe873', '#ffb3c7', '#b8f0b0', '#ffcf99', '#c9c4ff'];
const KEEP = 5;
type Quality = 'original' | 'practical';

/** The same twelve ideas, re-sorted: the ones worth keeping depend on what you look for. */
export function IdeaWall() {
  const [round, setRound] = useState(0);
  const [by, setBy] = useState<Quality>('practical');
  const still = useReducedMotion();
  const { object, ideas } = ROUNDS[round];
  const top = (k: Quality) => [...ideas].sort((a, b) => b[k] - a[k]);
  const order = top(by), kept = order.slice(0, KEEP);
  const both = top('original').slice(0, KEEP).filter((i) => top('practical').slice(0, KEEP).includes(i)).length;
  const button = (on: boolean) => `cursor-pointer border-2 border-[#17424d] px-4 py-2.5 font-bold ${on ? 'bg-[#17424d] text-white' : 'hover:bg-[#17424d]/10'}`;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
        <div className="flex" role="group" aria-label="Sort the ideas">
          {(['practical', 'original'] as const).map((k) => <button key={k} type="button" aria-pressed={by === k} onClick={() => setBy(k)} className={button(by === k)}>Most {k}</button>)}
        </div>
        <div className="flex" role="group" aria-label="Object">
          {ROUNDS.map((r, i) => <button key={r.object} type="button" aria-pressed={i === round} onClick={() => setRound(i)} className={button(i === round)}>{r.object.replace(/^an? /, '').replace(/^./, (c) => c.toUpperCase())}</button>)}
        </div>
      </div>
      <p role="status" className="mt-5 max-w-2xl text-lg leading-relaxed">
        Twelve uses for {object}, with the five most {by} at full size. {both === 0 ? 'None of them makes both lists.' : `${both} of them ${both === 1 ? 'makes' : 'make'} both lists.`}
      </p>
      <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5 sm:gap-4">
        {order.map((idea, i) => {
          const on = i < KEEP, n = ideas.indexOf(idea);
          return (
            <motion.li key={idea.text} layout={!still} transition={{ type: 'spring', stiffness: 170, damping: 24, delay: i * 0.02 }}
              style={{ background: PAPER[n % 5], rotate: [-1.2, 0.8, -0.5, 1.3, -0.9][n % 5] }}
              className={`flex flex-col justify-between gap-4 p-4 text-[#17323a] shadow-[2px_4px_6px_rgba(0,0,0,.18)] ${on ? 'min-h-44 font-semibold sm:min-h-52' : 'min-h-32 text-sm'}`}>
              <span className="leading-snug">{idea.text}</span>
              <span className="space-y-1 text-xs font-normal">
                {(['practical', 'original'] as const).map((k) => (
                  <span key={k} className="block">
                    <span className="flex justify-between"><span className={k === by ? 'font-bold' : ''}>{k}</span><span className="tabular-nums">{idea[k].toFixed(1)}</span></span>
                    <span className="mt-0.5 block h-1.5 bg-black/10"><span className="block h-full bg-[#17424d]" style={{ width: `${(idea[k] / 5) * 100}%` }} /></span>
                  </span>
                ))}
              </span>
            </motion.li>
          );
        })}
      </ul>
      <p className="mt-6 max-w-2xl leading-relaxed">These five average {(kept.reduce((s, k) => s + k.original, 0) / KEEP).toFixed(1)} out of 5 for originality. Earlier published experiments found that people asked to choose creative ideas often favor practical ones.</p>
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { HideAWord } from './HideAWord';
import { RaceTheBot } from './RaceTheBot';
import { loadStrategy, type Strategy } from './solver';

const container = 'max-w-6xl mx-auto px-4 sm:px-6 lg:px-8';

/** The two playable parts, sharing one copy of the bot's strategy. */
export function WordleStage() {
  const [strategy, setStrategy] = useState<Strategy | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    loadStrategy().then((s) => active && setStrategy(s), () => active && setFailed(true));
    return () => { active = false; };
  }, []);

  return (
    <>
      <div className={`${container} pb-16`}>
        <HideAWord strategy={strategy} failed={failed} />
      </div>
      <section className="bg-slate-50 dark:bg-slate-900/50 py-16">
        <div className={container}>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">Now race it</h2>
          <p className="mt-3 mb-8 max-w-2xl text-slate-600 dark:text-slate-400">You and the bot get the same secret word. Fewest guesses wins.</p>
          <RaceTheBot strategy={strategy} />
        </div>
      </section>
    </>
  );
}

'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { SOLVED, guessCounts, solve, type Strategy, type Turn } from './solver';
import { TileRow } from './TileRow';
import { WordWall, pause } from './wordWall';

const count = (n: number) => n.toLocaleString('en-US');

export function HideAWord({ strategy, failed }: { strategy: Strategy | null; failed: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const wall = useRef<WordWall | null>(null);
  const running = useRef<AbortController | null>(null);
  const [input, setInput] = useState('');
  const [error, setError] = useState('');
  const [secret, setSecret] = useState('');
  const [turns, setTurns] = useState<Turn[]>([]);
  const [guessing, setGuessing] = useState('');
  const [left, setLeft] = useState<number | null>(null);

  const counts = useMemo(() => (strategy ? guessCounts(strategy) : null), [strategy]);
  const done = turns.at(-1)?.pattern === SOLVED;

  useEffect(() => {
    if (!strategy || !canvas.current) return;
    const w = new WordWall(canvas.current, strategy.answers);
    wall.current = w;
    return () => {
      running.current?.abort();
      w.destroy();
      wall.current = null;
    };
  }, [strategy]);

  async function hide(raw: string) {
    const word = raw.trim().toLowerCase();
    if (!strategy || !counts || !wall.current) return;
    if (!/^[a-z]{5}$/.test(word)) return setError('Type a five-letter word.');
    if (!counts.has(word)) return setError(`${word.toUpperCase()} isn't one of Wordle's ${count(counts.size)} original answers. Try another word.`);

    running.current?.abort();
    const run = new AbortController();
    running.current = run;
    const { signal } = run;
    setError('');
    setInput(word);
    setSecret(word);
    setTurns([]);
    setGuessing('');
    setLeft(strategy.answers.length);
    wall.current.reset(word);
    // On small screens, bring the board and the wall into view together.
    stage.current?.scrollIntoView({ block: 'nearest' });

    try {
      await pause(700, signal);
      for (const turn of solve(strategy, word)) {
        setGuessing(turn.guess);
        await pause(450, signal);
        setGuessing('');
        setTurns((t) => [...t, turn]);
        await wall.current.split(turn.guess, word, signal);
        setLeft(turn.left);
        await pause(400, signal);
      }
    } catch (e) {
      if (!signal.aborted) throw e;
    }
  }

  function pick(filter: (n: number) => boolean) {
    if (!counts) return;
    const words = [...counts].filter(([w, n]) => filter(n) && w !== secret).map(([w]) => w);
    hide(words[Math.floor(Math.random() * words.length)]);
  }

  let verdict = '';
  if (done && counts && left === 1) {
    const all = [...counts.values()];
    const sooner = all.filter((n) => n < turns.length).length;
    const same = all.filter((n) => n === turns.length).length;
    verdict = turns.length === 5
      ? `${secret.toUpperCase()} lasted five guesses, the longest possible. Only ${same} words do that.`
      : `Found ${secret.toUpperCase()} in ${turns.length}. ${sooner === 0 ? `Only ${same} words are caught that fast.` : `It outlasted ${Math.round((sooner / all.length) * 100)}% of words. Can you find one that takes five?`}`;
  }

  const button = 'rounded-lg px-4 h-11 font-semibold cursor-pointer transition-colors disabled:opacity-50 disabled:cursor-default';

  return (
    <div>
      <form
        onSubmit={(e) => { e.preventDefault(); hide(input); }}
        className="flex flex-wrap items-center gap-2"
      >
        <label htmlFor="secret-word" className="sr-only">Secret word</label>
        <input
          id="secret-word"
          value={input}
          onChange={(e) => { setInput(e.target.value.replace(/[^a-z]/gi, '').slice(0, 5)); setError(''); }}
          placeholder="Your word"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          aria-invalid={!!error}
          aria-describedby="secret-error"
          className="h-11 w-36 rounded-lg border-2 border-slate-400 dark:border-slate-600 bg-transparent px-3 text-lg font-bold uppercase text-slate-900 dark:text-slate-100 placeholder:normal-case placeholder:font-normal placeholder:text-base placeholder:text-slate-500 dark:placeholder:text-slate-400"
        />
        <button type="submit" disabled={!strategy} className={`${button} bg-[#3f7a3a] hover:bg-[#356831] text-white`}>Hide it</button>
        <button type="button" disabled={!strategy} onClick={() => pick(() => true)} className={`${button} border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800`}>Pick one for me</button>
        <button type="button" disabled={!strategy} onClick={() => pick((n) => n === 5)} className={`${button} border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800`}>Make it sweat</button>
      </form>
      <p id="secret-error" role="alert" className="min-h-6 mt-2 text-sm text-red-700 dark:text-red-400">
        {failed ? 'The word list could not be loaded. Reload the page to try again.' : error}
      </p>

      <div ref={stage} className="scroll-mt-24 scroll-mb-4 mt-2 grid lg:grid-cols-[15rem_1fr] gap-6 lg:gap-10 items-start">
        <div>
          <div className="flex lg:block items-baseline gap-3 mb-3">
            <p className="text-4xl lg:text-5xl font-bold tabular-nums text-slate-900 dark:text-slate-100">{count(left ?? 2315)}</p>
            <p className="text-slate-600 dark:text-slate-400">{left === 1 ? 'word left' : 'words it could be'}</p>
          </div>
          <div className="space-y-1">
            {[0, 1, 2, 3, 4].map((i) => {
              const turn = turns[i];
              return (
                <div key={i} className="grid grid-cols-[11rem_1fr] lg:grid-cols-[10.5rem_1fr] items-center gap-3">
                  <TileRow word={turn?.guess ?? (i === turns.length ? guessing : '')} pattern={turn?.pattern} />
                  <span className="text-sm tabular-nums text-slate-600 dark:text-slate-400">
                    {turn && (turn.pattern === SOLVED ? 'Found' : (i < turns.length - 1 || left === turn.left) && `${count(turn.left)} left`)}
                  </span>
                </div>
              );
            })}
          </div>
          <p role="status" className="mt-4 lg:min-h-24 font-semibold leading-snug text-slate-900 dark:text-slate-100">{verdict}</p>
        </div>

        <canvas
          ref={canvas}
          aria-hidden="true"
          onClick={(e) => {
            if (secret && !done) return;
            const box = e.currentTarget.getBoundingClientRect();
            const word = wall.current?.wordAt(e.clientX - box.left, e.clientY - box.top);
            if (word && word !== secret) hide(word);
          }}
          className={`block w-full h-[24rem] lg:h-[34rem] ${secret && !done ? '' : 'cursor-pointer'}`}
        />
      </div>
    </div>
  );
}

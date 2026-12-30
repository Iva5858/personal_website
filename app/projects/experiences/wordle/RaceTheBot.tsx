'use client';

import { useRef, useState } from 'react';
import { SOLVED, feedback, loadExtraGuesses, solve, type Strategy, type Turn } from './solver';
import { TileRow } from './TileRow';

const KEYS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];
const ROWS = [0, 1, 2, 3, 4, 5];
const KEY_COLOR: Record<string, string> = {
  '0': 'bg-slate-500 dark:bg-slate-800 text-white dark:text-slate-500',
  '1': 'bg-[#c9b458] text-slate-950',
  '2': 'bg-[#6aaa64] text-slate-950',
};

type Mine = { guess: string; pattern: string };

function Board({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <div className="w-full max-w-60">
      <h3 className="mb-2 font-medium text-slate-900 dark:text-slate-100">{name}</h3>
      <div className="space-y-1">{children}</div>
    </div>
  );
}

export function RaceTheBot({ strategy }: { strategy: Strategy | null }) {
  const [secret, setSecret] = useState('');
  const [bot, setBot] = useState<Turn[]>([]);
  const [mine, setMine] = useState<Mine[]>([]);
  const [draft, setDraft] = useState('');
  const [message, setMessage] = useState('');
  const [score, setScore] = useState({ you: 0, bot: 0, ties: 0 });
  const [allowed, setAllowed] = useState<Set<string> | null>(null);
  const area = useRef<HTMLDivElement>(null);

  const won = mine.at(-1)?.pattern === SOLVED;
  const over = won || mine.length === 6;

  async function start() {
    if (!strategy) return;
    if (!allowed) {
      try {
        setAllowed(new Set([...strategy.answers, ...(await loadExtraGuesses())]));
      } catch {
        setMessage('The word list could not be loaded. Try again.');
        return;
      }
    }
    const word = strategy.answers[Math.floor(Math.random() * strategy.answers.length)];
    setSecret(word);
    setBot(solve(strategy, word));
    setMine([]);
    setDraft('');
    setMessage('The bot guesses each time you do. You only see its colors until the end.');
    area.current?.focus({ preventScroll: true });
  }

  function press(key: string) {
    if (!secret || over) return;
    if (key === 'back') return setDraft((d) => d.slice(0, -1));
    if (key !== 'enter') return setDraft((d) => (d + key).slice(0, 5));
    if (draft.length < 5) return setMessage('Your guess needs five letters.');
    if (!allowed?.has(draft)) return setMessage(`${draft.toUpperCase()} isn't in the word list.`);

    const next = [...mine, { guess: draft, pattern: feedback(draft, secret) }];
    setMine(next);
    setDraft('');
    const solved = next.at(-1)?.pattern === SOLVED;
    if (!solved && next.length < 6) {
      setMessage(next.length === bot.length ? 'The bot has it. You can still finish.' : '');
      return;
    }
    const result = !solved || next.length > bot.length ? 'bot' : next.length < bot.length ? 'you' : 'ties';
    setScore((s) => ({ ...s, [result]: s[result] + 1 }));
    setMessage({
      bot: `The bot wins: it needed ${bot.length}, ${solved ? `you needed ${next.length}` : `you ran out of guesses. The word was ${secret.toUpperCase()}`}.`,
      you: `You beat the bot, ${next.length} to ${bot.length}. Over all ${strategy?.answers.length.toLocaleString('en-US')} words nothing beats it, but on one word you can.`,
      ties: `A tie at ${next.length}.`,
    }[result]);
  }

  const keyColors: Record<string, string> = {};
  for (const { guess, pattern } of mine) {
    for (let i = 0; i < 5; i++) if (pattern[i] > (keyColors[guess[i]] ?? '')) keyColors[guess[i]] = pattern[i];
  }

  const keyClass = 'h-12 min-w-0 flex-1 rounded font-bold uppercase cursor-pointer touch-manipulation select-none disabled:cursor-default';
  const blank = 'bg-slate-200 dark:bg-slate-600 text-slate-900 dark:text-slate-100';

  return (
    <div
      ref={area}
      tabIndex={-1}
      onKeyDown={(e) => {
        if (e.metaKey || e.ctrlKey || e.altKey || !secret || over) return;
        const key = e.key === 'Backspace' ? 'back' : e.key === 'Enter' ? 'enter' : /^[a-z]$/i.test(e.key) ? e.key.toLowerCase() : null;
        if (!key) return;
        // Enter on a focused on-screen key presses that key; everywhere else it submits the guess.
        if (key === 'enter' && e.target !== e.currentTarget) return;
        e.preventDefault();
        press(key);
      }}
      className="outline-none"
    >
      <div className="grid grid-cols-2 gap-6 sm:gap-12 sm:max-w-xl">
        <Board name="You">
          {ROWS.map((i) => <TileRow key={i} word={mine[i]?.guess ?? (i === mine.length && !over ? draft : '')} pattern={mine[i]?.pattern} />)}
        </Board>
        <Board name="Bot">
          {ROWS.map((i) => {
            const turn = over || i < mine.length ? bot[i] : undefined;
            return <TileRow key={i} word={over ? turn?.guess : ''} pattern={turn?.pattern} />;
          })}
        </Board>
      </div>

      <p role="status" className="mt-5 min-h-12 max-w-xl font-semibold text-slate-900 dark:text-slate-100">{message}</p>

      {(!secret || over) && (
        <div className="flex flex-wrap items-center gap-4">
          <button type="button" onClick={start} disabled={!strategy} className="h-12 px-6 rounded-lg bg-[#3f7a3a] hover:bg-[#356831] text-white font-bold cursor-pointer disabled:opacity-50">
            {secret ? 'Next word' : 'Start the race'}
          </button>
          {secret && (
            <p className="tabular-nums text-slate-600 dark:text-slate-400">You {score.you}, bot {score.bot}, tied {score.ties}</p>
          )}
        </div>
      )}

      {secret && !over && (
        <div className="max-w-xl space-y-1.5">
          {KEYS.map((row, r) => (
            <div key={row} className={`flex gap-1 sm:gap-1.5 ${r === 1 ? 'px-[4%]' : ''}`}>
              {r === 2 && <button type="button" onClick={() => press('enter')} className={`${keyClass} flex-[1.7] text-xs ${blank}`}>Enter</button>}
              {[...row].map((k) => (
                <button key={k} type="button" onClick={() => press(k)} className={`${keyClass} ${KEY_COLOR[keyColors[k]] ?? blank}`}>{k}</button>
              ))}
              {r === 2 && <button type="button" onClick={() => press('back')} aria-label="Delete letter" className={`${keyClass} flex-[1.7] ${blank}`}>⌫</button>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

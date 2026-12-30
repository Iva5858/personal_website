'use client';

import { useEffect, useState } from 'react';

interface Paper { generatedAt: string; dates: string[]; spy: number[]; strategies: { name: string; dates: string[]; returns: number[] }[] }

const pct = (v: number) => `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v).toFixed(1)}%`;
const day = (d: string) => new Date(`${d}T12:00:00`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

/** Paper-trading returns, read from the file written by publish_paper.py in the stock project. */
export function PaperStrip() {
  const [paper, setPaper] = useState<Paper | null>(null);
  const [now, setNow] = useState(0);
  useEffect(() => {
    fetch('/data/stock/paper.json').then((r) => (r.ok ? r.json() : null)).then((p) => { setPaper(p); setNow(Date.now()); }, () => {});
  }, []);
  if (!paper) return null;

  const last = paper.dates[paper.dates.length - 1];
  const old = now - new Date(`${last}T21:00:00Z`).getTime() > 5 * 86_400_000;
  const rows = [{ name: 'S&P 500 (SPY)', value: paper.spy[paper.spy.length - 1], spy: true },
    ...paper.strategies.map((s) => ({ name: s.name, value: s.returns[s.returns.length - 1], spy: false }))].sort((a, b) => b.value - a.value);
  const top = Math.max(1, ...rows.map((r) => Math.abs(r.value)));

  return (
    <div className="mb-12 max-w-3xl">
      <h3 className="mb-2 font-medium text-slate-900 dark:text-slate-100">Trading with pretend money</h3>
      <p className="mb-5 leading-relaxed text-slate-600 dark:text-slate-400">
        The strategies worth watching now trade on live prices with no real money. Returns from {day(paper.dates[0])} to {day(last)}, {paper.dates.length} market closes.{' '}
        {paper.dates.length < 60 && 'That is far too short to mean anything; it is here so the record is public from the start.'}
        {old && ' These figures have not been updated recently.'}
      </p>
      <table className="w-full text-left text-slate-700 dark:text-slate-300">
        <thead className="sr-only"><tr><th>Strategy</th><th>Return</th></tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.name} className={r.spy ? 'font-bold text-slate-900 dark:text-white' : ''}>
              <td className="w-[45%] py-1 pr-3">{r.name}</td>
              <td className="py-1">
                <span className="flex items-center gap-3">
                  <span className="w-14 shrink-0 text-right tabular-nums">{pct(r.value)}</span>
                  <span className={`block h-3 ${r.value < 0 ? 'bg-slate-400' : r.spy ? 'bg-[#a3122a]' : 'bg-[#e9a27a]'}`} style={{ width: `${(Math.abs(r.value) / top) * 60}%` }} />
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

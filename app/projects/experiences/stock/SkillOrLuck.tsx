'use client';

import { useEffect, useMemo, useState } from 'react';
import { coinTrader, type Trader } from './market';

interface Trials { luckBar: number; spy: [number, number]; trials: number[]; strategies: { name: string; before: number; after: number }[] }

const LO = -1.4, HI = 1.4, W = 700, H = 250;
const x = (v: number) => ((Math.max(LO, Math.min(HI, v)) - LO) / (HI - LO)) * W;
const NAMES: Record<string, string> = { rd_intensity: 'R&D intensity', quality_value: 'Quality and value' };
const fmt = (v: number) => v.toFixed(2).replace('-', '−');

/** Piles dots into columns, one dot per strategy. */
function stack(values: number[], step = 0.05) {
  const height = new Map<number, number>();
  return values.map((v) => {
    const bin = Math.round(v / step), n = height.get(bin) ?? 0;
    height.set(bin, n + 1);
    return { cx: x(bin * step), cy: H - 7 - n * 7.4 };
  });
}

function Dots({ values, best, label, luckBar }: { values: number[]; best: number; label: string; luckBar?: number }) {
  const dots = useMemo(() => stack(values), [values]);
  return (
    <svg viewBox={`-10 0 ${W + 20} ${H + 46}`} role="img" aria-label={label} className="w-full">
      {[-1, -0.5, 0, 0.5, 1].map((t) => (
        <g key={t}>
          <line x1={x(t)} x2={x(t)} y1={20} y2={H} stroke="#1d1a16" strokeOpacity={t ? 0.14 : 0.45} />
          <text x={x(t)} y={H + 34} textAnchor="middle" fill="#1d1a16" className="text-[19px] max-sm:text-[30px]">{fmt(t).replace(/0$/, '')}</text>
        </g>
      ))}
      {luckBar && (
        <g>
          <line x1={x(luckBar)} x2={x(luckBar)} y1={26} y2={H} stroke="#a3122a" strokeWidth={2.5} strokeDasharray="7 5" />
          <text x={x(luckBar) + 6} y={20} textAnchor="end" fontWeight={700} fill="#a3122a" className="text-[19px] max-sm:text-[30px]">Best expected from luck: {luckBar.toFixed(2)}</text>
        </g>
      )}
      <line x1={0} x2={W} y1={H} y2={H} stroke="#1d1a16" />
      {dots.map((d, i) => <circle key={i} cx={d.cx} cy={d.cy} r={i === best ? 6 : 3.4} fill={i === best ? '#a3122a' : '#1d1a16'} fillOpacity={i === best ? 1 : 0.72} style={{ transition: 'cx 700ms, cy 700ms' }} className="motion-reduce:!transition-none" />)}
    </svg>
  );
}

type View = 'coins' | 'before' | 'after';
const VIEWS: { id: View; label: string }[] = [
  { id: 'coins', label: '215 coin-flippers' },
  { id: 'before', label: 'My 215 backtests' },
  { id: 'after', label: 'My strategies after 2018' },
];
const top = (values: number[]) => values.indexOf(Math.max(...values));

export function SkillOrLuck() {
  const [view, setView] = useState<View>('coins');
  const [traders, setTraders] = useState<Trader[]>([]);
  const [data, setData] = useState<Trials | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const flip = () => setTraders(Array.from({ length: 215 }, coinTrader));
    fetch('/data/stock/trials.json').then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((d) => { setData(d); flip(); }, () => { setFailed(true); flip(); });
  }, []);

  const coins = useMemo(() => traders.map((t) => t.before), [traders]);
  const values = useMemo(() => (view === 'coins' ? coins : view === 'before' ? data?.trials : data?.strategies.map((s) => s.after)) ?? [], [view, coins, data]);
  const star = traders[top(coins)];
  const named = data?.strategies[top(data.strategies.map((s) => s.before))];
  const best = view === 'after' && data && named ? data.strategies.indexOf(named) : top(values);

  return (
    <div>
      <div className="flex flex-wrap gap-3" role="group" aria-label="What to show">
        {VIEWS.map((v) => (
          <button key={v.id} type="button" aria-pressed={view === v.id} disabled={v.id !== 'coins' && !data} onClick={() => setView(v.id)}
            className={`cursor-pointer border-2 border-[#1d1a16] px-4 py-2.5 font-bold disabled:cursor-default disabled:opacity-40 ${view === v.id ? 'bg-[#1d1a16] text-[#ffd8bd]' : 'hover:bg-[#1d1a16]/10'}`}>{v.label}</button>
        ))}
      </div>
      {failed && <p className="mt-4">The backtest results could not load. Reload the page to try again.</p>}
      <p role="status" className="mt-6 min-h-28 max-w-3xl text-lg leading-relaxed sm:min-h-20">
        {view === 'coins' && star && <>Each dot flips a coin every day from 2000 to 2017: heads makes 1%, tails loses 1%. None of them knows anything, yet the best scores <strong>{fmt(star.before)}</strong>{data && star.before > data.spy[0] ? <>, ahead of the S&P 500’s {fmt(data.spy[0])}</> : null}. Over the next years the same coin scores {fmt(star.after)}.</>}
        {view === 'before' && data && <>Every dot is a strategy variant I really tested. The best scored <strong>{fmt(Math.max(...data.trials))}</strong>, barely above the {data.luckBar.toFixed(2)} that luck alone would be expected to produce. The bar is higher than for the coins because my strategies differ far more from one another.</>}
        {view === 'after' && data && named && <>The {data.strategies.length} named strategies in years they had not seen. The red one, {NAMES[named.name] ?? named.name}, went from {fmt(named.before)} to <strong>{fmt(named.after)}</strong>; the S&P 500 scored {fmt(data.spy[1])}.</>}
      </p>
      <Dots values={values} best={best} luckBar={view === 'before' ? data?.luckBar : undefined}
        label={`Sharpe ratios of ${values.length} ${view === 'coins' ? 'coin-flippers' : 'real strategies'}`} />
      <p className="mt-1 text-sm">Sharpe ratio: yearly return earned per unit of risk. Zero means no better than cash. Red marks the best one before 2018.</p>
    </div>
  );
}

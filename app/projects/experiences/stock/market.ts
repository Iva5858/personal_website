/** Trading days before 2018 in the real backtests, and in the test period after. */
export const BEFORE = 4526;
export const AFTER = 2251;
const YEAR = 252;

export interface Trader { before: number; after: number }

/** One coin flip a day: heads the trader makes 1%, tails they lose 1%. No skill at all. */
function flips(days: number) {
  let sum = 0;
  for (let d = 0; d < days; d++) sum += Math.random() < 0.5 ? 1 : -1;
  const mean = sum / days;
  return (mean / Math.sqrt(1 - mean * mean)) * Math.sqrt(YEAR); // yearly Sharpe ratio
}

export function coinTrader(): Trader {
  return { before: flips(BEFORE), after: flips(AFTER) };
}

/** 58915 -> "58.9K". Rounds down, so a count is never overstated. */
export function formatViews(n: number): string {
  if (n < 1000) return String(n);
  const [size, unit] = n < 1_000_000 ? [1000, 'K'] : [1_000_000, 'M'];
  return `${Math.floor((n / Number(size)) * 10) / 10}${unit}`;
}

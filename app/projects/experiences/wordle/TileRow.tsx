const COLORS: Record<string, string> = {
  '0': 'bg-[#787c7e] border-[#787c7e] text-white',
  '1': 'bg-[#c9b458] border-[#c9b458] text-white',
  '2': 'bg-[#6aaa64] border-[#6aaa64] text-white',
};
const NAMES: Record<string, string> = { '0': 'gray', '1': 'yellow', '2': 'green' };

/** One row of a Wordle board. With a pattern but no word, only the colors show. */
export function TileRow({ word = '', pattern = '' }: { word?: string; pattern?: string }) {
  const label = pattern
    ? [...pattern].map((c, i) => `${word[i] ? `${word[i].toUpperCase()} ` : ''}${NAMES[c]}`).join(', ')
    : word || 'empty';
  return (
    <div className="grid grid-cols-5 gap-1" role="img" aria-label={label}>
      {[0, 1, 2, 3, 4].map((i) => (
        <span
          key={i}
          style={{ transitionDelay: pattern ? `${i * 110}ms` : '0ms' }}
          className={`aspect-square flex items-center justify-center border-2 text-lg font-bold uppercase leading-none transition-colors duration-200 ${
            pattern ? COLORS[pattern[i]]
              : word[i] ? 'border-slate-500 text-slate-900 dark:text-slate-100'
              : 'border-slate-200 dark:border-slate-700'
          }`}
        >
          {word[i]}
        </span>
      ))}
    </div>
  );
}

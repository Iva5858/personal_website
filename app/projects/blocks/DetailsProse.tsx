/**
 * Renders a project's plain-text `details`. Blank lines separate sections;
 * a section's first line is its heading, and lines starting with "- " are list items.
 * A section of a single line is a plain paragraph.
 */
export function DetailsProse({ text }: { text: string }) {
  return (
    <div className="space-y-8">
      {text.trim().split(/\n\s*\n/).map((section) => {
        const [heading, ...lines] = section.split('\n');
        if (!lines.length) return <p key={heading} className="text-slate-600 dark:text-slate-400 leading-relaxed">{heading}</p>;
        const items = lines.filter((l) => l.startsWith('- '));
        const prose = lines.filter((l) => !l.startsWith('- '));
        return (
          <section key={heading}>
            <h3 className="font-medium text-slate-900 dark:text-slate-100 mb-2">{heading}</h3>
            {prose.map((l) => <p key={l} className="text-slate-600 dark:text-slate-400 leading-relaxed">{l}</p>)}
            {items.length > 0 && (
              <ul className="space-y-1.5 list-disc pl-5 marker:text-slate-400 text-slate-600 dark:text-slate-400 leading-relaxed">
                {items.map((l) => <li key={l}>{l.slice(2)}</li>)}
              </ul>
            )}
          </section>
        );
      })}
    </div>
  );
}

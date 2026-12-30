'use client';

import { useEffect, useState } from 'react';

type Point = [number, number];
interface View { points: Point[]; sameTopic: number; questions: { text: string; at: Point; found: number[] }[] }
interface Notes { notes: { topic: string; title: string; summary: string; caption: string }[]; views: { summary: View; caption: View } }

const INK: Record<string, string> = { Cooking: '#c2410c', 'Machine learning': '#1d4ed8', Career: '#7e22ce', Fitness: '#15803d', Travel: '#be185d' };
const at = ([x, y]: Point) => ({ x: 30 + x * 640, y: 26 + y * 408 });

export function NoteMap() {
  const [data, setData] = useState<Notes | null>(null);
  const [failed, setFailed] = useState(false);
  const [mode, setMode] = useState<'summary' | 'caption'>('summary');
  const [asked, setAsked] = useState<number | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => {
    fetch('/data/notes/notes.json').then((r) => (r.ok ? r.json() : Promise.reject(r.status))).then(setData, () => setFailed(true));
  }, []);
  if (!data) return <p className="min-h-96">{failed ? 'The notes could not load. Reload the page to try again.' : 'Loading the notes…'}</p>;

  const view = data.views[mode], question = asked === null ? null : view.questions[asked];
  const shown = question ? question.found : open === null ? [] : [open];
  const spot = question && at(question.at);
  const glide = { transition: 'transform 900ms cubic-bezier(.2,.8,.2,1)' };

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_21rem]">
      <div>
        <div role="group" aria-label="What each star's position is based on" className="mb-4 inline-flex border-2 border-[#14284b]">
          {(['summary', 'caption'] as const).map((m) => (
            <button key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)}
              className={`cursor-pointer px-4 py-2.5 font-semibold ${mode === m ? 'bg-[#14284b] text-white' : 'hover:bg-[#14284b]/10'}`}>
              {m === 'summary' ? 'Extracted summaries' : 'Raw captions'}
            </button>
          ))}
        </div>
        <p role="status" className="mb-3 min-h-12 max-w-2xl leading-relaxed">
          {mode === 'summary' ? 'Placed by the summary the bot writes.' : 'Placed by the original caption, hashtags and all.'} {view.sameTopic} of {data.notes.length} notes have a closest neighbor on the same topic.
        </p>
        <svg viewBox="0 0 700 460" className="w-full border-2 border-[#14284b] bg-white/50" role="img" aria-label="Notes placed so that similar meanings sit close together">
          {spot && question.found.map((i) => { const p = at(view.points[i]); return <line key={i} x1={spot.x} y1={spot.y} x2={p.x} y2={p.y} stroke="#14284b" strokeWidth={2} />; })}
          {data.notes.map((n, i) => {
            const p = at(view.points[i]), lit = shown.includes(i);
            return (
              <g key={n.title} style={{ ...glide, transform: `translate(${p.x}px, ${p.y}px)` }} className="cursor-pointer motion-reduce:!transition-none" onClick={() => { setOpen(i); setAsked(null); }}>
                <circle r={18} fill="transparent" />
                <path d="M0-11 2.8-2.8 11 0 2.8 2.8 0 11-2.8 2.8-11 0-2.8-2.8z" fill={INK[n.topic]} opacity={shown.length && !lit ? 0.35 : 1} transform={lit ? 'scale(1.6)' : undefined} />
              </g>
            );
          })}
          {spot && <circle cx={spot.x} cy={spot.y} r={9} fill="#fff" stroke="#14284b" strokeWidth={4} />}
        </svg>
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold">
          {Object.entries(INK).map(([topic, color]) => <li key={topic} style={{ color }}>✦ {topic}</li>)}
        </ul>
      </div>
      <div>
        <h2 className="mb-3 font-medium">Ask the archive</h2>
        <ul className="space-y-2">
          {view.questions.map((q, i) => (
            <li key={q.text}>
              <button type="button" aria-pressed={asked === i} onClick={() => { setAsked(i); setOpen(null); }}
                className={`w-full cursor-pointer border-2 border-[#14284b] px-3 py-2 text-left leading-snug ${asked === i ? 'bg-[#14284b] text-white' : 'hover:bg-white/60'}`}>{q.text}</button>
            </li>
          ))}
        </ul>
        {shown.length > 0 && (
          <div className="mt-6" aria-live="polite">
            <h3 className="mb-2 font-medium">{question ? 'Closest notes' : 'This note'}</h3>
            <ol className="space-y-3">
              {shown.map((i) => (
                <li key={i} className="border-l-4 pl-3" style={{ borderColor: INK[data.notes[i].topic] }}>
                  <p className="font-semibold">{data.notes[i].title}</p>
                  <p className="text-sm leading-relaxed">{data.notes[i][mode]}</p>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </div>
  );
}

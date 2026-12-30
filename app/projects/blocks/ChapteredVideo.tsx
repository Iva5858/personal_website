'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { YouTubeVideo } from '../data';

const timestamp = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

/** YouTube video with clickable chapters. Nothing loads from YouTube until the visitor presses play. */
export function ChapteredVideo({ video, poster }: { video: YouTubeVideo; poster: string }) {
  const [start, setStart] = useState<number | null>(null);

  return (
    <div className={video.chapters ? 'grid lg:grid-cols-[1fr_17rem] gap-4' : ''}>
      <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-900">
        {start === null ? (
          <button
            type="button"
            onClick={() => setStart(0)}
            className="group absolute inset-0 cursor-pointer focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-amber-400"
            aria-label={`Play video: ${video.title}`}
          >
            <Image src={poster} alt="" fill priority sizes="(min-width: 1024px) 800px, 100vw" className="object-cover" />
            <span className="absolute bottom-4 right-4 flex items-center gap-2 rounded-lg bg-amber-400 px-4 py-2.5 text-sm font-bold text-slate-950 group-hover:bg-amber-300 transition-colors">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M5 3.5v13l11-6.5z" />
              </svg>
              Play video
            </span>
          </button>
        ) : (
          <iframe
            key={start}
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&start=${start}`}
            title={video.title}
            className="absolute inset-0 w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        )}
      </div>

      {video.chapters && (
        <div className="relative max-h-56 lg:max-h-none">
          <ol className="max-h-56 lg:max-h-none lg:absolute lg:inset-0 overflow-y-auto" aria-label="Video chapters">
            {video.chapters.map((c) => (
              <li key={c.at}>
                <button
                  type="button"
                  onClick={() => setStart(c.at)}
                  aria-current={start === c.at || undefined}
                  className="w-full flex gap-3 rounded-lg px-3 py-2 text-left text-sm cursor-pointer text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 aria-[current]:bg-amber-400 aria-[current]:text-slate-950 transition-colors"
                >
                  <span className="w-9 shrink-0 tabular-nums opacity-70">{timestamp(c.at)}</span>
                  {c.label}
                </button>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}

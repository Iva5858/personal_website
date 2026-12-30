'use client';

import { useEffect, useRef, useState } from 'react';

/** Juan walking on the lab table. Plays by itself unless the visitor prefers no motion. */
export function LabClip() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) video.current?.play().catch(() => {});
  }, []);

  const toggle = () => {
    if (playing) video.current?.pause(); else video.current?.play().catch(() => {});
  };

  return (
    <div className="overflow-hidden rounded-md">
      <video ref={video} src="/images/home/juan_lab.mp4" poster="/images/home/juan_lab.jpg" muted loop playsInline preload="metadata"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        aria-label="Isaac at a lab table while Juan, a small two-legged robot, walks along a tape measure"
        className="block aspect-[4/3] w-full bg-slate-200 object-cover object-[22%_50%] sm:aspect-[2/1]" />
      <button type="button" onClick={toggle} aria-label={playing ? 'Pause the video' : 'Play the video'}
        className="absolute right-3 top-3 z-10 flex size-10 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-black">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
          <path d={playing ? 'M2 1h3.5v12H2zM8.5 1H12v12H8.5z' : 'M3 1l10 6-10 6z'} />
        </svg>
      </button>
    </div>
  );
}

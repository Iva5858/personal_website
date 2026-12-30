'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

/** The reel is a real clip of Juan (project 9) under a made-up, misleading caption. */
const VIDEO = '/images/projects/project9/juan_walking.mp4';
/** 5 x 5 sheet of the frames NoCap's sampling rule picks from that clip: every 13th of 332. */
const SHEET = '/images/projects/project5/reel_frames.jpg';
const FRAMES = 25, EVERY = 13, FPS = 30;

type Box = { x: number; y: number; w: number; h: number; label: string };
type Finding = {
  claim: string;
  from: 'On-screen text' | 'Voice-over' | 'Caption';
  verdict: 'False' | 'Misleading' | 'True';
  reply: string;
  evidence: string;
  settledBy: 'frames' | 'search';
  boxes?: Box[];
};

const ON_SCREEN = '$50,000 human-sized robot 😳', VOICE = 'Nobody programmed its steps. It learned to walk by trial and error.', CAPTION = 'Zero humans involved 🤖 the future is here';
const EVIDENCE_FRAME = 11;
const FINDINGS: Finding[] = [
  { claim: 'The robot is human-sized', from: 'On-screen text', verdict: 'False', settledBy: 'frames',
    reply: 'It is not human-sized. It walks on a table, next to a laptop, and is 43 cm tall.',
    evidence: 'The robot and the laptop share a table, so the picture alone rules this out.',
    boxes: [{ x: 33.5, y: 38, w: 10, h: 39, label: 'Robot' }, { x: 68, y: 54, w: 17, h: 28, label: 'Laptop' }] },
  { claim: 'Zero humans are involved', from: 'Caption', verdict: 'Misleading', settledBy: 'frames',
    reply: '“Zero humans” is misleading. The robot runs its own walking policy, but someone is at the laptop.',
    evidence: 'A person is in all 25 frames, with a hand on the laptop in this one.',
    boxes: [{ x: 78, y: 0, w: 22, h: 100, label: 'Person' }] },
  { claim: 'It costs $50,000', from: 'On-screen text', verdict: 'False', settledBy: 'search',
    reply: 'The price is far off. Its builder lists $500–600 in parts.',
    evidence: 'No frame shows a price, so this one needed a search. The builder’s page lists the cost of the parts.' },
  { claim: 'It learned to walk by trial and error', from: 'Voice-over', verdict: 'True', settledBy: 'search',
    reply: 'The voice-over is right: it learned by trial and error, over about 10 billion steps in a simulator.',
    evidence: 'A video cannot show how something was trained. The project’s write-up describes it: reinforcement learning in simulation.' },
];
const TONE = { False: 'bg-[#ff3131] text-black', Misleading: 'bg-[#ffc44d] text-black', True: 'bg-[#9fe8b5] text-black' };

// One clock drives the whole check. Units are ticks of 110 ms.
const TICK = 110, CLAIMS_AT = 32, SEARCH_AT = 42, REPLY_AT = 56;

const sheetStyle = (i: number) => ({
  backgroundImage: `url(${SHEET})`,
  backgroundSize: '500% 500%',
  backgroundPosition: `${(i % 5) * 25}% ${Math.floor(i / 5) * 25}%`,
});

function Avatar() {
  return <Image src="/images/projects/project5/nocap_logo.png" alt="" width={36} height={36} className="size-9 rounded-full bg-[#aebcf2] object-contain p-1" />;
}

function Reel() {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) video.current?.play().catch(() => {});
  }, []);
  return <video ref={video} src={VIDEO} muted loop playsInline controls preload="auto" className="aspect-video w-full bg-black" aria-label="A small two-legged robot walks across a lab table while a person works at a laptop" />;
}

export function ShareAReel() {
  const [tick, setTick] = useState<number | null>(null);
  const [frame, setFrame] = useState(EVIDENCE_FRAME);
  const [picked, setPicked] = useState(0);
  const running = tick !== null && tick < REPLY_AT, done = tick !== null && !running;

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setTick((v) => Math.min(REPLY_AT, (v ?? 0) + 1)), TICK);
    return () => clearInterval(t);
  }, [running]);

  const send = () => {
    setPicked(0);
    setFrame(EVIDENCE_FRAME);
    setTick(window.matchMedia('(prefers-reduced-motion: reduce)').matches ? REPLY_AT : 0);
  };
  const pick = (i: number) => { setPicked(i); setFrame(EVIDENCE_FRAME); };

  const now = tick ?? 0, taken = Math.min(FRAMES, now), shown = running ? Math.max(0, taken - 1) : frame;
  const stage = tick === null ? '' : now < CLAIMS_AT ? 'Reading the reel' : now < SEARCH_AT ? 'Pulling out the claims' : now < REPLY_AT ? 'Searching for evidence' : 'Reply sent';
  const finding = FINDINGS[picked];
  const boxes = done && frame === EVIDENCE_FRAME ? finding.boxes ?? [] : [];

  return (
    <div className="grid gap-10 lg:grid-cols-[21rem_minmax(0,1fr)] lg:gap-14">
      {/* The phone */}
      <div className="mx-auto w-full max-w-[21rem]">
        <div className="flex min-h-[33rem] flex-col overflow-hidden rounded-[2.25rem] border-4 border-black bg-black">
          {tick === null ? (
            <>
              <div className="flex flex-1 flex-col justify-center">
                <p className="px-6 pb-5 text-center text-2xl font-extrabold leading-tight">{ON_SCREEN}</p>
                <Reel />
                <p className="px-6 pt-5 text-center text-base font-semibold leading-snug"><span className="sr-only">Voice-over: </span>“{VOICE}”</p>
              </div>
              <div className="p-5">
                <p className="text-sm leading-snug"><strong>robots.daily</strong> {CAPTION}</p>
                <button type="button" onClick={send} className="mt-4 w-full cursor-pointer rounded-full bg-[#ff3131] py-3.5 text-lg font-bold text-black hover:bg-[#ff6a6a]">Send to @project_nocap</button>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center gap-3 border-b border-white/15 px-5 py-4"><Avatar /><p className="font-bold">project_nocap</p></div>
              <div className="flex-1 space-y-3 p-4" role="group" aria-label="Chat with project_nocap">
                <div className="ml-auto w-44 overflow-hidden rounded-2xl bg-[#26262b]">
                  <div className="aspect-video bg-cover" style={sheetStyle(0)} />
                  <p className="truncate px-3 py-2 text-xs"><strong>robots.daily</strong> {CAPTION}</p>
                </div>
                {running
                  ? <p className="w-fit rounded-2xl bg-[#26262b] px-4 py-2.5 text-sm">{stage}…</p>
                  : (
                    <div className="mr-3 space-y-2 rounded-2xl bg-[#26262b] p-3 text-[0.9rem] leading-snug">
                      <p className="px-1">This reel shows a real walking robot, but the text around it oversells it.</p>
                      {FINDINGS.map((f, i) => (
                        <button key={f.claim} type="button" aria-pressed={i === picked} onClick={() => pick(i)}
                          className={`block w-full cursor-pointer rounded-lg px-2 py-1.5 text-left ${i === picked ? 'bg-white/15' : 'hover:bg-white/10'}`}>• {f.reply}</button>
                      ))}
                      <p className="px-1">For more context:{' '}
                        <Link href="/projects/9" className="underline underline-offset-2">the robot’s page</Link>,{' '}
                        <a href="https://github.com/Iva5858/juan_learns_to_walk" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">its code</a>
                      </p>
                    </div>
                  )}
              </div>
              <div className="p-4">
                <button type="button" onClick={() => setTick(null)} className="w-full cursor-pointer rounded-full border border-white/40 py-2.5 font-semibold hover:bg-white/10">Back to the reel</button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* What NoCap worked from */}
      <div className="min-w-0">
        <p role="status" className="sr-only">{done ? `Reply sent. ${finding.claim}: ${finding.verdict}. ${finding.evidence}` : stage}</p>
        {tick === null ? (
          <div className="flex h-full max-w-xl flex-col justify-center">
            <h2 className="text-2xl font-medium">Watch the reel, then send it</h2>
            <p className="mt-3 text-lg leading-relaxed text-white/85">The video is real. Some of what it says is not. NoCap had to work out which parts from the same things you can see: the picture, the words and the caption.</p>
          </div>
        ) : (
          <>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6">
              <h2 className="text-xl font-medium">{done ? 'Where each finding came from' : stage}</h2>
              <p className="tabular-nums text-white/75">Frame {shown + 1} of {FRAMES}, at {(((shown + 1) * EVERY) / FPS).toFixed(1)} s</p>
            </div>
            <div className="relative mt-3 aspect-video overflow-hidden rounded-lg bg-black" style={sheetStyle(shown)} role="img" aria-label={`Frame ${shown + 1} of the reel${boxes.length ? `, marked: ${boxes.map((b) => b.label).join(' and ')}` : ''}`}>
              {boxes.map((b) => (
                <div key={b.label} className="absolute border-[3px] border-[#ff3131]" style={{ left: `${b.x}%`, top: `${b.y}%`, width: `${b.w}%`, height: `${b.h}%` }}>
                  <span className={`absolute ${b.y > 10 ? '-left-[3px] bottom-full' : 'left-0 top-0'} bg-[#ff3131] px-1.5 text-sm font-bold text-black`}>{b.label}</span>
                </div>
              ))}
            </div>
            <div className="mt-2 grid grid-cols-5 gap-1 sm:grid-cols-[repeat(13,minmax(0,1fr))]">
              {Array.from({ length: FRAMES }, (_, i) => (
                <button key={i} type="button" disabled={!done} onClick={() => setFrame(i)} aria-label={`Show frame ${i + 1}`} aria-pressed={done && i === frame}
                  className={`aspect-video rounded-[3px] bg-[#1e2038] enabled:cursor-pointer ${i === shown ? 'outline-2 outline-white' : 'enabled:hover:opacity-75'}`} style={i < taken ? sheetStyle(i) : undefined} />
              ))}
            </div>

            <dl className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-3">
              {([['On-screen text', ON_SCREEN], ['Voice-over', VOICE], ['Caption', CAPTION]] as const).map(([k, v], i) => (
                <div key={k} className={`border-t-2 pt-2 ${done && finding.from === k ? 'border-[#ff3131]' : 'border-white/25'}`}>
                  <dt className="text-sm text-white/75">{k}</dt>
                  <dd className="mt-0.5 leading-snug">{now > 8 * (i + 1) ? `“${v}”` : '…'}</dd>
                </div>
              ))}
            </dl>

            {now >= CLAIMS_AT && (
              <ul className="mt-6 divide-y divide-white/20 border-y border-white/20">
                {FINDINGS.map((f, i) => now >= CLAIMS_AT + i * 2 && (
                  <li key={f.claim}>
                    <button type="button" disabled={!done} aria-expanded={done && i === picked} onClick={() => pick(i)} className="flex w-full items-center justify-between gap-4 py-3 text-left enabled:cursor-pointer enabled:hover:text-white/80">
                      <span className="font-semibold">{f.claim}</span>
                      <span className={`shrink-0 rounded px-2 py-0.5 text-sm font-bold ${done ? TONE[f.verdict] : 'bg-white/15'}`}>{done ? f.verdict : now >= SEARCH_AT ? 'Searching' : f.from}</span>
                    </button>
                    {done && i === picked && <p className="max-w-2xl pb-4 leading-relaxed text-white/85">{f.evidence} <span className="text-white/75">Settled by {f.settledBy === 'frames' ? 'the frames' : 'searching'}.</span></p>}
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>
    </div>
  );
}

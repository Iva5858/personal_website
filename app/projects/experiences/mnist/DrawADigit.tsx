'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { HIDDEN1, SIDE, loadNetwork, run, toInput, type Network, type Sample } from './network';
import { DOWN, NetworkView, UP, strongest } from './networkView';

const PAD = 280;
const BRUSH = 24; // the original program's brush

/** Paints a 28x28 image. With a neuron's weights, shows where they help or hurt that neuron. */
function paintInput(canvas: HTMLCanvasElement, input: Float32Array | null, weights: Float32Array | null) {
  const ctx = canvas.getContext('2d')!;
  const image = ctx.createImageData(SIDE, SIDE);
  const max = weights ? strongest(weights) : 1;
  for (let i = 0; i < SIDE * SIDE; i++) {
    const ink = input?.[i] ?? 0;
    const w = weights ? weights[i] / max : 0;
    const color = weights ? (w > 0 ? UP : DOWN) : [255, 255, 255];
    const strength = weights ? Math.abs(w) * (0.3 + 0.7 * ink) + ink * 0.15 : ink;
    for (let c = 0; c < 3; c++) image.data[i * 4 + c] = Math.min(255, 10 + color[c] * strength);
    image.data[i * 4 + 3] = 255;
  }
  ctx.putImageData(image, 0, 0);
}

export function DrawADigit() {
  const pad = useRef<HTMLCanvasElement>(null);
  const seen = useRef<HTMLCanvasElement>(null);
  const graph = useRef<HTMLCanvasElement>(null);
  const view = useRef<NetworkView | null>(null);
  const last = useRef<{ x: number; y: number } | null>(null);
  const pending = useRef(0);
  const lesson = useRef<ReturnType<typeof setInterval>>(undefined);

  const [network, setNetwork] = useState<Network | null>(null);
  const [failed, setFailed] = useState(false);
  const [input, setInput] = useState<Float32Array | null>(null);
  const [sample, setSample] = useState<Sample | null>(null);
  const [stageIndex, setStageIndex] = useState(0);
  const [neuron, setNeuron] = useState<number | null>(null);
  const [learning, setLearning] = useState(false);

  const stage = network?.stages[stageIndex] ?? null;
  const activations = useMemo(() => (stage && input ? run(stage, input) : null), [stage, input]);

  const show = useCallback((s: Sample) => {
    const small = document.createElement('canvas');
    small.width = small.height = SIDE;
    const image = new ImageData(SIDE, SIDE);
    s.pixels.forEach((v, i) => image.data.set([255, 255, 255, v * 255], i * 4));
    small.getContext('2d')!.putImageData(image, 0, 0);
    const ctx = pad.current!.getContext('2d')!;
    ctx.clearRect(0, 0, PAD, PAD);
    ctx.drawImage(small, 0, 0, PAD, PAD);
    setSample(s);
    setInput(s.pixels);
  }, []);

  useEffect(() => {
    let active = true;
    const v = new NetworkView(graph.current!);
    view.current = v;
    loadNetwork().then((n) => {
      if (!active) return;
      setNetwork(n);
      setStageIndex(n.stages.length - 1);
      show(n.samples[3]);
    }, () => active && setFailed(true));
    return () => {
      active = false;
      v.destroy();
      cancelAnimationFrame(pending.current);
      clearInterval(lesson.current);
    };
  }, [show]);

  useEffect(() => {
    if (stage) view.current?.update(stage, activations, neuron);
  }, [stage, activations, neuron]);

  useEffect(() => {
    const weights = stage && neuron !== null ? stage.params[0].subarray(neuron * SIDE * SIDE, (neuron + 1) * SIDE * SIDE) : null;
    paintInput(seen.current!, input, weights);
  }, [stage, input, neuron]);

  function clear() {
    pad.current!.getContext('2d')!.clearRect(0, 0, PAD, PAD);
    setSample(null);
    setInput(null);
  }

  function stroke(e: React.PointerEvent<HTMLCanvasElement>) {
    const box = e.currentTarget.getBoundingClientRect();
    const ctx = e.currentTarget.getContext('2d', { willReadFrequently: true })!;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = BRUSH;
    ctx.lineCap = ctx.lineJoin = 'round';
    const events = e.nativeEvent.getCoalescedEvents?.() ?? [];
    for (const p of events.length ? events : [e.nativeEvent]) {
      const to = { x: ((p.clientX - box.left) / box.width) * PAD, y: ((p.clientY - box.top) / box.height) * PAD };
      const from = last.current ?? to;
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.stroke();
      last.current = to;
    }
    cancelAnimationFrame(pending.current);
    pending.current = requestAnimationFrame(() => setInput(toInput(ctx.getImageData(0, 0, PAD, PAD))));
  }

  function stopLesson() {
    clearInterval(lesson.current);
    setLearning(false);
  }

  function watchItLearn() {
    if (!network) return;
    clearInterval(lesson.current);
    setLearning(true);
    let i = 0;
    setStageIndex(0);
    lesson.current = setInterval(() => {
      i += 1;
      setStageIndex(i);
      if (i === network.stages.length - 1) stopLesson();
    }, 1100);
  }

  function pickSample(correct: boolean) {
    if (!network) return;
    const options = network.samples.filter((s) => s.correct === correct && s !== sample);
    show(options[Math.floor(Math.random() * options.length)]);
  }

  let title = 'Draw a digit, 0 to 9';
  let detail = 'The network answers while you draw.';
  if (failed) {
    title = 'The network could not be loaded';
    detail = 'Reload the page to try again.';
  } else if (activations) {
    const best = activations.output.indexOf(Math.max(...activations.output));
    const sure = activations.output[best];
    const digit = `${best === 8 ? 'an' : 'a'} ${best}`;
    title = sure > 0.5 ? `It sees ${digit}` : `Not sure. Maybe ${digit}?`;
    detail = `Output ${best} is at ${Math.round(sure * 100)}%.`;
    if (sample && sample.digit !== best) detail = `The person who wrote it meant ${sample.digit === 8 ? 'an' : 'a'} ${sample.digit}. ${detail}`;
  }

  const button = 'h-11 px-4 rounded-lg font-semibold cursor-pointer transition-colors disabled:opacity-50 disabled:cursor-default';
  const quiet = `${button} border border-white/30 hover:bg-white/10`;
  const step = (by: number) => setNeuron((n) => ((n ?? (by > 0 ? -1 : 0)) + by + HIDDEN1) % HIDDEN1);

  return (
    <div className="grid lg:grid-cols-[19rem_1fr] gap-8 lg:gap-12">
      <div>
        <canvas
          ref={pad}
          width={PAD}
          height={PAD}
          role="img"
          aria-label="Drawing pad. To use the page without drawing, choose Try a test digit."
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            if (sample) clear();
            last.current = null;
            stroke(e);
          }}
          onPointerMove={(e) => { if (last.current) stroke(e); }}
          onPointerUp={() => { last.current = null; }}
          onPointerCancel={() => { last.current = null; }}
          className="block w-full max-w-60 lg:max-w-[19rem] aspect-square border-2 border-white/60 bg-black cursor-crosshair touch-none"
        />
        <div role="status" className="mt-4 min-h-20">
          <p className="text-2xl font-bold">{title}</p>
          <p className="mt-1 text-neutral-300">{detail}</p>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" onClick={clear} className={`${button} bg-white text-black hover:bg-neutral-200`}>Clear</button>
          <button type="button" disabled={!network} onClick={() => pickSample(true)} className={quiet}>Try a test digit</button>
          <button type="button" disabled={!network} onClick={() => pickSample(false)} className={quiet}>Show me a mistake</button>
        </div>
      </div>

      <div className="min-w-0">
        <div className="mb-3 grid grid-cols-[46%_29%_25%] text-xs sm:text-sm text-neutral-300" aria-hidden="true">
          <span>40 look for shapes</span><span>20 combine them</span><span>10 answers</span>
        </div>
        <canvas
          ref={graph}
          aria-hidden="true"
          onPointerMove={(e) => {
            if (e.pointerType !== 'mouse') return;
            const box = e.currentTarget.getBoundingClientRect();
            const n = view.current?.neuronAt(e.clientX - box.left, e.clientY - box.top) ?? null;
            if (n !== null) setNeuron(n);
          }}
          onClick={(e) => {
            const box = e.currentTarget.getBoundingClientRect();
            setNeuron(view.current?.neuronAt(e.clientX - box.left, e.clientY - box.top) ?? null);
          }}
          className="block w-full h-[24rem] lg:h-[29rem]"
        />

        <div className="mt-8 grid sm:grid-cols-[7rem_1fr] gap-5 items-center">
          <canvas ref={seen} width={SIDE} height={SIDE} aria-hidden="true" className="w-28 aspect-square border border-white/30 [image-rendering:pixelated]" />
          <div>
            <p className="max-w-lg text-neutral-300">
              {neuron === null
                ? 'What the network receives: your drawing, centered and shrunk to 28 by 28 pixels. Pick one of the 40 neurons to look through it.'
                : <>Through neuron {neuron + 1}: ink on <span className="font-semibold text-[#ff9d3c]">orange</span> switches it on, ink on <span className="font-semibold text-[#4aa3ff]">blue</span> holds it back.{activations && ` It is ${Math.round(activations.hidden1[neuron] * 100)}% on.`}</>}
            </p>
            <div className="mt-3 flex gap-2">
              <button type="button" onClick={() => step(-1)} className={quiet}>Previous<span className="sr-only"> neuron</span></button>
              <button type="button" onClick={() => step(1)} className={quiet}>Next<span className="sr-only"> neuron</span></button>
              {neuron !== null && <button type="button" onClick={() => setNeuron(null)} className={quiet}>Show the drawing</button>}
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-2 border-t border-white/20 pt-8 grid lg:grid-cols-[19rem_1fr] gap-x-12 gap-y-5 items-center">
        <div>
          <h2 className="text-2xl font-medium">Rewind its training</h2>
          <p className="mt-1 text-neutral-300">Same drawing, younger network.</p>
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-4">
            <button type="button" disabled={!network} onClick={learning ? stopLesson : watchItLearn} className={`${button} w-40 bg-white text-black hover:bg-neutral-200`}>
              {learning ? 'Stop' : 'Watch it learn'}
            </button>
            <input
              type="range"
              min={0}
              max={(network?.stages.length ?? 1) - 1}
              value={stageIndex}
              disabled={!network}
              onChange={(e) => { stopLesson(); setStageIndex(Number(e.target.value)); }}
              aria-label="Training progress"
              aria-valuetext={stage ? `${stage.seen.toLocaleString('en-US')} training images` : undefined}
              className="grow min-w-48 h-11 accent-[#ff9d3c] cursor-pointer"
            />
          </div>
          {stage && (
            <p className="mt-3 text-neutral-300 tabular-nums">
              {stage.seen === 0 ? 'Before training: random weights.' : `After ${stage.seen.toLocaleString('en-US')} training images.`}{' '}
              <span className="text-white font-semibold">It reads {Math.round(stage.accuracy * 100)}% of new digits correctly.</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

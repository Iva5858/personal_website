import { HIDDEN1, HIDDEN2, SIDE, type Activations, type Stage } from './network';

/** Pushes a neuron up, or holds it back. */
export const UP = [255, 157, 60];
export const DOWN = [74, 163, 255];
const rgba = ([r, g, b]: number[], a: number) => `rgba(${r},${g},${b},${a})`;
const COLS = 4;
const ROWS = HIDDEN1 / COLS;

type Point = { x: number; y: number };

/** Draws the three layers of neurons and the signals between them, easing between states. */
export class NetworkView {
  private ctx: CanvasRenderingContext2D;
  private width = 0;
  private height = 0;
  private thumb = 0;
  private stage: Stage | null = null;
  private masks = document.createElement('canvas');
  private target: Activations | null = null;
  private shown = { hidden1: new Float32Array(HIDDEN1), hidden2: new Float32Array(HIDDEN2), output: new Float32Array(10) };
  private selected: number | null = null;
  private frame = 0;
  private observer: ResizeObserver;
  private still = window.matchMedia('(prefers-reduced-motion: reduce)');

  constructor(private canvas: HTMLCanvasElement) {
    this.ctx = canvas.getContext('2d')!;
    this.masks.width = SIDE * HIDDEN1;
    this.masks.height = SIDE;
    this.observer = new ResizeObserver(() => {
      const scale = window.devicePixelRatio || 1;
      this.width = canvas.clientWidth;
      this.height = canvas.clientHeight;
      canvas.width = Math.round(this.width * scale);
      canvas.height = Math.round(this.height * scale);
      this.ctx.setTransform(scale, 0, 0, scale, 0, 0);
      this.thumb = Math.min(this.height / ROWS - 5, this.width * 0.062);
      this.draw();
    });
    this.observer.observe(canvas);
  }

  destroy() {
    cancelAnimationFrame(this.frame);
    this.observer.disconnect();
  }

  /** `activations` is null when there is nothing to look at. */
  update(stage: Stage, activations: Activations | null, selected: number | null) {
    if (stage !== this.stage) {
      this.stage = stage;
      this.paintMasks(stage.params[0]);
    }
    this.target = activations;
    this.selected = selected;
    cancelAnimationFrame(this.frame);
    this.ease();
  }

  /** The first-layer neuron under a point, in CSS pixels from the canvas corner. */
  neuronAt(x: number, y: number): number | null {
    for (let i = 0; i < HIDDEN1; i++) {
      const p = this.first(i);
      if (Math.abs(x - p.x) <= this.thumb / 2 + 2 && Math.abs(y - p.y) <= this.thumb / 2 + 2) return i;
    }
    return null;
  }

  private ease = () => {
    let moving = false;
    for (const key of ['hidden1', 'hidden2', 'output'] as const) {
      const now = this.shown[key];
      for (let i = 0; i < now.length; i++) {
        const gap = (this.target?.[key][i] ?? 0) - now[i];
        if (this.still.matches || Math.abs(gap) < 0.004) now[i] += gap;
        else { now[i] += gap * 0.22; moving = true; }
      }
    }
    this.draw();
    if (moving) this.frame = requestAnimationFrame(this.ease);
  };

  /** Each first-layer neuron's 784 weights, as a small picture of what it looks for. */
  private paintMasks(weights: Float32Array) {
    const ctx = this.masks.getContext('2d')!;
    const image = ctx.createImageData(SIDE * HIDDEN1, SIDE);
    for (let n = 0; n < HIDDEN1; n++) {
      const w = weights.subarray(n * SIDE * SIDE, (n + 1) * SIDE * SIDE);
      const max = strongest(w);
      for (let i = 0; i < w.length; i++) {
        const at = (Math.floor(i / SIDE) * SIDE * HIDDEN1 + n * SIDE + (i % SIDE)) * 4;
        image.data.set(w[i] > 0 ? UP : DOWN, at);
        image.data[at + 3] = 255 * Math.min(1, Math.abs(w[i]) / max);
      }
    }
    ctx.putImageData(image, 0, 0);
  }

  private first(i: number): Point {
    const row = this.height / ROWS;
    return { x: this.thumb / 2 + 2 + (i % COLS) * (this.thumb + 5), y: (Math.floor(i / COLS) + 0.5) * row };
  }
  private second(i: number): Point {
    return { x: this.width * 0.55, y: ((i + 0.5) * this.height) / HIDDEN2 };
  }
  private third(i: number): Point {
    return { x: this.width * 0.8, y: ((i + 0.5) * this.height) / 10 };
  }

  private signals(weights: Float32Array, from: Float32Array, to: number, a: (i: number) => Point, b: (i: number) => Point) {
    const signal = weights.map((w, k) => w * from[k % from.length]);
    const max = strongest(signal);
    if (!max) return;
    const { ctx } = this;
    for (let row = 0; row < to; row++) {
      for (let i = 0; i < from.length; i++) {
        const v = signal[row * from.length + i] / max;
        if (Math.abs(v) < 0.12) continue;
        const p = a(i), q = b(row), mid = (p.x + q.x) / 2;
        ctx.strokeStyle = rgba(v > 0 ? UP : DOWN, Math.abs(v) ** 1.4 * 0.8);
        ctx.lineWidth = 0.5 + Math.abs(v) * 2;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.bezierCurveTo(mid, p.y, mid, q.y, q.x, q.y);
        ctx.stroke();
      }
    }
  }

  private draw() {
    const { ctx, stage, shown, thumb } = this;
    ctx.clearRect(0, 0, this.width, this.height);
    if (!stage || !this.width) return;
    const first = (i: number) => this.first(i);
    const second = (i: number) => this.second(i);
    const third = (i: number) => this.third(i);

    this.signals(stage.params[2], shown.hidden1, HIDDEN2, first, second);
    this.signals(stage.params[4], shown.hidden2, 10, second, third);

    for (let i = 0; i < HIDDEN1; i++) {
      const { x, y } = first(i);
      const a = shown.hidden1[i];
      const left = x - thumb / 2, top = y - thumb / 2;
      ctx.fillStyle = '#0a0a0a';
      ctx.fillRect(left, top, thumb, thumb);
      ctx.globalAlpha = 0.25 + 0.75 * a;
      ctx.drawImage(this.masks, i * SIDE, 0, SIDE, SIDE, left, top, thumb, thumb);
      ctx.globalAlpha = 1;
      ctx.lineWidth = i === this.selected ? 3 : 1.5;
      ctx.strokeStyle = i === this.selected ? '#ffffff' : `rgba(255,255,255,${0.12 + 0.75 * a})`;
      ctx.strokeRect(left, top, thumb, thumb);
    }

    const radius = Math.min(9, this.height / HIDDEN2 / 2 - 3);
    for (let i = 0; i < HIDDEN2; i++) {
      const { x, y } = second(i);
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, 7);
      ctx.fillStyle = '#0a0a0a';
      ctx.fill();
      ctx.fillStyle = `rgba(255,255,255,${shown.hidden2[i]})`;
      ctx.fill();
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(255,255,255,0.45)';
      ctx.stroke();
    }

    const best = this.target ? shown.output.indexOf(Math.max(...shown.output)) : -1;
    const font = Math.min(30, this.height / 16);
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';
    for (let i = 0; i < 10; i++) {
      const { x, y } = third(i);
      const v = shown.output[i];
      const bar = x + font;
      const room = this.width - bar - 2;
      ctx.beginPath();
      ctx.arc(x, y, font * 0.72, 0, 7);
      ctx.fillStyle = i === best ? '#ffffff' : '#0a0a0a';
      ctx.fill();
      ctx.font = `700 ${font}px ui-sans-serif, system-ui, sans-serif`;
      ctx.fillStyle = i === best ? '#0a0a0a' : `rgba(255,255,255,${0.5 + 0.5 * v})`;
      ctx.fillText(String(i), x, y + font * 0.05);
      ctx.fillStyle = 'rgba(255,255,255,0.14)';
      ctx.fillRect(bar, y - 3, room, 6);
      ctx.fillStyle = i === best ? '#ffffff' : 'rgba(255,255,255,0.6)';
      ctx.fillRect(bar, y - 3, room * v, 6);
    }
  }
}

export function strongest(values: Float32Array): number {
  let max = 0;
  for (const v of values) max = Math.max(max, Math.abs(v));
  return max;
}

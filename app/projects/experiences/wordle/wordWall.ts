import { SOLVED, feedback } from './solver';

type Word = {
  text: string;
  x: number; y: number; size: number; // top left corner and tile width, in CSS pixels
  pattern: string | null; // colors once the current guess has been checked against this word
  alpha: number;
};

const FONT = 'ui-monospace, Menlo, Consolas, monospace';
const TILE = ['#787c7e', '#c9b458', '#6aaa64'];
const CROWD = 400; // above this many words, tiles are narrow so the letters stay readable

const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

/** Draws every word still possible, and animates each guess splitting them by color pattern. */
export class WordWall {
  private words: Word[] = [];
  private ctx: CanvasRenderingContext2D;
  private width = 0;
  private height = 0;
  private moving = false;
  private secret: string | null = null;
  private dark = window.matchMedia('(prefers-color-scheme: dark)');
  private still = window.matchMedia('(prefers-reduced-motion: reduce)');
  private observer: ResizeObserver;

  constructor(private canvas: HTMLCanvasElement, private all: string[]) {
    this.ctx = canvas.getContext('2d')!;
    this.reset(null);
    this.observer = new ResizeObserver(() => this.resize());
    this.observer.observe(canvas);
    this.dark.addEventListener('change', this.draw);
  }

  destroy() {
    this.observer.disconnect();
    this.dark.removeEventListener('change', this.draw);
  }

  /** Puts every word back. The secret, if any, is outlined for the visitor. */
  reset(secret: string | null) {
    this.secret = secret;
    this.words = this.all.map((text) => ({ text, x: 0, y: 0, size: 0, pattern: null, alpha: 1 }));
    this.place();
    this.draw();
  }

  /** The word under a point, in CSS pixels from the canvas corner. */
  wordAt(px: number, py: number): string | null {
    const tall = this.aspect();
    return this.words.find((w) => px >= w.x && px < w.x + w.size * 5 && py >= w.y && py < w.y + w.size * tall)?.text ?? null;
  }

  /** Colors every word against the guess, drops the ones that don't match, and closes the gaps. */
  async split(guess: string, answer: string, signal: AbortSignal) {
    const target = feedback(guess, answer);
    for (const w of this.words) w.pattern = null;

    const patterns = this.words.map((w) => feedback(guess, w.text));
    await this.animate(800, signal, (t) => {
      const edge = t * this.width * 1.02;
      this.words.forEach((w, i) => { if (w.x <= edge) w.pattern = patterns[i]; });
    });
    await pause(this.still.matches ? 700 : 350, signal);
    await this.animate(450, signal, (t) => {
      for (const w of this.words) if (w.pattern !== target) w.alpha = 1 - t;
    });

    this.words = this.words.filter((w) => w.pattern === target);
    const from = this.words.map(({ x, y, size }) => ({ x, y, size }));
    this.place();
    const to = this.words.map(({ x, y, size }) => ({ x, y, size }));
    this.moving = true;
    try {
      await this.animate(650, signal, (t) => {
        const k = ease(t);
        this.words.forEach((w, i) => {
          w.x = from[i].x + (to[i].x - from[i].x) * k;
          w.y = from[i].y + (to[i].y - from[i].y) * k;
          w.size = from[i].size + (to[i].size - from[i].size) * k;
        });
      });
    } finally {
      this.moving = false;
    }
    if (target !== SOLVED) for (const w of this.words) w.pattern = null;
    this.place(); // in case the canvas changed size meanwhile
    this.draw();
  }

  private aspect() {
    return this.words.length > CROWD ? 1.5 : 1;
  }

  private resize() {
    const { clientWidth, clientHeight } = this.canvas;
    const scale = window.devicePixelRatio || 1;
    this.width = clientWidth;
    this.height = clientHeight;
    this.canvas.width = Math.round(clientWidth * scale);
    this.canvas.height = Math.round(clientHeight * scale);
    this.ctx.setTransform(scale, 0, 0, scale, 0, 0);
    if (!this.moving) this.place();
    this.draw();
  }

  /** Fits the remaining words into a centered grid with the largest tiles that fit. */
  private place() {
    const n = this.words.length;
    if (!this.width || !n) return;
    const column = 5.8;
    const row = this.aspect() + 0.3;
    let size = Math.min(48, Math.sqrt((this.width * this.height) / (n * column * row)));
    let cols = 1;
    for (; size > 1; size *= 0.985) {
      cols = Math.min(n, Math.floor((this.width + 0.8 * size) / (column * size)));
      if (cols > 0 && Math.ceil(n / cols) * row * size <= this.height) break;
    }
    const left = (this.width - (cols * column - 0.8) * size) / 2;
    const top = (this.height - (Math.ceil(n / cols) * row - 0.3) * size) / 2;
    this.words.forEach((w, i) => {
      w.size = size;
      w.x = left + (i % cols) * column * size;
      w.y = top + Math.floor(i / cols) * row * size;
    });
  }

  private draw = () => {
    const { ctx, words } = this;
    const crowd = words.length > CROWD;
    const tall = this.aspect();
    const ink = this.dark.matches ? '#cbd5e1' : '#334155';
    ctx.clearRect(0, 0, this.width, this.height);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    for (const w of words) {
      if (w.alpha <= 0) continue;
      const { x, y, size } = w;
      const font = size * (crowd ? 1.55 : 0.66);
      const legible = font >= 6.5;
      ctx.globalAlpha = w.alpha;

      if (w.pattern) {
        const gap = size > 12 ? size * 0.08 : 0;
        for (let i = 0; i < 5; i++) {
          ctx.fillStyle = TILE[Number(w.pattern[i])];
          ctx.fillRect(x + i * size, y, size - gap, size * tall - gap);
        }
      } else if (!legible) {
        ctx.globalAlpha = w.alpha * 0.35;
        ctx.fillStyle = ink;
        ctx.fillRect(x, y, size * 5, size * tall);
        ctx.globalAlpha = w.alpha;
      }

      // In the crowd a colored word is only its colors; letters come back with the survivors.
      if (legible && !(crowd && w.pattern)) {
        ctx.fillStyle = w.pattern ? '#ffffff' : ink;
        ctx.font = `${w.pattern ? 700 : 500} ${font}px ${FONT}`;
        const text = w.text.toUpperCase();
        if (crowd) ctx.fillText(text, x + size * 2.5, y + (size * tall) / 2);
        else for (let i = 0; i < 5; i++) ctx.fillText(text[i], x + (i + 0.48) * size, y + size * 0.52);
      }
    }

    const secret = words.find((w) => w.text === this.secret);
    if (secret && words.length > 1) {
      ctx.globalAlpha = 1;
      ctx.lineWidth = 2;
      ctx.strokeStyle = this.dark.matches ? '#ffffff' : '#0f172a';
      ctx.strokeRect(secret.x - 3, secret.y - 3, secret.size * 5 + 6, secret.size * tall + 6);
    }
    ctx.globalAlpha = 1;
  };

  private animate(ms: number, signal: AbortSignal, frame: (t: number) => void): Promise<void> {
    const duration = this.still.matches ? 0 : ms;
    return new Promise((resolve, reject) => {
      const start = performance.now();
      const tick = () => {
        if (signal.aborted) return reject(signal.reason);
        const t = duration ? Math.min((performance.now() - start) / duration, 1) : 1;
        frame(t);
        this.draw();
        if (t < 1) requestAnimationFrame(tick);
        else resolve();
      };
      tick();
    });
  }
}

/** Waits, or rejects as soon as the signal is aborted. */
export function pause(ms: number, signal: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal.aborted) return reject(signal.reason);
    const stop = () => { clearTimeout(timer); reject(signal.reason); };
    const timer = setTimeout(() => { signal.removeEventListener('abort', stop); resolve(); }, ms);
    signal.addEventListener('abort', stop, { once: true });
  });
}

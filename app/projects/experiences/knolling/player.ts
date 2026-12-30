/** Shows recorded tidy-ups. It draws brick positions from a file and works nothing out itself. Lengths are in studs, angles in radians. */
const MAT = 48;
const SHAPES = [[1, 1], [1, 2], [2, 2], [1, 4], [2, 4]];
const COLORS = ['#d7322b', '#f2b705', '#1d6fb8', '#2e9b57', '#e87722'];

/** brick number, x, y, angle */
type Spot = [number, number, number, number];
interface Pile { start: Spot[]; rounds: Spot[][]; others: Spot[][] }
/** `kinds` lists each brick's color and shape. */
export type Recordings = Record<string, { kinds: [number, number][]; piles: Pile[] }[]>;

interface Pose { x: number; y: number; angle: number }
interface Brick extends Pose { shape: number; color: number; onMat: boolean; from?: Pose & { start: number; time: number } }
export type PlayerStatus = { phase: 'pile'; bricks: number } | { phase: 'tidying'; again: boolean } | { phase: 'done' };

/** Pile bricks are positioned from the pile's center, mat bricks from the mat's corner. */
const WIDE = { w: 84, h: 48, pile: { x: 16, y: 24 }, mat: { x: 36, y: 0 } };
const TALL = { w: 50, h: 75, pile: { x: 25, y: 12.5 }, mat: { x: 1, y: 26 } };
const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));
const ease = (p: number) => 1 - (1 - p) ** 3;

export class Player {
  private bricks: Brick[] = []; // by brick number
  private order: number[] = []; // bottom of the pile first
  private outlines: Spot[] = [];
  private view = WIDE;
  private unit = 1;
  private frame = 0;
  private run = 0;
  private set = 0;
  private pile = 0;
  private layout = 0;
  private count = 24;
  private still = matchMedia('(prefers-reduced-motion: reduce)');
  private resize = new ResizeObserver(() => this.fit());

  constructor(private canvas: HTMLCanvasElement, private data: Recordings, private report: (s: PlayerStatus) => void) {
    this.resize.observe(canvas);
    this.fit();
    this.pour(24);
  }

  destroy() {
    this.run++;
    this.resize.disconnect();
    cancelAnimationFrame(this.frame);
  }

  /** The next set of bricks of this size. */
  pour(count: number) {
    this.count = count;
    this.set = (this.set + 1) % this.data[count].length;
    this.bricks = this.data[count][this.set].kinds.map(([color, shape]) => ({ color, shape, onMat: false, x: 0, y: 0, angle: 0 }));
    this.messUp();
  }

  /** The same bricks in the next recorded pile. */
  messUp() {
    this.run++;
    this.outlines = [];
    this.pile = (this.pile + 1) % this.data[this.count][this.set].piles.length;
    this.layout = 0;
    const { start } = this.recording;
    this.order = start.map(([id]) => id);
    start.forEach((s, i) => this.move(s, false, i * 8));
    this.report({ phase: 'pile', bricks: this.count });
  }

  /** From a pile, plays its tidy-up. From a tidy mat, moves on to the next layout recorded for it. */
  async tidy() {
    const run = ++this.run, { rounds, others } = this.recording;
    const again = this.bricks.every((b) => b.onMat);
    const layouts = [rounds.flat(), ...others];
    if (again) this.layout = (this.layout + 1) % layouts.length;
    this.report({ phase: 'tidying', again });
    for (const spots of again ? [layouts[this.layout]] : rounds) {
      this.outlines = spots;
      this.draw();
      await wait(this.still.matches ? 0 : 650);
      if (run !== this.run) return;
      this.outlines = [];
      const gap = Math.min(45, 900 / spots.length);
      spots.forEach((s, i) => this.move(s, true, i * gap));
      await wait(this.still.matches ? 250 : spots.length * gap + 550);
      if (run !== this.run) return;
    }
    this.report({ phase: 'done' });
  }

  private get recording() { return this.data[this.count][this.set].piles[this.pile]; }

  private move([id, x, y, angle]: Spot, onMat: boolean, delay: number) {
    const b = this.bricks[id], from = this.now(b, performance.now());
    Object.assign(b, { x, y, angle, onMat });
    b.from = this.still.matches ? undefined : { ...from, start: performance.now() + delay, time: 480 };
    this.draw();
  }

  /** Where a brick belongs on the table, in studs. */
  private home(b: Pose & { onMat?: boolean }, onMat = b.onMat): Pose {
    const o = onMat ? this.view.mat : this.view.pile;
    return { x: o.x + b.x, y: o.y + b.y, angle: b.angle };
  }

  private now(b: Brick, time: number): Pose & { lift: number } {
    const to = this.home(b);
    if (!b.from) return { ...to, lift: 0 };
    const p = Math.max(0, Math.min(1, (time - b.from.start) / b.from.time)), e = ease(p);
    let turn = (to.angle - b.from.angle) % Math.PI; // a brick looks the same after half a turn
    if (turn > Math.PI / 2) turn -= Math.PI;
    if (turn < -Math.PI / 2) turn += Math.PI;
    return { x: b.from.x + (to.x - b.from.x) * e, y: b.from.y + (to.y - b.from.y) * e, angle: b.from.angle + turn * e, lift: Math.sin(Math.PI * p) };
  }

  // ---- drawing
  private fit() {
    const width = this.canvas.clientWidth;
    if (!width) return;
    this.view = width >= 640 ? WIDE : TALL;
    this.unit = width / this.view.w;
    const dpr = Math.min(2, devicePixelRatio || 1), height = this.view.h * this.unit;
    this.canvas.style.height = `${height}px`;
    this.canvas.width = Math.round(width * dpr);
    this.canvas.height = Math.round(height * dpr);
    for (const b of this.bricks) b.from = undefined;
    this.draw();
  }

  private draw() { this.frame ||= requestAnimationFrame((t) => { this.frame = 0; this.paint(Math.max(t, performance.now())); }); }

  private paint(time: number) {
    const g = this.canvas.getContext('2d');
    if (!g) return;
    const k = this.canvas.width / this.view.w, { mat } = this.view;
    g.setTransform(k, 0, 0, k, 0, 0);
    g.clearRect(0, 0, this.view.w, this.view.h);
    g.fillStyle = 'rgba(255,255,255,0.05)';
    g.fillRect(mat.x, mat.y, MAT, MAT);
    for (let i = 0; i <= MAT; i += 4) {
      g.fillStyle = `rgba(255,255,255,${i % 16 ? 0.1 : 0.28})`;
      g.fillRect(mat.x + Math.min(i, MAT - 0.1), mat.y, 0.1, MAT);
      g.fillRect(mat.x, mat.y + Math.min(i, MAT - 0.1), MAT, 0.1);
    }

    let moving = false;
    const flying: [Brick, Pose & { lift: number }][] = [];
    for (const id of this.order) {
      const b = this.bricks[id], p = this.now(b, time);
      if (b.from) {
        moving = true;
        if (time >= b.from.start + b.from.time) b.from = undefined;
        else if (time > b.from.start) { flying.push([b, p]); continue; }
      }
      this.brick(g, b, p);
    }
    for (const [id, x, y, angle] of this.outlines) {
      const b = this.bricks[id], p = this.home({ x, y, angle }, true), [w, h] = SHAPES[b.shape];
      g.save();
      g.translate(p.x, p.y);
      g.rotate(p.angle);
      g.strokeStyle = COLORS[b.color];
      g.lineWidth = 0.22;
      g.strokeRect(-w / 2 + 0.1, -h / 2 + 0.1, w - 0.2, h - 0.2);
      g.restore();
    }
    for (const [b, p] of flying) this.brick(g, b, p);
    if (moving) this.draw();
  }

  private brick(g: CanvasRenderingContext2D, b: Brick, p: Pose & { lift: number }) {
    const [w, h] = SHAPES[b.shape], drop = 0.14 + p.lift * 0.9;
    const box = (inset: number) => { g.beginPath(); g.roundRect(-w / 2 + inset, -h / 2 + inset, w - 2 * inset, h - 2 * inset, 0.12); };
    g.save();
    g.translate(p.x + drop, p.y + drop);
    g.rotate(p.angle);
    g.fillStyle = 'rgba(0,0,0,0.32)';
    box(0);
    g.fill();
    g.restore();
    g.save();
    g.translate(p.x, p.y);
    g.rotate(p.angle);
    g.scale(1 + p.lift * 0.12, 1 + p.lift * 0.12);
    g.fillStyle = COLORS[b.color];
    box(0);
    g.fill();
    g.strokeStyle = 'rgba(0,0,0,0.28)';
    g.lineWidth = 0.08;
    box(0.04);
    g.stroke();
    for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) {
      const cx = x + 0.5 - w / 2, cy = y + 0.5 - h / 2;
      const sx = 0.07 * (Math.cos(p.angle) + Math.sin(p.angle)), sy = 0.07 * (Math.cos(p.angle) - Math.sin(p.angle));
      g.fillStyle = 'rgba(0,0,0,0.28)';
      g.beginPath(); g.arc(cx + sx, cy + sy, 0.3, 0, 7); g.fill();
      g.fillStyle = COLORS[b.color];
      g.beginPath(); g.arc(cx, cy, 0.3, 0, 7); g.fill();
      g.fillStyle = 'rgba(255,255,255,0.22)';
      g.fill();
    }
    g.restore();
  }
}

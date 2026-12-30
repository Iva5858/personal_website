/** Random-walk Metropolis on the Laplace density f(x) = exp(-|x|) / 2, with several walkers. */
const LO = -7, HI = 7, BINS = 112;

export interface WalkStats { samples: number; accepted: number; rhat: number | null }

export class Walk {
  step = 1;
  private x: number[] = [];
  private from: number[] = [];
  private bins = new Float64Array(BINS);
  private n = 0;
  private yes = 0;
  private mean: number[] = [];
  private m2: number[] = [];
  private grains: { x: number; y: number; v: number }[] = [];
  private frame = 0;
  private resize = new ResizeObserver(() => { this.fit(); this.paint(); });
  private still = matchMedia('(prefers-reduced-motion: reduce)');
  private visible = true;
  private watch = new IntersectionObserver(([e]) => { this.visible = e.isIntersecting; });

  constructor(private canvas: HTMLCanvasElement, private report: (s: WalkStats) => void) {
    this.resize.observe(canvas);
    this.watch.observe(canvas);
    this.fit();
    this.restart();
    this.frame = requestAnimationFrame(this.tick);
  }

  destroy() { cancelAnimationFrame(this.frame); this.resize.disconnect(); this.watch.disconnect(); }

  setStep(step: number) { this.step = step; this.restart(); }

  restart() {
    this.x = [-6, -3.6, -1.2, 1.2, 3.6, 6]; // spread out, so it shows when they fail to mix
    this.from = [...this.x];
    this.bins.fill(0);
    this.n = this.yes = 0;
    this.mean = this.x.map(() => 0);
    this.m2 = this.x.map(() => 0);
    this.grains = [];
  }

  private advance(drop: boolean) {
    this.n++;
    this.x.forEach((x, i) => {
      const jump = Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random()) * this.step;
      this.from[i] = x;
      // accept on the log scale, so tiny probabilities do not underflow
      if (Math.log(1 - Math.random()) < Math.abs(x) - Math.abs(x + jump)) { this.x[i] = x + jump; this.yes++; }
      const v = this.x[i], b = Math.floor(((v - LO) / (HI - LO)) * BINS);
      if (b >= 0 && b < BINS) this.bins[b]++;
      const d = v - this.mean[i];
      this.mean[i] += d / this.n;
      this.m2[i] += d * (v - this.mean[i]);
      if (drop) this.grains.push({ x: v, y: 0, v: 0 });
    });
  }

  private rhat() {
    if (this.n < 20) return null;
    const k = this.x.length, all = this.mean.reduce((a, b) => a + b) / k;
    const between = this.mean.reduce((a, m) => a + (m - all) ** 2, 0) / (k - 1);
    const within = this.m2.reduce((a, b) => a + b, 0) / (k * (this.n - 1));
    return within ? Math.sqrt((between + within) / within) : null;
  }

  private last = 0;
  private tick = (t: number) => {
    this.frame = requestAnimationFrame(this.tick);
    if (!this.visible || t - this.last < 33) return;
    this.last = t;
    if (this.n < 10_000) {
      const pace = this.still.matches ? 60 : this.n < 40 ? (Math.floor(t / 33) % 4 ? 0 : 1) : this.n < 300 ? 2 : 18;
      for (let i = 0; i < pace; i++) this.advance(i === 0 && !this.still.matches);
      this.report({ samples: this.n, accepted: this.yes / Math.max(1, this.n * this.x.length), rhat: this.rhat() });
    }
    this.paint();
  };

  private fit() {
    const dpr = Math.min(2, devicePixelRatio || 1);
    this.canvas.width = Math.round(this.canvas.clientWidth * dpr);
    this.canvas.height = Math.round(this.canvas.clientHeight * dpr);
  }

  private paint() {
    const g = this.canvas.getContext('2d');
    if (!g) return;
    const w = this.canvas.width, h = this.canvas.height, u = w / (HI - LO), floor = h - 4, tall = h * 0.72;
    const px = (v: number) => (v - LO) * u, bw = w / BINS;
    g.clearRect(0, 0, w, h);
    const total = this.n * this.x.length, unit = (HI - LO) / BINS;
    // sand height is the share of samples per unit of x; f peaks at 1/2
    const grow = Math.min(1, total / 2400);
    const top = (b: number) => Math.min(h * 0.86, total ? (this.bins[b] / total / unit / 0.5) * tall * grow : 0);
    g.fillStyle = '#e8b868';
    for (let b = 0; b < BINS; b++) { const t = top(b); g.fillRect(b * bw, floor - t, bw + 0.6, t); }
    g.beginPath();
    for (let i = 0; i <= 200; i++) { const v = LO + ((HI - LO) * i) / 200; g.lineTo(px(v), floor - Math.exp(-Math.abs(v)) * tall); }
    g.strokeStyle = 'rgba(255,255,255,.85)';
    g.lineWidth = Math.max(2, w / 500);
    g.setLineDash([w / 110, w / 150]);
    g.stroke();
    g.setLineDash([]);

    const r = Math.max(5, w / 130), road = h * 0.09;
    g.fillStyle = '#f7d79c';
    this.grains = this.grains.filter((s) => {
      s.v += h * 0.0022; s.y += s.v;
      const b = Math.floor(((s.x - LO) / (HI - LO)) * BINS);
      if (b < 0 || b >= BINS || road + s.y > floor - top(b)) return false;
      g.fillRect(px(s.x) - r / 5, road + s.y, r / 2.5, r / 2.5);
      return true;
    });
    this.x.forEach((v, i) => {
      g.fillStyle = '#fff';
      g.globalAlpha = 0.25;
      g.fillRect(Math.min(px(v), px(this.from[i])), road - 1, Math.abs(px(v) - px(this.from[i])), 2);
      g.globalAlpha = 1;
      g.beginPath(); g.arc(Math.max(r, Math.min(w - r, px(v))), road, r, 0, 7); g.fill();
    });
  }
}

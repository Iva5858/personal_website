/**
 * A made-up rocket flight and a Kalman filter that tracks it.
 * The filter predicts from accelerometer readings 50 times a second and corrects
 * with GPS 5 times a second. Axes: downrange x, altitude y, in meters.
 */
const DT = 0.02, G = 9.81;
const ACCEL_NOISE = 1.5, GPS_NOISE = 4, GPS_SPEED_NOISE = 0.4;

const gauss = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random());

/** One axis of the filter: position, velocity, and how unsure it is of both. */
class Axis {
  p = 0; v = 0;
  private pp = 1; private pv = 0; private vv = 0.1;
  predict(a: number) {
    this.p += this.v * DT + 0.5 * a * DT * DT;
    this.v += a * DT;
    const q = (ACCEL_NOISE * 1.5) ** 2 * DT; // allows for the sensor's slowly wandering bias
    this.pp += 2 * DT * this.pv + DT * DT * this.vv + (q * DT * DT) / 3;
    this.pv += DT * this.vv + (q * DT) / 2;
    this.vv += q;
  }
  correct(z: number, r: number, speed: boolean) {
    const s = (speed ? this.vv : this.pp) + r * r;
    const kp = (speed ? this.pv : this.pp) / s, kv = (speed ? this.vv : this.pv) / s;
    const miss = z - (speed ? this.v : this.p);
    this.p += kp * miss;
    this.v += kv * miss;
    const { pp, pv, vv } = this;
    this.pp = pp - kp * (speed ? pv : pp);
    this.pv = pv - kp * (speed ? vv : pv);
    this.vv = vv - kv * (speed ? vv : pv);
  }
  get spread() { return Math.sqrt(this.pp); }
}

export class Flight {
  t = 0; x = 0; y = 0; vx = 0; vy = 0;
  ex = new Axis(); ey = new Axis();
  gps = true;
  fix: { x: number; y: number } | null = null;
  path: [number, number][] = [[0, 0]];
  guess: [number, number, boolean][] = [[0, 0, true]];
  top = 0; fastest = 0; landed = false;
  private bias = [gauss() * 0.7, gauss() * 0.7];
  private steps = 0;

  get speed() { return Math.hypot(this.vx, this.vy); }
  get mach() { return this.speed / Math.max(295, 340.3 - 0.0041 * this.y); }
  get error() { return Math.hypot(this.x - this.ex.p, this.y - this.ey.p); }
  /** Radius that should contain the rocket about 95% of the time. */
  get bubble() { return 2.45 * Math.max(this.ex.spread, this.ey.spread); }
  get coasting() { return this.t > 6; }

  step() {
    if (this.landed) return;
    const s = this.speed, burning = this.t < 6;
    const dirX = s > 20 ? this.vx / s : 0.07, dirY = s > 20 ? this.vy / s : 0.998;
    // a small parachute from the top, the big one for the last 400 m
    const chute = this.top - this.y > 60 && this.vy < 0;
    const drag = (chute ? (this.y < 400 ? 0.15 : 0.0052) : 0.00011) * Math.exp(-this.y / 8500) * s;
    const ax = (burning ? 105 * dirX : 0) - drag * this.vx, ay = (burning ? 105 * dirY : 0) - drag * this.vy - G;
    this.x += this.vx * DT; this.y += this.vy * DT;
    this.vx += ax * DT; this.vy += ay * DT;
    this.t += DT; this.steps++;
    this.top = Math.max(this.top, this.y);
    this.fastest = Math.max(this.fastest, this.mach);
    if (this.y <= 0 && this.t > 3) { this.y = 0; this.landed = true; }

    this.bias = this.bias.map((b) => b + gauss() * 0.02);
    this.ex.predict(ax + this.bias[0] + gauss() * ACCEL_NOISE);
    this.ey.predict(ay + this.bias[1] + gauss() * ACCEL_NOISE);
    if (this.steps % 10 === 0) {
      this.fix = this.gps ? { x: this.x + gauss() * GPS_NOISE, y: this.y + gauss() * GPS_NOISE } : null;
      if (this.fix) {
        this.ex.correct(this.fix.x, GPS_NOISE, false); this.ey.correct(this.fix.y, GPS_NOISE, false);
        this.ex.correct(this.vx + gauss() * GPS_SPEED_NOISE, GPS_SPEED_NOISE, true); this.ey.correct(this.vy + gauss() * GPS_SPEED_NOISE, GPS_SPEED_NOISE, true);
      }
      this.path.push([this.x, this.y]);
      this.guess.push([this.ex.p, this.ey.p, this.gps]);
    }
  }
}

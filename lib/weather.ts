// The page's weather: one canvas over the whole window. Snow piles up on anything marked
// data-ledge, leaves and petals rest on it, rain splashes off it, and a shaken ledge sheds.
// Shooting stars burst on ledges, and fireworks open wherever you click.
import { cancelFrame, frame } from "motion/react";

export type Season = "winter" | "blizzard" | "spring" | "rain" | "fireflies" | "autumn" | "starfall" | "aurora" | "fireworks";
export const SEASONS: Season[] = ["winter", "blizzard", "spring", "rain", "fireflies", "autumn", "starfall", "aurora", "fireworks"];
/** Weathers that need a dark sky. */
export const NIGHTS: Season[] = ["fireflies", "starfall", "aurora", "fireworks"];
/** What falls: the northern lights come with a little snow. */
type Kind = "winter" | "blizzard" | "spring" | "rain" | "autumn" | "fireflies";
const FALLS: Record<Season, Kind | null> = { winter: "winter", blizzard: "blizzard", spring: "spring", rain: "rain", fireflies: "fireflies", autumn: "autumn", starfall: null, aurora: "winter", fireworks: null };
const SNOWY = (s: Season) => FALLS[s] === "winter" || s === "blizzard";
/** How many at once: one per so many points of width, and the least and most. */
const CROWD: Record<Season, [number, number, number]> = { winter: [5.5, 90, 300], blizzard: [2.3, 200, 640], spring: [20, 28, 90], rain: [6, 80, 260], fireflies: [26, 18, 60], autumn: [25, 24, 72], starfall: [1, 0, 0], aurora: [16, 30, 100], fireworks: [1, 0, 0] };

type Bit = {
  kind: Kind; x: number; y: number; vx: number; vy: number; size: number; turn: number; spin: number;
  sway: number; depth: number; luck: number; look: number; free: number; alpha: number; dying: boolean; extra: boolean;
  ledge: Ledge | null; lx: number;
};
type Ledge = {
  el: HTMLElement; x: number; y: number; w: number; h: number; py: number; vx: number; vy: number; energy: number;
  snow: Float32Array; cap: number; z: number; r: number; loose: boolean; catches: number; seen: boolean; fresh: boolean; resting: number;
  /** It has faded in; someone was looking when it did; the snow it is building up to, and how far along that is. */
  here: boolean; watched: boolean; isNew: boolean; goal: Float32Array | null; grown: number;
  /** Distance between snow heights; and whether pushed-down snow slowly comes back. */
  step: number; steady: boolean;
};
/** Something standing in front of a ledge's snow, like a Dock icon. */
type Over = { x: number; y: number; w: number; h: number; z: number };
type Spark = { x: number; y: number; vx: number; vy: number; life: number; fade: number; size: number; hue: string; fall: number };
type Rocket = { x: number; y: number; vx: number; vy: number; to: number };
type Meteor = { x: number; y: number; vx: number; vy: number; life: number };
type Splash = { x: number; y: number; vx: number; vy: number; life: number };

const STEP = 5;
const rand = (a: number, b: number) => a + Math.random() * (b - a);
const LEAVES = [["#E8743A", "#FBA562"], ["#D9583A", "#F0835A"], ["#DFA03A", "#FFD67A"], ["#B9482E", "#E67F3C"]];
const SHELLS = [["#FFD67A", "#FFF3CF"], ["#FF8A5C", "#FFD0A8"], ["#8FB2FF", "#E2ECFF"], ["#FF8FB8", "#FFDCE8"], ["#7FE3C0", "#DDFBEF"]];
const PETALS = [["#F4B3C8", "#FBD3DF"], ["#F8C6D6", "#FFE6EC"]];

export class Weather {
  private c: CanvasRenderingContext2D;
  private W = 0; private H = 0; private dpr = 1;
  private bits: Bit[] = []; private splashes: Splash[] = [];
  private sparks: Spark[] = []; private rockets: Rocket[] = []; private meteors: Meteor[] = []; private flashes: { x: number; y: number; life: number; r: number }[] = []; private next = .3; private time = 0; private calm = 0;
  private ledges = new Map<HTMLElement, Ledge>();
  private overs: Over[] = []; private standing: HTMLElement[] = [];
  private sprites: Record<string, HTMLCanvasElement> = {};
  private season: Season = "winter";
  private level = 1; private target = 1;
  private pointer = { x: -999, y: -999, vx: 0, vy: 0 };
  private last = 0; private again = 0; private scroll = 0; private scan = 0;
  private off: (() => void)[] = [];

  constructor(private canvas: HTMLCanvasElement, private still: boolean) {
    this.c = canvas.getContext("2d")!;
    this.makeSprites();
    this.resize();
    const on = <K extends keyof WindowEventMap>(n: K, f: (e: WindowEventMap[K]) => void) => {
      addEventListener(n, f, { passive: true }); this.off.push(() => removeEventListener(n, f));
    };
    on("resize", () => { this.resize(); if (still) this.once(); });
    if (still) {
      const look = new ResizeObserver(() => { if (!this.fits()) this.once(); }); look.observe(canvas); this.off.push(() => look.disconnect());
      on("scroll", () => this.once()); this.once(); return;
    }
    on("pointermove", e => {
      const p = this.pointer;
      if (p.x > -900) { p.vx = p.vx * .5 + (e.clientX - p.x) * 30; p.vy = p.vy * .5 + (e.clientY - p.y) * 30; }
      p.x = e.clientX; p.y = e.clientY;
    });
    on("pointerdown", e => this.target && this.burst(e.clientX, e.clientY, 9));
    this.scroll = scrollY; this.last = performance.now();
    // Last thing in each frame, once the windows have moved, so their snow moves with them.
    frame.postRender(this.loop, true);
  }
  private loop = ({ timestamp }: { timestamp: number }) => this.tick(timestamp);
  destroy() { cancelFrame(this.loop); clearTimeout(this.again); this.off.forEach(f => f()); }

  setSeason(s: Season) {
    if (s === this.season) return;
    this.season = s;
    for (const b of this.bits) { b.dying = true; if (b.ledge) this.release(b, rand(-60, 60), rand(-40, 20)); }
    for (const l of this.ledges.values()) { l.fresh = true; l.watched = l.seen; l.goal = null; }
    if (this.still) { this.bits = []; for (const l of this.ledges.values()) l.snow.fill(0); this.once(); }
    this.next = .25;
  }

  /** A handful of the season thrown into the air. */
  burst(x: number, y: number, n = 14) {
    if (this.season === "fireworks") return this.open(x, y, n > 9 ? 1 : .8);
    if (this.season === "starfall") return this.meteor(x, y);
    for (let i = 0; i < n; i++) {
      const b = this.make(y); b.x = x; b.vx = rand(-190, 190); b.vy = rand(-330, -70); b.free = .9; b.alpha = 1; b.extra = true; b.depth = 1;
      if (SNOWY(this.season)) b.size = rand(2.5, 6);
      this.bits.push(b);
    }
  }

  private count() {
    const [per, lo, hi] = CROWD[this.season];
    return Math.round(Math.min(hi, Math.max(lo, this.W / per)) * this.level);
  }

  private make(y: number): Bit {
    const k = FALLS[this.season] ?? "winter", depth = Math.random();
    const size = { winter: 1.3 + depth * depth * 4.6, blizzard: 1.3 + depth * depth * 4.2, fireflies: 1.6 + depth * 2, spring: 6 + depth * 7, rain: 12 + depth * 20, autumn: 8 + depth * 11 }[k];
    const vy = { winter: 24 + depth * 62, blizzard: 110 + depth * 150, fireflies: 0, spring: 26 + depth * 34, rain: 620 + depth * 520, autumn: 34 + depth * 48 }[k];
    return { kind: k, x: rand(-60, this.W + 60), y, vx: 0, vy, size, turn: rand(0, 6.3), spin: rand(-1.4, 1.4), sway: rand(0, 6.3), depth, luck: Math.random(),
             look: Math.floor(rand(0, 4)), free: 0, alpha: 0, dying: false, extra: false, ledge: null, lx: 0 };
  }

  private release(b: Bit, vx: number, vy: number) {
    if (b.ledge) b.ledge.resting--;
    b.ledge = null; b.free = 1.1; b.vx = vx; b.vy = vy; b.spin = rand(-7, 7);
  }

  private resize() {
    // The canvas's own size, not the window's: a scrollbar takes some of that.
    this.W = this.canvas.clientWidth; this.H = this.canvas.clientHeight; this.dpr = Math.min(devicePixelRatio || 1, 1.75);
    this.canvas.width = this.W * this.dpr; this.canvas.height = this.H * this.dpr;
    this.scan = 0;
  }

  private fits() { return this.W === this.canvas.clientWidth && this.H === this.canvas.clientHeight; }

  /** Finds the ledges on the page (they come and go) and where each one is now. */
  private measure(dt: number) {
    if (--this.scan < 0) {
      this.scan = 40;
      this.standing = [...document.querySelectorAll<HTMLElement>("[data-over]")];
      const now = new Set(document.querySelectorAll<HTMLElement>("[data-ledge]"));
      for (const [el, l] of this.ledges) if (!now.has(el)) { this.bits = this.bits.filter(b => b.ledge !== l); this.ledges.delete(el); }
      for (const el of now) if (!this.ledges.has(el)) {
        this.ledges.set(el, { el, x: 0, y: 0, w: 0, h: 0, py: 0, vx: 0, vy: 0, energy: 0, snow: new Float32Array(0),
          cap: +(el.dataset.ledge ?? 14), z: +(el.dataset.z || 0), r: +(el.dataset.r || 12), loose: el.dataset.loose !== undefined, catches: +(el.dataset.catch ?? 1), seen: false, fresh: true, resting: 0,
          here: false, watched: false, isNew: true, goal: null, grown: 0, step: STEP, steady: el.dataset.steady !== undefined });
      }
    }
    const scrolled = scrollY - this.scroll;
    this.overs = [];
    for (const el of this.standing) if (el.dataset.on !== "false") { const r = el.getBoundingClientRect(); if (r.width && r.bottom > 0 && r.top < this.H && el.isConnected) this.overs.push({ x: r.left, y: r.top, w: r.width, h: r.height, z: +(el.dataset.over || 0) }); }
    for (const l of this.ledges.values()) {
      const b = l.el.getBoundingClientRect(), was = l.seen;
      l.z = +(l.el.dataset.z || 0);
      const vx = was && dt ? (b.left - l.x) / dt : 0, vy = was && dt ? (b.top - l.y + (l.el.dataset.fixed ? 0 : scrolled)) / dt : 0;
      if (was) l.energy = l.energy * Math.exp(-dt * 7) + Math.abs(vx - l.vx) + Math.abs(vy - l.vy) * .6;
      l.vx = vx; l.vy = vy; l.py = was ? l.y : b.top; l.x = b.left; l.y = b.top; l.h = b.height;
      // A ledge may stretch a little without its snow being laid out again.
      let n = l.snow.length; if (n < 2 || b.width / (n - 1) > STEP * 1.6 || b.width / (n - 1) < STEP * .7) n = Math.max(2, Math.ceil(b.width / STEP) + 1);
      l.step = b.width / (n - 1);
      if (n !== l.snow.length) { const fit = (old: Float32Array) => Float32Array.from({ length: n }, (_, i) => old[Math.min(old.length - 1, Math.round(i * old.length / n))] ?? 0); l.snow = fit(l.snow); if (l.goal) l.goal = fit(l.goal); }
      l.w = b.width;
      const inView = b.bottom > -40 && b.top < this.H + 40 && b.width > 0;
      // Nothing lands on a window until the window itself is there.
      if (inView && !l.here) l.here = !l.cap || this.visible(l.el);
      if (inView && (l.isNew || !l.here)) l.watched = true;
      l.isNew = false; l.seen = inView && l.here;
      if (l.seen && l.fresh) { l.fresh = false; this.settle(l); l.watched = false; }
    }
  }

  private visible(el: HTMLElement) {
    for (let n: HTMLElement | null = el; n && n !== document.body; n = n.parentElement) if (+getComputedStyle(n).opacity < .98) return false;
    return true;
  }

  /** Something has already landed when you scroll to a ledge. If you were watching it arrive, the snow builds up instead. */
  private settle(l: Ledge) {
    if (!l.cap) return;
    if (SNOWY(this.season)) {
      const a = rand(0, 9), k = this.season === "aurora" ? .5 : .72, build = l.watched && !this.still, to = build ? new Float32Array(l.snow.length) : l.snow;
      if (build) { l.goal = to; l.grown = 0; }
      for (let i = 0; i < l.snow.length; i++) to[i] = Math.max(l.snow[i], l.cap * k * (.72 + .2 * Math.sin(i * .11 + a) + .12 * Math.sin(i * .31 + a * 2)));
    } else if (this.season === "spring" || this.season === "autumn") {
      const n = Math.min(14, Math.round(l.w / 62));
      for (let i = 0; i < n; i++) { const b = this.make(0); b.depth = rand(.5, 1); this.rest(b, l, rand(l.r, l.w - l.r)); b.extra = true; b.alpha = 0; this.bits.push(b); }
    }
  }
  private rest(b: Bit, l: Ledge, lx: number) { b.ledge = l; b.lx = lx / l.w; b.vx = b.vy = 0; b.turn = rand(-.35, .35) + (Math.random() < .5 ? 0 : Math.PI); l.resting++; }

  /** Is this point on a ledge covered by a window in front of it? */
  private covered(l: Ledge, x: number, y: number) {
    for (const o of this.ledges.values()) if (o !== l && o.z > l.z && o.seen && x > o.x && x < o.x + o.w && y > o.y - 1 && y < o.y + o.h) return true;
    return false;
  }

  private shed(l: Ledge) {
    const force = Math.min(1, l.energy / 5200);
    for (const b of this.bits) if (b.ledge === l && Math.random() < force * .5) this.release(b, l.vx * .25 + rand(-130, 130), rand(-190, -40));
    if (!SNOWY(this.season)) return;
    l.goal = null;
    let sum = 0; for (const h of l.snow) sum += h;
    if (sum / l.snow.length < .6) return;
    for (let k = 0; k < 7 + force * 16; k++) {
      const i = Math.floor(rand(0, l.snow.length)), h = l.snow[i];
      if (h < 1 || this.covered(l, l.x + i * l.step, l.y)) continue;
      const b = this.make(l.y - h); b.x = l.x + i * l.step; b.vx = l.vx * .2 + rand(-120, 120); b.vy = rand(-170, 10); b.size = rand(2, 3 + h * .3); b.free = .8; b.alpha = 1; b.extra = true; b.depth = 1;
      this.bits.push(b);
      for (let j = Math.max(0, i - 7); j <= Math.min(l.snow.length - 1, i + 7); j++) l.snow[j] *= .35 + .065 * Math.abs(i - j);
    }
  }

  /** Icons growing up through a ledge's edge push its snow and leaves aside. It slowly fills in again. */
  private push(l: Ledge, dt: number) {
    const up = this.overs.filter(o => o.z === l.z && o.y < l.y - 2 && o.y + o.h > l.y), snow = SNOWY(this.season);
    for (const b of this.bits) if (b.ledge === l && up.some(o => b.x > o.x - 3 && b.x < o.x + o.w + 3)) this.release(b, rand(-90, 90), rand(-190, -90));
    if (!snow || l.goal) return;
    for (let i = 0; i < l.snow.length; i++) {
      const x = l.x + i * l.step, o = up.find(o => x > o.x + 2 && x < o.x + o.w - 2), h = l.snow[i];
      if (!o) { const full = l.cap * (.52 + .12 * Math.sin(i * .13) + .07 * Math.sin(i * .37)); if (h < full) l.snow[i] = Math.min(full, h + dt * 1.6); continue; }
      const low = l.cap * .3; if (h <= low) continue;
      if (Math.random() < dt * 1.1) { const b = this.make(l.y - h); b.x = x; b.y = o.y - 2; b.vx = rand(-90, 90); b.vy = rand(-120, -40); b.size = rand(1.6, 3.4); b.free = .8; b.alpha = 1; b.extra = true; b.depth = .3; this.bits.push(b); }
      l.snow[i] = low + (h - low) * Math.exp(-dt * 9);
    }
  }

  private step(dt: number) {
    const { W, H, pointer: p } = this, s = this.season; this.time += dt;
    // Gusts, for the blizzard.
    const wind = -(430 + 190 * Math.sin(this.time * .8) + 90 * Math.sin(this.time * 2.3));
    const dy = scrollY - this.scroll; this.scroll = scrollY;
    let area: HTMLElement | null = null;
    for (const el of document.querySelectorAll<HTMLElement>("[data-weather]")) { const r = el.getBoundingClientRect(); if (r.top <= H * .55 && r.bottom > H * .55) area = el; }
    this.target = area ? +area.dataset.weather! : .3;
    this.level += (this.target - this.level) * Math.min(1, dt * 2.5);

    const seen = [...this.ledges.values()].filter(l => l.seen);
    for (const l of seen) {
      if (l.goal) {
        l.grown = Math.min(1, l.grown + dt / 1.3);
        for (let i = 0; i < l.snow.length; i++) { const e = Math.min(1, Math.max(0, l.grown * 1.5 - .25 - .25 * Math.sin(i * .19))); l.snow[i] = Math.max(l.snow[i], l.goal[i] * e * e * (3 - 2 * e)); }
        if (l.grown === 1) l.goal = null;
      }
      if (l.loose && l.energy > 900) this.shed(l);
      if (l.steady) this.push(l, dt);
      if (!SNOWY(s)) for (let i = 0; i < l.snow.length; i++) l.snow[i] *= Math.exp(-dt * 2.2);
      // The pointer brushes snow away.
      if (SNOWY(s) && !l.steady && Math.abs(p.y - l.y) < 20 && Math.abs(p.vx) > 120 && p.x > l.x && p.x < l.x + l.w) {
        const i = Math.round((p.x - l.x) / l.step);
        for (let j = Math.max(0, i - 3); j <= Math.min(l.snow.length - 1, i + 3); j++) {
          if (l.snow[j] > 3 && Math.random() < .4) { const b = this.make(l.y - l.snow[j]); b.x = l.x + j * l.step; b.vx = p.vx * .12 + rand(-40, 40); b.vy = rand(-130, -30); b.size = rand(2, 4.5); b.free = .7; b.alpha = 1; b.extra = true; b.depth = 1; this.bits.push(b); }
          l.snow[j] *= .55; if (l.goal) l.goal[j] *= .55;
        }
      }
    }

    let alive = 0; for (const b of this.bits) if (!b.dying && !b.extra) alive++;
    const want = this.count();
    for (let i = alive; i < want; i++) this.bits.push(this.make(s === "fireflies" ? rand(H * .25, H) : rand(-H * .2, H)));
    let spare = alive - want;

    const speed = Math.hypot(p.vx, p.vy);
    this.calm = speed < 14 && p.x > 0 ? this.calm + dt : 0;
    this.bits = this.bits.filter(b => {
      if (b.ledge) {
        const l = b.ledge;
        b.x = l.x + b.lx * l.w; b.y = l.y - b.size * .32; b.alpha = Math.min(1, b.alpha + dt * 2);
        if (l.seen && speed > 160 && Math.hypot(b.x - p.x, b.y - p.y) < 44) this.release(b, p.vx * .16 + rand(-40, 40), -rand(60, 170));
        return true;
      }
      if (b.dying || (spare > 0 && !b.extra)) { if (!b.dying) { b.dying = true; spare--; } b.alpha -= dt * 1.4; if (b.alpha <= 0) return false; }
      else b.alpha = Math.min(1, b.alpha + dt * 1.6);
      b.y -= dy * (.55 + .45 * b.depth);
      b.free = Math.max(0, b.free - dt); b.sway += dt * (b.kind === "winter" ? 1.1 : 1.8);
      if (b.kind === "rain") {
        if (b.free) { b.vy += 900 * dt; } else { b.vx = -70; b.vy = 620 + b.depth * 520; }
      } else if (b.kind === "fireflies") {
        // They wander, shy from a moving pointer, and gather round a still one.
        b.vx += (Math.cos(b.sway * .7 + b.look * 2) * 26 - b.vx) * dt * 1.5; b.vy += (Math.sin(b.sway * .9 + b.look) * 20 - b.vy) * dt * 1.5;
        const ox = b.x - p.x, oy = b.y - p.y, d = Math.hypot(ox, oy);
        if (this.calm > .9 && d < 430) { const r = 46 + b.depth * 74, k = Math.min(1, this.calm - .9), pull = (d - r) * 1.9 * k; b.vx += (-ox / (d + 1) * pull - oy / (d + 1) * 30 * k - b.vx * k) * dt * 2.6; b.vy += (-oy / (d + 1) * pull + ox / (d + 1) * 30 * k - b.vy * k) * dt * 2.6; b.sway += Math.sin(this.time * 2.4 - (b.sway * 1.3 + b.look * 1.7)) * dt * Math.min(2.2, Math.max(0, this.calm - 2)); }
        else if (d < 110 && speed > 20) { b.vx += ox / (d + 1) * dt * 620; b.vy += oy / (d + 1) * dt * 620; }
      } else if (b.kind === "blizzard") {
        if (b.free) b.vy += 500 * dt; else { b.vx += (wind * (.45 + b.depth * .75) - b.vx) * dt * 3; b.vy = 110 + b.depth * 150 + 40 * Math.sin(b.sway * 2); }
      } else {
        const sway = b.kind === "winter" ? 14 : 30, fall = b.kind === "winter" ? 24 + b.depth * 62 : b.kind === "spring" ? 26 + b.depth * 34 : 34 + b.depth * 48;
        b.vx += (Math.sin(b.sway) * sway - b.vx) * dt * 1.4; b.vy += (fall - b.vy) * dt * (b.free ? 2.4 : 1.6);
        b.turn += b.spin * dt; b.spin *= 1 - dt * .35;
        const ox = b.x - p.x, oy = b.y - p.y, d2 = ox * ox + oy * oy;
        if (d2 < 6400 && speed > 60) { const f = (1 - Math.sqrt(d2) / 80) * dt * 7; b.vx += p.vx * f * .5; b.vy += p.vy * f * .4; }
      }
      const before = b.y; b.x += b.vx * dt; b.y += b.vy * dt;
      if (b.kind !== "fireflies" && !b.free && b.vy > 0 && b.depth > .35 && !b.dying) for (const l of seen) {
        const x = b.x - l.x;
        if (b.luck > l.catches || x < l.r * .6 || x > l.w - l.r * .6) continue;
        const i = Math.round(x / l.step), top = l.y - (b.kind === "winter" || b.kind === "blizzard" ? l.snow[i] || 0 : b.size * .32);
        if (before > top + 3 + Math.max(0, l.py - l.y) || b.y < top || this.covered(l, b.x, l.y)) continue;
        if (b.kind === "winter" || b.kind === "blizzard") {
          const add = b.size * .55 * Math.max(0, 1 - l.snow[i] / l.cap);
          for (let j = -4; j <= 4; j++) if (l.snow[i + j] !== undefined) l.snow[i + j] += add * (1 - Math.abs(j) / 5) * .6;
          if (b.extra) return false;
          Object.assign(b, this.make(-12), { alpha: 1 }); return true;
        }
        if (b.kind === "rain") {
          for (let k = 0; k < 2; k++) this.splashes.push({ x: b.x, y: l.y - 1, vx: rand(-70, 70), vy: rand(-150, -60), life: 1 });
          if (b.extra) return false;
          Object.assign(b, this.make(rand(-90, -20)), { alpha: 1 }); return true;
        }
        if (l.resting < l.w / 34) { this.rest(b, l, x); return true; }
      }
      if (b.y > H + 40 || b.x < -120 || b.x > W + 120) {
        if (b.extra || b.dying) return false;
        if (b.kind === "fireflies") { b.x = Math.min(W + 60, Math.max(-60, b.x)); b.y = Math.min(H, b.y); }
        else if (b.kind === "blizzard" && b.x < -120) { b.x = W + rand(0, 110); b.y = rand(-H * .35, H * .95); }
        else Object.assign(b, this.make(-20), { alpha: 1 });
      } else if (b.y < -H * .5) { if (b.extra) return false; b.y += H * 1.5; }
      return true;
    });
    this.sky(dt, seen);
    // Now and then a resting leaf slips off, so the crowd keeps moving.
    if (Math.random() < dt * .5) { const r = this.bits.filter(b => b.ledge?.seen); if (r.length) this.release(r[Math.floor(rand(0, r.length))], rand(-40, 40), rand(-50, -10)); }
    this.splashes = this.splashes.filter(q => { q.vy += 620 * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.life -= dt * 3; return q.life > 0; });
    p.vx *= Math.exp(-dt * 9); p.vy *= Math.exp(-dt * 9);
  }

  /** A shell opens. */
  private open(x: number, y: number, power = 1) {
    const [a, b] = SHELLS[Math.floor(rand(0, SHELLS.length))], n = Math.round(96 * power), ring = Math.random() < .2, v = rand(270, 390) * power;
    this.flashes.push({ x, y, life: 1, r: 150 * power });
    for (let i = 0; i < n && this.sparks.length < 1100; i++) {
      const at = i / n * Math.PI * 2 + rand(-.05, .05), r = ring ? v : v * Math.sqrt(rand(.05, 1));
      this.sparks.push({ x, y, vx: Math.cos(at) * r, vy: Math.sin(at) * r - 20, life: 1, fade: rand(.42, .75), size: rand(1.6, 3) * power, hue: Math.random() < .3 ? b : a, fall: 85 });
    }
  }
  /** One flies past, or down to a point you picked. */
  private meteor(x?: number, y?: number) {
    const v = rand(760, 980), at = rand(.42, .62), vx = -Math.cos(at) * v, vy = Math.sin(at) * v;
    if (x !== undefined && y !== undefined) { const t = Math.min(.55, (y + 60) / vy + .2); this.meteors.push({ x: x - vx * t, y: y - vy * t, vx, vy, life: 1.5 }); }
    else this.meteors.push({ x: rand(this.W * .3, this.W * 1.25), y: rand(-80, this.H * .25), vx, vy, life: rand(.8, 1.4) });
  }

  /** Fireworks and shooting stars. */
  private sky(dt: number, seen: Ledge[]) {
    const { W, H, season: s } = this;
    if ((s === "fireworks" || s === "starfall") && (this.next -= dt) < 0) {
      this.next = (s === "fireworks" ? rand(.25, .75) : rand(.5, 1.5)) / Math.max(.18, this.level);
      if (s === "starfall") this.meteor(); else this.rockets.push({ x: rand(W * .08, W * .92), y: H + 10, vx: rand(-34, 34), vy: -rand(620, 760), to: rand(H * .1, H * .46) });
    }
    this.rockets = this.rockets.filter(r => {
      r.x += r.vx * dt; r.y += r.vy * dt;
      this.sparks.push({ x: r.x, y: r.y, vx: rand(-14, 14), vy: rand(20, 80), life: .7, fade: 1.9, size: 1.3, hue: "#FFD9A0", fall: 60 });
      if (r.y > r.to) return true;
      if (s === "fireworks") this.open(r.x, r.y, rand(.75, 1.15)); return false;
    });
    this.meteors = this.meteors.filter(m => {
      const was = m.y; m.x += m.vx * dt; m.y += m.vy * dt; m.life -= dt;
      for (const l of seen) if (was <= l.y && m.y >= l.y && m.x > l.x + l.r && m.x < l.x + l.w - l.r && !this.covered(l, m.x, l.y)) {
        for (let i = 0; i < 22; i++) this.sparks.push({ x: m.x, y: l.y - 1, vx: rand(-150, 150) + m.vx * .1, vy: rand(-230, -30), life: 1, fade: rand(1, 1.8), size: rand(1, 2.2), hue: Math.random() < .5 ? "#FFF6D8" : "#BFD4FF", fall: 420 });
        return false;
      }
      return m.life > 0 && m.y < H + 60;
    });
    this.flashes = this.flashes.filter(f => (f.life -= dt * 3.2) > 0);
    const drag = Math.exp(-dt * 1.5);
    this.sparks = this.sparks.filter(q => { q.vx *= drag; q.vy = q.vy * drag + q.fall * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.life -= dt * q.fade; return q.life > 0; });
  }

  private tick(now: number) {
    const dt = Math.min(.04, Math.max(0, (now - this.last) / 1000)); this.last = now;
    if (!dt) return;
    if (!this.fits()) this.resize();
    this.measure(dt); this.step(dt); this.draw();
  }
  /** Reduced motion: a still picture, redrawn only when the page moves. */
  private once() {
    if (!this.fits()) this.resize();
    this.scan = 0; this.measure(0); this.draw();
    // Look again if a window is still on its way in.
    clearTimeout(this.again); if ([...this.ledges.values()].some(l => !l.here && l.y < this.H && l.y + l.h > 0)) this.again = window.setTimeout(() => this.once(), 120);
  }

  private drawBits(bits: Bit[]) {
    const { c, H } = this;
    for (const b of bits) {
      if (b.y < -40 || b.y > H + 40) continue;
      if (b.kind === "rain") {
        c.globalAlpha = b.alpha * (.28 + b.depth * .44); c.strokeStyle = "#DCE8FF"; c.lineWidth = .8 + b.depth * 1.1;
        const k = b.size / Math.hypot(b.vx, b.vy || 1); c.beginPath(); c.moveTo(b.x, b.y); c.lineTo(b.x - b.vx * k, b.y - b.vy * k); c.stroke(); continue;
      }
      if (b.kind === "fireflies") {
        const glow = Math.pow(.5 + .5 * Math.sin(b.sway * 1.3 + b.look * 1.7), 2), r = b.size * (5 + glow * 5);
        c.globalAlpha = b.alpha * (.12 + glow * .88); c.drawImage(this.sprites.glow, b.x - r, b.y - r, r * 2, r * 2); continue;
      }
      if (b.kind === "blizzard" && !b.free) {
        c.globalAlpha = b.alpha * (.35 + b.depth * .5); c.strokeStyle = "#fff"; c.lineWidth = b.size * 1.25;
        c.beginPath(); c.moveTo(b.x, b.y); c.lineTo(b.x - b.vx * .016, b.y - b.vy * .016); c.stroke(); continue;
      }
      if (b.kind === "winter" || b.kind === "blizzard") { c.globalAlpha = b.alpha * (.5 + b.depth * .5); const r = b.size * 1.9; c.drawImage(this.sprites.snow, b.x - r, b.y - r, r * 2, r * 2); continue; }
      const sprite = this.sprites[b.kind === "autumn" ? "leaf" + b.look % LEAVES.length : "petal" + b.look % PETALS.length];
      c.globalAlpha = b.alpha * (.7 + b.depth * .3); c.save(); c.translate(b.x, b.y); c.rotate(b.turn);
      if (!b.ledge) c.scale(1, .55 + .45 * Math.abs(Math.cos(b.sway * .9))); else c.scale(1, .62);
      c.drawImage(sprite, -b.size * 1.15, -b.size * 1.15, b.size * 2.3, b.size * 2.3); c.restore();
    }
  }

  private draw() {
    const { c, W, H } = this;
    c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0); c.clearRect(0, 0, W, H);
    // What lies on ledges, from back to front. Whatever stands in front of a ledge is then cut out of it,
    // so only falling weather passes over Dock icons.
    c.lineCap = "round";
    const resting = this.bits.filter(b => b.ledge?.seen && !this.covered(b.ledge, b.x, b.ledge.y));
    const cut = new Set(this.overs.map(o => o.z)), levels = new Set([...[...this.ledges.values()].map(l => l.z), ...cut]);
    for (const z of [...levels].sort((a, b) => a - b)) {
      for (const l of this.ledges.values()) if (l.seen && l.z === z) this.drawSnow(l);
      this.drawBits(resting.filter(b => b.ledge!.z === z));
      if (!cut.has(z)) continue;
      c.globalAlpha = 1; c.globalCompositeOperation = "destination-out"; c.fillStyle = "#000"; c.beginPath();
      for (const o of this.overs) if (o.z === z) c.roundRect(o.x + .4, o.y + .4, o.w - .8, o.h - .8, Math.min(o.w, o.h) * .23);
      c.fill(); c.globalCompositeOperation = "source-over";
    }
    this.drawBits(this.bits.filter(b => !b.ledge));
    c.fillStyle = "#E6EFFF";
    for (const q of this.splashes) { c.globalAlpha = q.life * .8; c.beginPath(); c.arc(q.x, q.y, 1.3, 0, 7); c.fill(); }
    for (const f of this.flashes) { c.globalAlpha = f.life * .55; c.drawImage(this.sprites.glow, f.x - f.r, f.y - f.r, f.r * 2, f.r * 2); }
    for (const q of this.sparks) {
      c.globalAlpha = Math.min(1, q.life * 1.6); c.strokeStyle = q.hue; c.lineWidth = q.size;
      c.beginPath(); c.moveTo(q.x, q.y); c.lineTo(q.x - q.vx * .06, q.y - q.vy * .06); c.stroke();
    }
    for (const m of this.meteors) {
      const tx = m.x - m.vx * .2, ty = m.y - m.vy * .2, g = c.createLinearGradient(m.x, m.y, tx, ty);
      g.addColorStop(0, "#FFFDF0"); g.addColorStop(.25, "rgba(200,220,255,.75)"); g.addColorStop(1, "rgba(160,190,255,0)");
      c.globalAlpha = Math.min(1, m.life * 3); c.strokeStyle = g; c.lineWidth = 2.6; c.beginPath(); c.moveTo(m.x, m.y); c.lineTo(tx, ty); c.stroke();
      c.drawImage(this.sprites.glow, m.x - 13, m.y - 13, 26, 26);
    }
    c.globalAlpha = 1;
  }

  /** How far a rounded corner drops away from the ledge's top line. */
  private drop(l: Ledge, x: number) {
    const e = Math.min(x, l.w - x);
    return e >= l.r ? 0 : l.r - Math.sqrt(Math.max(0, l.r * l.r - (l.r - Math.max(0, e)) ** 2));
  }

  private drawSnow(l: Ledge) {
    const { c } = this, n = l.snow.length, s = l.snow, step = l.w / (n - 1);
    // Smoothed, thinning out over the rounded corners.
    const from = l.r * .28, over = l.r * .9 + 10;
    const at = (i: number) => {
      const h = ((s[i - 2] ?? s[i]) + (s[i - 1] ?? s[i]) * 2 + s[i] * 3 + (s[i + 1] ?? s[i]) * 2 + (s[i + 2] ?? s[i])) / 9;
      const x = i * step, e = Math.min(1, Math.max(0, (Math.min(x, l.w - x) - from) / over));
      return h * Math.sqrt(e * (2 - e));
    };
    const bare = (i: number) => at(i) < .8 || this.covered(l, l.x + i * step, l.y);
    let i = 0;
    while (i < n) {
      while (i < n && bare(i)) i++;
      const a = i; while (i < n && !bare(i)) i++;
      if (i - a < 2) continue;
      const pt = (k: number) => { const x = k * step; return [l.x + x, l.y + this.drop(l, x)] as const; };
      const g = c.createLinearGradient(0, l.y - l.cap, 0, l.y + 4); g.addColorStop(0, "#FFFFFF"); g.addColorStop(.5, "#F7FAFF"); g.addColorStop(1, "#BFD0F2");
      c.beginPath(); let [px, py] = pt(a); c.moveTo(px, py + 1.5); py -= at(a) * .4; c.lineTo(px, py);
      for (let k = a + 1; k < i; k++) { const [x, base] = pt(k), y = base - at(k); c.quadraticCurveTo(px, py, (px + x) / 2, (py + y) / 2); px = x; py = y; }
      for (let k = i - 1; k >= a; k--) { const [x, base] = pt(k); c.lineTo(x, base + 1.5); }
      c.closePath(); c.fillStyle = g; c.fill();
    }
  }

  private makeSprites() {
    const make = (draw: (c: CanvasRenderingContext2D) => void) => { const e = document.createElement("canvas"); e.width = e.height = 96; const c = e.getContext("2d")!; c.translate(48, 48); draw(c); return e; };
    this.sprites.snow = make(c => { const g = c.createRadialGradient(0, 0, 0, 0, 0, 46); g.addColorStop(0, "#fff"); g.addColorStop(.36, "rgba(255,255,255,.95)"); g.addColorStop(.6, "rgba(222,231,252,.42)"); g.addColorStop(1, "rgba(200,214,246,0)"); c.fillStyle = g; c.fillRect(-48, -48, 96, 96); });
    this.sprites.glow = make(c => { const g = c.createRadialGradient(0, 0, 0, 0, 0, 46); g.addColorStop(0, "#FFFCE0"); g.addColorStop(.14, "#FFE98A"); g.addColorStop(.32, "rgba(255,208,84,.42)"); g.addColorStop(1, "rgba(255,190,60,0)"); c.fillStyle = g; c.fillRect(-48, -48, 96, 96); });
    LEAVES.forEach(([a, b], i) => this.sprites["leaf" + i] = make(c => {
      const half = (s: number) => { c.beginPath(); c.moveTo(42, 0); c.bezierCurveTo(24, 10 * s, 18, 30 * s, -8, 27 * s); c.bezierCurveTo(-26, 25 * s, -34, 12 * s, -36, 0); c.closePath(); };
      half(1); c.fillStyle = a; c.fill(); half(-1); c.fillStyle = b; c.fill();
      c.strokeStyle = "rgba(120,45,15,.55)"; c.lineCap = "round"; c.lineWidth = 3; c.beginPath(); c.moveTo(30, 0); c.lineTo(-46, 2); c.stroke();
      c.lineWidth = 1.8; for (const x of [-16, 0, 14]) for (const s of [1, -1]) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 10, 13 * s); c.stroke(); }
    }));
    PETALS.forEach(([a, b], i) => this.sprites["petal" + i] = make(c => {
      const g = c.createLinearGradient(-40, 0, 40, 0); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g;
      c.beginPath(); c.moveTo(-38, 0); c.bezierCurveTo(-18, 30, 22, 30, 36, 10); c.quadraticCurveTo(26, 3, 28, 0); c.quadraticCurveTo(26, -3, 36, -10); c.bezierCurveTo(22, -30, -18, -30, -38, 0); c.fill();
    }));
  }
}

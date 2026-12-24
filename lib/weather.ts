// The page's weather: one canvas over the whole window. Snow piles up on anything marked
// data-ledge, leaves and petals rest on it, rain splashes off it, and a shaken ledge sheds.
export type Season = "winter" | "spring" | "rain" | "autumn";
export const SEASONS: Season[] = ["winter", "spring", "rain", "autumn"];

type Bit = {
  kind: Season; x: number; y: number; vx: number; vy: number; size: number; turn: number; spin: number;
  sway: number; depth: number; luck: number; look: number; free: number; alpha: number; dying: boolean; extra: boolean;
  ledge: Ledge | null; lx: number;
};
type Ledge = {
  el: HTMLElement; x: number; y: number; w: number; h: number; py: number; vx: number; vy: number; energy: number;
  snow: Float32Array; cap: number; z: number; r: number; loose: boolean; catches: number; seen: boolean; fresh: boolean; resting: number;
};
type Splash = { x: number; y: number; vx: number; vy: number; life: number };

const STEP = 5;
const rand = (a: number, b: number) => a + Math.random() * (b - a);
const LEAVES = [["#E8743A", "#FBA562"], ["#D9583A", "#F0835A"], ["#DFA03A", "#FFD67A"], ["#B9482E", "#E67F3C"]];
const PETALS = [["#F4B3C8", "#FBD3DF"], ["#F8C6D6", "#FFE6EC"]];

export class Weather {
  private c: CanvasRenderingContext2D;
  private W = 0; private H = 0; private dpr = 1;
  private bits: Bit[] = []; private splashes: Splash[] = [];
  private ledges = new Map<HTMLElement, Ledge>();
  private sprites: Record<string, HTMLCanvasElement> = {};
  private season: Season = "winter";
  private level = 1; private target = 1;
  private pointer = { x: -999, y: -999, vx: 0, vy: 0 };
  private last = 0; private frame = 0; private scroll = 0; private scan = 0; private flash = 0;
  private off: (() => void)[] = [];

  constructor(private canvas: HTMLCanvasElement, private still: boolean) {
    this.c = canvas.getContext("2d")!;
    this.makeSprites();
    this.resize();
    const on = <K extends keyof WindowEventMap>(n: K, f: (e: WindowEventMap[K]) => void) => {
      addEventListener(n, f, { passive: true }); this.off.push(() => removeEventListener(n, f));
    };
    on("resize", () => { this.resize(); if (still) this.once(); });
    if (still) { on("scroll", () => this.once()); this.once(); return; }
    on("pointermove", e => {
      const p = this.pointer;
      if (p.x > -900) { p.vx = p.vx * .5 + (e.clientX - p.x) * 30; p.vy = p.vy * .5 + (e.clientY - p.y) * 30; }
      p.x = e.clientX; p.y = e.clientY;
    });
    on("pointerdown", e => this.burst(e.clientX, e.clientY, 9));
    this.scroll = scrollY; this.last = performance.now();
    const loop = (now: number) => { this.frame = requestAnimationFrame(loop); this.tick(now); };
    this.frame = requestAnimationFrame(loop);
  }
  destroy() { cancelAnimationFrame(this.frame); this.off.forEach(f => f()); }

  setSeason(s: Season) {
    if (s === this.season) return;
    this.season = s;
    for (const b of this.bits) { b.dying = true; if (b.ledge) this.release(b, rand(-60, 60), rand(-40, 20)); }
    for (const l of this.ledges.values()) l.fresh = true;
    if (this.still) { this.bits = []; for (const l of this.ledges.values()) l.snow.fill(0); this.once(); }
  }

  /** A handful of the season thrown into the air. */
  burst(x: number, y: number, n = 14) {
    for (let i = 0; i < n; i++) {
      const b = this.make(y); b.x = x; b.vx = rand(-190, 190); b.vy = rand(-330, -70); b.free = .9; b.alpha = 1; b.extra = true; b.depth = 1;
      if (this.season === "winter") b.size = rand(2.5, 6);
      this.bits.push(b);
    }
  }

  private count() {
    const w = this.W, k = { winter: w / 5.5, spring: w / 20, rain: w / 6, autumn: w / 25 }[this.season];
    const [lo, hi] = { winter: [90, 300], spring: [28, 90], rain: [80, 260], autumn: [24, 72] }[this.season];
    return Math.round(Math.min(hi, Math.max(lo, k)) * this.level);
  }

  private make(y: number): Bit {
    const k = this.season, depth = Math.random();
    const size = { winter: 1.3 + depth * depth * 4.6, spring: 6 + depth * 7, rain: 12 + depth * 20, autumn: 8 + depth * 11 }[k];
    const vy = { winter: 24 + depth * 62, spring: 26 + depth * 34, rain: 620 + depth * 520, autumn: 34 + depth * 48 }[k];
    return { kind: k, x: rand(-60, this.W + 60), y, vx: 0, vy, size, turn: rand(0, 6.3), spin: rand(-1.4, 1.4), sway: rand(0, 6.3), depth, luck: Math.random(),
             look: Math.floor(rand(0, 4)), free: 0, alpha: 0, dying: false, extra: false, ledge: null, lx: 0 };
  }

  private release(b: Bit, vx: number, vy: number) {
    if (b.ledge) b.ledge.resting--;
    b.ledge = null; b.free = 1.1; b.vx = vx; b.vy = vy; b.spin = rand(-7, 7);
  }

  private resize() {
    this.W = innerWidth; this.H = innerHeight; this.dpr = Math.min(devicePixelRatio || 1, 1.75);
    this.canvas.width = this.W * this.dpr; this.canvas.height = this.H * this.dpr;
    this.scan = 0;
  }

  /** Finds the ledges on the page (they come and go) and where each one is now. */
  private measure(dt: number) {
    if (--this.scan < 0) {
      this.scan = 40;
      const now = new Set(document.querySelectorAll<HTMLElement>("[data-ledge]"));
      for (const [el, l] of this.ledges) if (!now.has(el)) { this.bits = this.bits.filter(b => b.ledge !== l); this.ledges.delete(el); }
      for (const el of now) if (!this.ledges.has(el)) {
        this.ledges.set(el, { el, x: 0, y: 0, w: 0, h: 0, py: 0, vx: 0, vy: 0, energy: 0, snow: new Float32Array(0),
          cap: +(el.dataset.ledge || 14), z: +(el.dataset.z || 0), r: +(el.dataset.r || 12), loose: el.dataset.loose !== undefined, catches: +(el.dataset.catch || 1), seen: false, fresh: true, resting: 0 });
      }
    }
    const scrolled = scrollY - this.scroll;
    for (const l of this.ledges.values()) {
      const b = l.el.getBoundingClientRect(), was = l.seen;
      l.z = +(l.el.dataset.z || 0);
      const vx = was && dt ? (b.left - l.x) / dt : 0, vy = was && dt ? (b.top - l.y + (l.el.dataset.fixed ? 0 : scrolled)) / dt : 0;
      if (was) l.energy = l.energy * Math.exp(-dt * 7) + Math.abs(vx - l.vx) + Math.abs(vy - l.vy) * .6;
      l.vx = vx; l.vy = vy; l.py = was ? l.y : b.top; l.x = b.left; l.y = b.top; l.h = b.height;
      const n = Math.max(2, Math.ceil(b.width / STEP) + 1);
      if (n !== l.snow.length) { const old = l.snow; l.snow = new Float32Array(n); if (old.length) for (let i = 0; i < n; i++) l.snow[i] = old[Math.min(old.length - 1, Math.round(i * old.length / n))]; }
      l.w = b.width;
      l.seen = b.bottom > -40 && b.top < this.H + 40 && b.width > 0;
      if (l.seen && l.fresh) { l.fresh = false; this.settle(l); }
    }
  }

  /** Something has already landed by the time you first see a ledge. */
  private settle(l: Ledge) {
    if (this.season === "winter") {
      const a = rand(0, 9), k = .72;
      for (let i = 0; i < l.snow.length; i++) l.snow[i] = Math.max(l.snow[i], l.cap * k * (.72 + .2 * Math.sin(i * .11 + a) + .12 * Math.sin(i * .31 + a * 2)));
    } else if (this.season !== "rain") {
      const n = Math.min(14, Math.round(l.w / 62));
      for (let i = 0; i < n; i++) { const b = this.make(0); b.depth = rand(.5, 1); this.rest(b, l, rand(l.r, l.w - l.r)); b.extra = true; b.alpha = 0; this.bits.push(b); }
    }
  }
  private rest(b: Bit, l: Ledge, lx: number) { b.ledge = l; b.lx = lx; b.vx = b.vy = 0; b.turn = rand(-.35, .35) + (Math.random() < .5 ? 0 : Math.PI); l.resting++; }

  /** Is this point on a ledge covered by a window in front of it? */
  private covered(l: Ledge, x: number, y: number) {
    if (!l.z) return false;
    for (const o of this.ledges.values()) if (o !== l && o.z > l.z && o.seen && x > o.x && x < o.x + o.w && y > o.y - 1 && y < o.y + o.h) return true;
    return false;
  }

  private shed(l: Ledge) {
    const force = Math.min(1, l.energy / 5200);
    for (const b of this.bits) if (b.ledge === l && Math.random() < force * .5) this.release(b, l.vx * .25 + rand(-130, 130), rand(-190, -40));
    if (this.season !== "winter") return;
    let sum = 0; for (const h of l.snow) sum += h;
    if (sum / l.snow.length < .6) return;
    for (let k = 0; k < 7 + force * 16; k++) {
      const i = Math.floor(rand(0, l.snow.length)), h = l.snow[i];
      if (h < 1 || this.covered(l, l.x + i * STEP, l.y)) continue;
      const b = this.make(l.y - h); b.x = l.x + i * STEP; b.vx = l.vx * .2 + rand(-120, 120); b.vy = rand(-170, 10); b.size = rand(2, 3 + h * .3); b.free = .8; b.alpha = 1; b.extra = true; b.depth = 1;
      this.bits.push(b);
      for (let j = Math.max(0, i - 7); j <= Math.min(l.snow.length - 1, i + 7); j++) l.snow[j] *= .35 + .065 * Math.abs(i - j);
    }
  }

  private step(dt: number) {
    const { W, H, pointer: p } = this, s = this.season;
    const dy = scrollY - this.scroll; this.scroll = scrollY;
    let area: HTMLElement | null = null;
    for (const el of document.querySelectorAll<HTMLElement>("[data-weather]")) { const r = el.getBoundingClientRect(); if (r.top <= H * .55 && r.bottom > H * .55) area = el; }
    this.target = area ? +area.dataset.weather! : .3;
    this.level += (this.target - this.level) * Math.min(1, dt * 2.5);

    const seen = [...this.ledges.values()].filter(l => l.seen);
    for (const l of seen) {
      if (l.loose && l.energy > 900) this.shed(l);
      if (s !== "winter") for (let i = 0; i < l.snow.length; i++) l.snow[i] *= Math.exp(-dt * 2.2);
      // The pointer brushes snow away.
      if (s === "winter" && Math.abs(p.y - l.y) < 20 && Math.abs(p.vx) > 120 && p.x > l.x && p.x < l.x + l.w) {
        const i = Math.round((p.x - l.x) / STEP);
        for (let j = Math.max(0, i - 3); j <= Math.min(l.snow.length - 1, i + 3); j++) {
          if (l.snow[j] > 3 && Math.random() < .4) { const b = this.make(l.y - l.snow[j]); b.x = l.x + j * STEP; b.vx = p.vx * .12 + rand(-40, 40); b.vy = rand(-130, -30); b.size = rand(2, 4.5); b.free = .7; b.alpha = 1; b.extra = true; b.depth = 1; this.bits.push(b); }
          l.snow[j] *= .55;
        }
      }
    }

    let alive = 0; for (const b of this.bits) if (!b.dying && !b.extra) alive++;
    const want = this.count();
    for (let i = alive; i < want; i++) this.bits.push(this.make(rand(-H * .2, H)));
    let spare = alive - want;

    const speed = Math.hypot(p.vx, p.vy);
    this.bits = this.bits.filter(b => {
      if (b.ledge) {
        const l = b.ledge;
        b.x = l.x + b.lx; b.y = l.y - b.size * .32; b.alpha = Math.min(1, b.alpha + dt * 2);
        if (l.seen && speed > 160 && Math.hypot(b.x - p.x, b.y - p.y) < 44) this.release(b, p.vx * .16 + rand(-40, 40), -rand(60, 170));
        return true;
      }
      if (b.dying || (spare > 0 && !b.extra)) { if (!b.dying) { b.dying = true; spare--; } b.alpha -= dt * 1.4; if (b.alpha <= 0) return false; }
      else b.alpha = Math.min(1, b.alpha + dt * 1.6);
      b.y -= dy * (.55 + .45 * b.depth);
      b.free = Math.max(0, b.free - dt); b.sway += dt * (b.kind === "winter" ? 1.1 : 1.8);
      if (b.kind === "rain") {
        if (b.free) { b.vy += 900 * dt; } else { b.vx = -70; b.vy = 620 + b.depth * 520; }
      } else {
        const sway = b.kind === "winter" ? 14 : 30, fall = b.kind === "winter" ? 24 + b.depth * 62 : b.kind === "spring" ? 26 + b.depth * 34 : 34 + b.depth * 48;
        b.vx += (Math.sin(b.sway) * sway - b.vx) * dt * 1.4; b.vy += (fall - b.vy) * dt * (b.free ? 2.4 : 1.6);
        b.turn += b.spin * dt; b.spin *= 1 - dt * .35;
        const ox = b.x - p.x, oy = b.y - p.y, d2 = ox * ox + oy * oy;
        if (d2 < 6400 && speed > 60) { const f = (1 - Math.sqrt(d2) / 80) * dt * 7; b.vx += p.vx * f * .5; b.vy += p.vy * f * .4; }
      }
      const before = b.y; b.x += b.vx * dt; b.y += b.vy * dt;
      if (!b.free && b.vy > 0 && b.depth > .35 && !b.dying) for (const l of seen) {
        const x = b.x - l.x;
        if (b.luck > l.catches || x < l.r * .6 || x > l.w - l.r * .6) continue;
        const i = Math.round(x / STEP), top = l.y - (b.kind === "winter" ? l.snow[i] || 0 : b.size * .32);
        if (before > top + 3 + Math.max(0, l.py - l.y) || b.y < top || this.covered(l, b.x, l.y)) continue;
        if (b.kind === "winter") {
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
        Object.assign(b, this.make(-20), { alpha: 1 });
      } else if (b.y < -H * .5) { if (b.extra) return false; b.y += H * 1.5; }
      return true;
    });
    // Now and then a resting leaf slips off, so the crowd keeps moving.
    if (Math.random() < dt * .5) { const r = this.bits.filter(b => b.ledge?.seen); if (r.length) this.release(r[Math.floor(rand(0, r.length))], rand(-40, 40), rand(-50, -10)); }
    this.splashes = this.splashes.filter(q => { q.vy += 620 * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.life -= dt * 3; return q.life > 0; });
    p.vx *= Math.exp(-dt * 9); p.vy *= Math.exp(-dt * 9);
  }

  private tick(now: number) {
    const dt = Math.min(.04, (now - this.last) / 1000); this.last = now;
    if (!dt) return;
    this.measure(dt); this.step(dt); this.draw();
  }
  /** Reduced motion: a still picture, redrawn only when the page moves. */
  private once() { this.scan = 0; this.measure(0); this.draw(); }

  private draw() {
    const { c, W, H } = this;
    c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0); c.clearRect(0, 0, W, H);
    for (const l of this.ledges.values()) if (l.seen) this.drawSnow(l);
    c.lineCap = "round";
    for (const b of this.bits) {
      if (b.ledge && (!b.ledge.seen || this.covered(b.ledge, b.x, b.ledge.y))) continue;
      if (b.y < -40 || b.y > H + 40) continue;
      if (b.kind === "rain") {
        c.globalAlpha = b.alpha * (.28 + b.depth * .44); c.strokeStyle = "#DCE8FF"; c.lineWidth = .8 + b.depth * 1.1;
        const k = b.size / Math.hypot(b.vx, b.vy || 1); c.beginPath(); c.moveTo(b.x, b.y); c.lineTo(b.x - b.vx * k, b.y - b.vy * k); c.stroke(); continue;
      }
      if (b.kind === "winter") { c.globalAlpha = b.alpha * (.5 + b.depth * .5); const r = b.size * 1.9; c.drawImage(this.sprites.snow, b.x - r, b.y - r, r * 2, r * 2); continue; }
      const sprite = this.sprites[b.kind === "autumn" ? "leaf" + b.look % LEAVES.length : "petal" + b.look % PETALS.length];
      c.globalAlpha = b.alpha * (.7 + b.depth * .3); c.save(); c.translate(b.x, b.y); c.rotate(b.turn);
      if (!b.ledge) c.scale(1, .55 + .45 * Math.abs(Math.cos(b.sway * .9))); else c.scale(1, .62);
      c.drawImage(sprite, -b.size * 1.15, -b.size * 1.15, b.size * 2.3, b.size * 2.3); c.restore();
    }
    c.fillStyle = "#E6EFFF";
    for (const q of this.splashes) { c.globalAlpha = q.life * .8; c.beginPath(); c.arc(q.x, q.y, 1.3, 0, 7); c.fill(); }
    c.globalAlpha = 1;
  }

  /** How far a rounded corner drops away from the ledge's top line. */
  private drop(l: Ledge, x: number) {
    const e = Math.min(x, l.w - x);
    return e >= l.r ? 0 : l.r - Math.sqrt(Math.max(0, l.r * l.r - (l.r - Math.max(0, e)) ** 2));
  }

  private drawSnow(l: Ledge) {
    const { c } = this, n = l.snow.length, s = l.snow;
    // Smoothed, thinning out over the rounded corners.
    const from = l.r * .28, over = l.r * .9 + 10;
    const at = (i: number) => {
      const h = ((s[i - 2] ?? s[i]) + (s[i - 1] ?? s[i]) * 2 + s[i] * 3 + (s[i + 1] ?? s[i]) * 2 + (s[i + 2] ?? s[i])) / 9;
      const x = Math.min(i * STEP, l.w), e = Math.min(1, Math.max(0, (Math.min(x, l.w - x) - from) / over));
      return h * Math.sqrt(e * (2 - e));
    };
    const bare = (i: number) => at(i) < .8 || this.covered(l, l.x + i * STEP, l.y);
    let i = 0;
    while (i < n) {
      while (i < n && bare(i)) i++;
      const a = i; while (i < n && !bare(i)) i++;
      if (i - a < 2) continue;
      const pt = (k: number) => { const x = Math.min(k * STEP, l.w); return [l.x + x, l.y + this.drop(l, x)] as const; };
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

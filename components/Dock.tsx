"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { cancelFrame, frame, useReducedMotion } from "motion/react";
import { useSky } from "./Sky";

const APPS = ["SuperGitSight", "MilestoneClip", "CodeClip", "Tumblesky", "Collabydraw", "Shopify"];
/** How big the icon under the pointer gets, how far the swell reaches (in icons), and how the launch bounce runs. */
const PEAK = 1.72, REACH = 2.6, HOP = .62, HOPS = 3;

/** Where a point of the resting Dock moves to: everything swells around the pointer, which stays where it is. */
function swell(x: number, at: number, extra: number, reach: number) {
  const u = Math.max(-reach, Math.min(reach, x - at));
  return x + extra * (u / 2 + reach / (2 * Math.PI) * Math.sin(Math.PI * u / reach));
}

export function Dock() {
  const { gust } = useSky(), still = useReducedMotion();
  const box = useRef<HTMLDivElement>(null), shelf = useRef<HTMLDivElement>(null), tag = useRef<HTMLSpanElement>(null);
  const icons = useRef<(HTMLButtonElement | null)[]>([]), dots = useRef<(HTMLElement | null)[]>([]);
  const launched = useRef<number[]>(APPS.map(() => 0)), focused = useRef(-1), tapped = useRef({ i: -1, until: 0 });
  const [running, setRunning] = useState<string[]>(["Tumblesky"]);
  const run = useCallback((name: string) => setRunning(r => r.includes(name) ? r : [...r, name]), []);

  useEffect(() => {
    const el = box.current!, bar = shelf.current!, label = tag.current!, desk = el.parentElement!;
    const pointer = { x: 0, y: 0, on: false };
    let at = 0, grow = 0, speed = 0, inside = false, named = -1, idle = false, last = "";
    let rect = el.getBoundingClientRect(), room = desk.getBoundingClientRect();
    let rest: { x: number; w: number }[] = [], tagW = 0;
    // offsetLeft ignores transforms, so this is always the Dock at rest.
    const measure = () => { rest = icons.current.map(b => ({ x: b!.offsetLeft, w: b!.offsetWidth })); last = ""; };
    const look = new ResizeObserver(measure); look.observe(el); measure();
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") { pointer.on = false; return; }
      pointer.x = e.clientX; pointer.y = e.clientY;
      // Not while a window is being dragged across, or under the menu bar at the top of the page.
      pointer.on = !(e.buttons && !inside) && !(e.target as Element).closest?.(".nav");
    };
    const gone = () => { pointer.on = false; };
    addEventListener("pointermove", move, { passive: true }); addEventListener("blur", gone); document.documentElement.addEventListener("pointerleave", gone);

    const read = () => { rect = el.getBoundingClientRect(); idle = rect.bottom < -60 || rect.top > innerHeight + 60; if (!idle) room = desk.getBoundingClientRect(); };
    const step = ({ delta, timestamp }: { delta: number; timestamp: number }) => {
      if (idle || !rest.length) return;
      const dt = Math.min(.04, delta / 1000), W = rect.width, w = rest[0].w, reach = w * REACH, px = pointer.x - rect.left, extra = still ? 0 : (PEAK - 1) * grow;
      const lift = w * extra;
      inside = pointer.on && px > swell(0, at, extra, reach) - 1 && px < swell(W, at, extra, reach) + 1 && pointer.y > rect.top - lift && pointer.y < rect.bottom + 12;
      const aim = Math.max(0, Math.min(W, px));
      if (inside) at = grow < .03 ? aim : at + (aim - at) * (1 - Math.exp(-dt * 38));
      // A critically damped spring, so it swells and settles without a jump or a wobble.
      const k = inside ? 20 : 15; speed += ((inside ? 1 : 0) - grow) * k * k * dt - 2 * k * speed * dt; grow = Math.max(0, Math.min(1, grow + speed * dt));
      if (!inside && grow < .001) { grow = 0; speed = 0; }

      const now = performance.now(), e = still ? 0 : (PEAK - 1) * grow, to = (x: number) => swell(x, at, e, reach);
      let hover = -1; if (inside) { let best = 1e9; rest.forEach((r, i) => { const d = Math.abs(at - r.x - r.w / 2); if (d < best) { best = d; hover = i; } }); }
      if (hover < 0 && tapped.current.until > now) hover = tapped.current.i;
      if (hover < 0) hover = focused.current;
      const hops = launched.current.map((t, i) => {
        if (!t) return 0;
        const s = (timestamp - t) / 1000 / HOP;
        if (s >= HOPS) { launched.current[i] = 0; run(APPS[i]); return 0; }
        const u = Math.max(0, s % 1); return s < 0 ? 0 : 4 * u * (1 - u);
      });
      const key = `${at.toFixed(2)} ${grow.toFixed(4)} ${hover} ${hops.join()} ${room.left - rect.left}`;
      if (key === last) return; last = key;

      bar.style.left = `${to(0)}px`; bar.style.right = `${W - to(W)}px`;
      rest.forEach((r, i) => {
        const x = to(r.x), size = to(r.x + r.w) - x, up = hops[i] * size * .5;
        icons.current[i]!.style.transform = `translate(${x - r.x}px, ${-up}px) scale(${size / r.w})`;
        dots.current[i]!.style.transform = `translateX(${x + size / 2}px)`;
      });
      if (hover !== named) { named = hover; label.dataset.on = String(hover >= 0); if (hover >= 0) { label.textContent = APPS[hover]; tagW = label.offsetWidth; } }
      if (hover >= 0) {
        const r = rest[hover], x = to(r.x), size = to(r.x + r.w) - x, edge = 10 + tagW / 2;
        const cx = Math.max(room.left - rect.left + edge, Math.min(room.right - rect.left - edge, x + size / 2));
        label.style.transform = `translate(${cx - tagW / 2}px, ${-(size - r.w) - hops[hover] * size * .5}px)`;
      }
    };
    frame.read(read, true); frame.update(step, true);
    return () => { cancelFrame(read); cancelFrame(step); look.disconnect(); removeEventListener("pointermove", move); removeEventListener("blur", gone); document.documentElement.removeEventListener("pointerleave", gone); };
  }, [still, run]);

  const open = (name: string, i: number, touch: boolean) => {
    if (touch) tapped.current = { i, until: performance.now() + 1900 };
    if (name === "Tumblesky") { const r = icons.current[i]!.getBoundingClientRect(); gust(r.left + r.width / 2, r.top, 22); return; }
    if (running.includes(name) || launched.current[i]) return;
    if (still) run(name); else launched.current[i] = performance.now();
  };
  const kind = useRef("");
  return (
    <div className="dock" ref={box} role="group" aria-label="Dock">
      <div className="shelf" ref={shelf} data-ledge="12" data-r="22" data-z="5" data-steady="" />
      {APPS.map((n, i) => (
        <button key={n} type="button" data-name={n} data-over="5" ref={e => { icons.current[i] = e; }} aria-label={n === "Tumblesky" ? "Tumblesky: throw some weather" : `${n}${running.includes(n) ? ", running" : ""}`}
          onPointerDown={e => { kind.current = e.pointerType; }} onClick={e => open(n, i, kind.current === "touch" && e.detail > 0)}
          onFocus={e => { focused.current = e.currentTarget.matches(":focus-visible") ? i : -1; }} onBlur={() => { focused.current = -1; }}>
          <img src={n === "Tumblesky" ? "/brand/icon.svg" : `/brand/dock/${n.toLowerCase()}.webp`} alt="" width={52} height={52} draggable={false} />
        </button>))}
      {APPS.map((n, i) => <i key={n} ref={e => { dots.current[i] = e; }} data-on={running.includes(n)} aria-hidden />)}
      <span className="tag" ref={tag} data-over="5" data-on="false" aria-hidden />
    </div>
  );
}

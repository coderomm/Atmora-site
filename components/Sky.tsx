"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { cancelFrame, frame } from "motion/react";
import { landing, spot } from "@/lib/land";
import { NIGHTS, Weather, type Season } from "@/lib/weather";

const Ctx = createContext<{ season: Season; pick: (s: Season) => void; gust: (x: number, y: number, n?: number) => void; glide: (y: number) => void }>({ season: "winter", pick: () => {}, gust: () => {}, glide: () => {} });
export const useSky = () => useContext(Ctx);
export const SEASON_NAMES: Record<Season, string> = {
  winter: "Snow", blizzard: "Blizzard", spring: "Blossom", rain: "Rain", fireflies: "Fireflies", autumn: "Leaves", starfall: "Starfall", aurora: "Aurora", fireworks: "Fireworks",
};

/** Holds the season, runs the weather over the page, and smooths scrolling. */
export function Sky({ children }: { children: React.ReactNode }) {
  const [season, setSeason] = useState<Season>("winter");
  const canvas = useRef<HTMLCanvasElement>(null), weather = useRef<Weather | null>(null), smooth = useRef<Lenis | null>(null), wanted = useRef<Season>("winter"), loaded = useRef(false);

  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const w = weather.current = new Weather(canvas.current!, still);
    // A page may have picked its weather before the sky was ready.
    w.setSeason(wanted.current);
    if (still) return () => w.destroy();
    gsap.registerPlugin(ScrollTrigger);
    const lenis = smooth.current = new Lenis({ lerp: .12 });
    lenis.on("scroll", ScrollTrigger.update);
    // Scroll first, then the page moves, then the weather is drawn: all in one frame.
    const raf = ({ timestamp }: { timestamp: number }) => lenis.raf(timestamp);
    frame.read(raf, true); gsap.ticker.lagSmoothing(0);
    return () => { w.destroy(); cancelFrame(raf); lenis.destroy(); smooth.current = null; };
  }, []);

  const pick = useCallback((s: Season) => { wanted.current = s; setSeason(s); weather.current?.setSeason(s); }, []);
  const gust = useCallback((x: number, y: number, n = 26) => weather.current?.burst(x, y, n), []);
  const glide = useCallback((y: number) => { if (smooth.current) smooth.current.scrollTo(y, { duration: 1.3 }); else scrollTo(0, y); }, []);

  // Links within the page: one glide, to where the whole thing can be seen. Taken before the
  // router sees the click, which would jump there at the same time.
  useEffect(() => {
    const click = (e: MouseEvent) => {
      if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.defaultPrevented) return;
      const a = (e.target as Element).closest?.<HTMLAnchorElement>("a[href*='#']");
      if (!a || a.target || a.origin !== location.origin || a.pathname !== location.pathname || a.search !== location.search) return;
      const el = spot(a.hash); if (!el) return;
      e.preventDefault();
      if (location.hash !== a.hash) { history.pushState(null, "", a.hash); dispatchEvent(new HashChangeEvent("hashchange")); }
      // Reading and tabbing carry on from there, as with an ordinary link.
      if (!el.hasAttribute("tabindex")) el.tabIndex = -1;
      el.focus({ preventScroll: true });
      const lenis = smooth.current, y = landing(el);
      if (!lenis) { scrollTo({ top: y, behavior: "instant" }); return; }
      const far = Math.abs(y - scrollY) / innerHeight;
      lenis.scrollTo(y, {
        duration: Math.min(1.9, .8 + far * .09), easing: t => t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2,
        // If something above changed height on the way, settle in the right place.
        onComplete: () => { const now = landing(el); if (Math.abs(now - scrollY) > 4 && Math.abs(now - y) > 4) lenis.scrollTo(now, { duration: .4 }); },
      });
    };
    document.addEventListener("click", click, true);
    return () => document.removeEventListener("click", click, true);
  }, []);

  // Arriving from another page (or a shared link): stop in the same place. Going back keeps the browser's own place.
  const path = usePathname(), back = useRef(false);
  useEffect(() => { const pop = () => { back.current = true; }; addEventListener("popstate", pop); return () => removeEventListener("popstate", pop); }, []);
  useEffect(() => {
    const entry = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    const returning = back.current || (!loaded.current && entry?.type !== "navigate");
    back.current = false; loaded.current = true;
    const el = spot(location.hash); if (!el || returning) return;
    let live = true;
    const stop = () => { live = false; }, go = () => { if (!live) return; const y = landing(el); if (smooth.current) smooth.current.scrollTo(y, { immediate: true, force: true }); else scrollTo({ top: y, behavior: "instant" }); };
    const f = requestAnimationFrame(() => requestAnimationFrame(go)), t = setTimeout(() => { go(); stop(); }, 700);
    document.fonts.ready.then(go);
    addEventListener("wheel", stop, { passive: true }); addEventListener("touchstart", stop, { passive: true }); addEventListener("keydown", stop); addEventListener("pointerdown", stop);
    return () => { stop(); cancelAnimationFrame(f); clearTimeout(t); removeEventListener("wheel", stop); removeEventListener("touchstart", stop); removeEventListener("keydown", stop); removeEventListener("pointerdown", stop); };
  }, [path]);

  useEffect(() => { const d = document.documentElement.dataset; d.season = season; if (NIGHTS.includes(season)) d.night = ""; else delete d.night; }, [season]);

  return <Ctx value={{ season, pick, gust, glide }}>{children}<canvas ref={canvas} className="sky" aria-hidden /></Ctx>;
}

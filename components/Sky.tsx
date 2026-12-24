"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { Weather, type Season } from "@/lib/weather";

const Ctx = createContext<{ season: Season; pick: (s: Season) => void; gust: (x: number, y: number, n?: number) => void }>({ season: "winter", pick: () => {}, gust: () => {} });
export const useSky = () => useContext(Ctx);
export const SEASON_NAMES: Record<Season, string> = { winter: "Snow", spring: "Petals", rain: "Rain", autumn: "Leaves" };

/** Holds the season, runs the weather over the page, and smooths scrolling. */
export function Sky({ children }: { children: React.ReactNode }) {
  const [season, setSeason] = useState<Season>("winter");
  const canvas = useRef<HTMLCanvasElement>(null), weather = useRef<Weather | null>(null);

  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const w = weather.current = new Weather(canvas.current!, still);
    if (still) return () => w.destroy();
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ anchors: { offset: -70 }, lerp: .12 });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(raf); gsap.ticker.lagSmoothing(0);
    return () => { w.destroy(); gsap.ticker.remove(raf); lenis.destroy(); };
  }, []);

  const pick = useCallback((s: Season) => { setSeason(s); weather.current?.setSeason(s); }, []);
  const gust = useCallback((x: number, y: number, n = 26) => weather.current?.burst(x, y, n), []);
  useEffect(() => { document.documentElement.dataset.season = season; }, [season]);

  return <Ctx value={{ season, pick, gust }}>{children}<canvas ref={canvas} className="sky" aria-hidden /></Ctx>;
}

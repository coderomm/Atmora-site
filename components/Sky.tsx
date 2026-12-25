"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { cancelFrame, frame } from "motion/react";
import { NIGHTS, Weather, type Season } from "@/lib/weather";

const Ctx = createContext<{ season: Season; pick: (s: Season) => void; gust: (x: number, y: number, n?: number) => void; glide: (y: number) => void }>({ season: "winter", pick: () => {}, gust: () => {}, glide: () => {} });
export const useSky = () => useContext(Ctx);
export const SEASON_NAMES: Record<Season, string> = {
  winter: "Snow", blizzard: "Blizzard", spring: "Blossom", rain: "Rain", fireflies: "Fireflies", autumn: "Leaves", starfall: "Starfall", aurora: "Aurora", fireworks: "Fireworks",
};

/** Holds the season, runs the weather over the page, and smooths scrolling. */
export function Sky({ children }: { children: React.ReactNode }) {
  const [season, setSeason] = useState<Season>("winter");
  const canvas = useRef<HTMLCanvasElement>(null), weather = useRef<Weather | null>(null), smooth = useRef<Lenis | null>(null), wanted = useRef<Season>("winter");

  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const w = weather.current = new Weather(canvas.current!, still);
    // A page may have picked its weather before the sky was ready.
    w.setSeason(wanted.current);
    if (still) return () => w.destroy();
    gsap.registerPlugin(ScrollTrigger);
    const lenis = smooth.current = new Lenis({ anchors: { offset: -70 }, lerp: .12 });
    lenis.on("scroll", ScrollTrigger.update);
    // Scroll first, then the page moves, then the weather is drawn: all in one frame.
    const raf = ({ timestamp }: { timestamp: number }) => lenis.raf(timestamp);
    frame.read(raf, true); gsap.ticker.lagSmoothing(0);
    return () => { w.destroy(); cancelFrame(raf); lenis.destroy(); smooth.current = null; };
  }, []);

  const pick = useCallback((s: Season) => { wanted.current = s; setSeason(s); weather.current?.setSeason(s); }, []);
  const gust = useCallback((x: number, y: number, n = 26) => weather.current?.burst(x, y, n), []);
  const glide = useCallback((y: number) => { if (smooth.current) smooth.current.scrollTo(y, { duration: 1.3 }); else scrollTo(0, y); }, []);
  useEffect(() => { const d = document.documentElement.dataset; d.season = season; if (NIGHTS.includes(season)) d.night = ""; else delete d.night; }, [season]);

  return <Ctx value={{ season, pick, gust, glide }}>{children}<canvas ref={canvas} className="sky" aria-hidden /></Ctx>;
}

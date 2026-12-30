"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Season } from "@/lib/weather";
import { slugOf } from "@/lib/weathers";
import { SeasonIcon } from "./Icons";
import { SEASON_NAMES, useSky } from "./Sky";

/** Every weather in the app, in the order a year brings them. `at` is where each picture opens from. */
const YEAR: { id: Season; name: string; line: string; at: string }[] = [
  { id: "winter", name: "Winter", line: "Snow falls, and piles up on your windows.", at: "50% 0%" },
  { id: "blizzard", name: "Snowstorm", line: "Thick snow, strong gusts, and fog behind your windows.", at: "100% 20%" },
  { id: "spring", name: "Spring", line: "Cherry blossom drifts in and rests where it lands.", at: "18% 0%" },
  { id: "rain", name: "Rainy days", line: "Rain splashes on window tops, with distant lightning now and then.", at: "50% 0%" },
  { id: "fireflies", name: "Summer nights", line: "Fireflies glow on and off. Hold your pointer still and they gather round it.", at: "50% 100%" },
  { id: "autumn", name: "Autumn", line: "Leaves twirl down. Sweep them away with your pointer.", at: "10% 10%" },
  { id: "starfall", name: "Clear skies", line: "Click the desktop, and a shooting star flies past.", at: "80% 0%" },
  { id: "aurora", name: "Northern lights", line: "They ripple behind your windows, not over your work.", at: "50% 20%" },
  { id: "fireworks", name: "New Year", line: "A one-minute show at midnight, or a firework wherever you click the desktop.", at: "38% 30%" },
];
const LAST = YEAR.length - 1, OPENS = .6, TAKES = .5;

function Scene({ id, near, on }: { id: Season; near: boolean; on: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => { const v = ref.current; if (!v) return; if (on) v.play().catch(() => {}); else v.pause(); }, [on, near]);
  return near ? <video ref={ref} src={`/media/year-${id}.mp4`} muted loop playsInline preload="auto" aria-hidden tabIndex={-1} /> : null;
}

/** Scroll, and a year goes by. The clips are the app itself. */
export function Year() {
  const root = useRef<HTMLElement>(null), length = useRef(1), [now, setNow] = useState(0), [here, setHere] = useState(false);
  const still = useReducedMotion(), { glide } = useSky();
  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const el = root.current!, frames = gsap.utils.toArray<HTMLElement>(el.querySelectorAll(".frame figure"));
      // Each picture opens over the one before, then holds.
      const tl = gsap.timeline({ paused: true, defaults: { ease: "none" } });
      frames.slice(1).forEach((f, i) => {
        tl.fromTo(f, { clipPath: `circle(0% at ${YEAR[i + 1].at})` }, { clipPath: `circle(150% at ${YEAR[i + 1].at})`, duration: TAKES }, i + OPENS);
        tl.fromTo(f.firstElementChild, { scale: 1.15 }, { scale: 1, duration: TAKES + .15, ease: "power1.out" }, i + OPENS);
      });
      tl.to({}, { duration: .45 });
      length.current = tl.duration();
      // Measured live, so the year always ends with the section, whatever the window does.
      const run = gsap.quickTo(tl, "progress", { duration: .4, ease: "power2.out" });
      const follow = () => {
        const r = el.getBoundingClientRect(), p = gsap.utils.clamp(0, 1, -r.top / Math.max(1, r.height - innerHeight));
        run(p); setNow(gsap.utils.clamp(0, LAST, Math.floor(p * tl.duration() + 1 - OPENS - TAKES * .4)));
      };
      follow(); addEventListener("scroll", follow, { passive: true }); addEventListener("resize", follow);
      gsap.from(el.querySelector(".frame"), { scale: .8, y: 80, ease: "none", scrollTrigger: { trigger: el, start: "top 85%", end: "top top", scrub: true } });
      return () => { removeEventListener("scroll", follow); removeEventListener("resize", follow); };
    });
    return () => mm.revert();
  }, { scope: root });
  useEffect(() => { const io = new IntersectionObserver(([e]) => setHere(e.isIntersecting), { rootMargin: "40% 0px" }); io.observe(root.current!); return () => io.disconnect(); }, []);

  const go = (i: number) => {
    const el = root.current!, r = el.getBoundingClientRect();
    glide(scrollY + r.top + (i ? (i + .33) / length.current : 0) * (r.height - innerHeight) + 1);
  };
  const y = YEAR[now];
  return (
    <section className="year" id="year" data-land="top" ref={root} data-weather="0" data-now={y.id}>
      <div className="pin">
        <div className="words" aria-live="off">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div key={y.id} initial={{ y: 46, opacity: 0, rotate: 2 }} animate={{ y: 0, opacity: 1, rotate: 0 }} exit={{ y: -46, opacity: 0, rotate: -2 }} transition={{ type: "spring", stiffness: 260, damping: 24 }}>
              <h2>{y.name}</h2><p>{y.line} <Link href={`/weather/${slugOf(y.id)}`}>See {SEASON_NAMES[y.id].toLowerCase()} up close</Link></p>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="frame">
          {YEAR.map((s, i) => (
            <figure key={s.id} style={{ zIndex: i }}>
              <div className="scene"><img src={`/media/year-${s.id}.webp`} srcSet={`/media/year-${s.id}-800.webp 800w, /media/year-${s.id}.webp 1440w`} sizes="(max-width: 700px) 100vw, 1000px" alt={`${SEASON_NAMES[s.id]} on a Mac desktop. ${s.line}`} width={1440} height={786} loading="lazy" />
                {!still && <Scene id={s.id} near={here && Math.abs(i - now) <= 1} on={here && (i === now || i === now + 1)} />}</div>
              <figcaption><b>{s.name}</b> {s.line}</figcaption>
            </figure>))}
        </div>
        <ol className="steps">{YEAR.map((s, i) => <li key={s.id}><button type="button" aria-current={i === now ? "step" : undefined} data-past={i < now || undefined} onClick={() => go(i)}><SeasonIcon season={s.id} /><span>{SEASON_NAMES[s.id]}</span></button></li>)}</ol>
      </div>
    </section>
  );
}

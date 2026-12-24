"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "motion/react";

const YEAR = [
  { id: "winter", name: "Winter", line: "Snow falls, and piles up on your windows.", at: "50% 0%" },
  { id: "spring", name: "Spring", line: "Petals drift in and rest where they land.", at: "18% 0%" },
  { id: "rain", name: "Rain", line: "It splashes on window tops, with distant lightning now and then.", at: "50% 0%" },
  { id: "autumn", name: "Autumn", line: "Leaves flutter down. Sweep them with your pointer.", at: "10% 10%" },
  { id: "nights", name: "And the nights", line: "Fireworks, fireflies, shooting stars and northern lights.", at: "38% 30%" },
];

/** Scroll, and a year goes by. The pictures are the app itself. */
export function Year() {
  const root = useRef<HTMLElement>(null), [now, setNow] = useState(0);
  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const frames = gsap.utils.toArray<HTMLElement>(".year .frame figure");
      const tl = gsap.timeline({ paused: true, defaults: { ease: "none" } });
      frames.slice(1).forEach((f, i) => {
        tl.fromTo(f, { clipPath: `circle(0% at ${YEAR[i + 1].at})` }, { clipPath: `circle(150% at ${YEAR[i + 1].at})`, duration: 1 }, i + .55);
        tl.fromTo(f.querySelector("img"), { scale: 1.18 }, { scale: 1, duration: 1.2 }, i + .55);
      });
      tl.to({}, { duration: .6 });
      // Measured live, so the year always ends with the section, whatever the window does.
      const el = root.current!, glide = gsap.quickTo(tl, "progress", { duration: .4, ease: "power2.out" });
      const follow = () => {
        const r = el.getBoundingClientRect(), p = gsap.utils.clamp(0, 1, -r.top / Math.max(1, r.height - innerHeight));
        glide(p); setNow(gsap.utils.clamp(0, YEAR.length - 1, Math.floor(p * tl.duration() - .05)));
      };
      follow(); addEventListener("scroll", follow, { passive: true }); addEventListener("resize", follow);
      gsap.from(".year .frame", { scale: .8, y: 80, ease: "none", scrollTrigger: { trigger: root.current, start: "top 85%", end: "top top", scrub: true } });
      return () => { removeEventListener("scroll", follow); removeEventListener("resize", follow); };
    });
    return () => mm.revert();
  }, { scope: root });
  const y = YEAR[now];
  return (
    <section className="year" id="year" ref={root} data-weather="0" data-now={y.id}>
      <div className="pin">
        <div className="words" aria-live="off">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div key={y.id} initial={{ y: 46, opacity: 0, rotate: 2 }} animate={{ y: 0, opacity: 1, rotate: 0 }} exit={{ y: -46, opacity: 0, rotate: -2 }} transition={{ type: "spring", stiffness: 260, damping: 24 }}>
              <h2>{y.name}</h2><p>{y.line}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="frame">
          {YEAR.map((s, i) => <figure key={s.id} style={{ zIndex: i }}><Image src={`/media/year-${s.id}.webp`} alt={`${s.name} on a Mac desktop: ${s.line}`} width={2560} height={1395} sizes="(max-width: 700px) 100vw, 1200px" /><figcaption><b>{s.name}</b> {s.line}</figcaption></figure>)}
        </div>
        <ol className="steps" aria-hidden>{YEAR.map((s, i) => <li key={s.id} data-on={i <= now} />)}</ol>
      </div>
    </section>
  );
}

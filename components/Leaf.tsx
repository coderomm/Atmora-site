"use client";
import { useEffect, useRef } from "react";
import { motion, useAnimate } from "motion/react";
import { LEAF } from "@/lib/leaf";
import { useSky } from "./Sky";

/** The mascot: watches the pointer, and jumps when you poke it. */
export function Leaf({ className = "" }: { className?: string }) {
  const [ref, animate] = useAnimate<HTMLButtonElement>(), eyes = useRef<HTMLSpanElement>(null), { gust } = useSky();
  useEffect(() => {
    const look = (e: PointerEvent) => {
      const el = eyes.current; if (!el) return;
      const r = el.getBoundingClientRect(), dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height * .55, d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 260);
      el.style.setProperty("--lx", `${(dx / d) * 11 * k}px`); el.style.setProperty("--ly", `${(dy / d) * 14 * k + 3}px`);
    };
    addEventListener("pointermove", look, { passive: true }); return () => removeEventListener("pointermove", look);
  }, []);
  const poke = () => {
    const r = ref.current.getBoundingClientRect(); gust(r.left + r.width / 2, r.top + r.height / 2);
    animate(ref.current, { y: [0, 10, -86, 0, -20, 0], rotate: [0, 0, 200, 360, 366, 360], scaleY: [1, .84, 1.06, .9, 1.02, 1] }, { duration: 1.1, times: [0, .12, .45, .75, .87, 1], ease: "easeInOut" });
  };
  return (
    <motion.button ref={ref} type="button" className={`leaf ${className}`} onClick={poke} aria-label="Say hello to the Tumblesky leaf">
      <span ref={eyes} dangerouslySetInnerHTML={{ __html: LEAF }} />
    </motion.button>
  );
}

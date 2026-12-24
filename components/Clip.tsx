"use client";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
/** A short, silent, looping clip that only plays while it's on screen. */
export function Clip({ src, poster, label }: { src: string; poster?: string; label?: string }) {
  const ref = useRef<HTMLVideoElement>(null), still = useReducedMotion();
  useEffect(() => {
    const v = ref.current!; if (still) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: .4 });
    io.observe(v); return () => io.disconnect();
  }, [still]);
  return <video ref={ref} src={src} poster={poster} muted loop playsInline preload="none" aria-label={label} aria-hidden={label ? undefined : true} tabIndex={-1} />;
}

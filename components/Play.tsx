"use client";
import { useEffect, useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "motion/react";

const TILES = [
  { id: "shake", title: "Shake it off", text: "Snow piles up on your windows. Give one a shake and it tumbles off.", c: "a" },
  { id: "snowman", title: "Build a snowman", text: "Roll a few, dress them up, and watch a fox wander over.", c: "b" },
  { id: "santa", title: "Ring for Santa", text: "Pull the bells and he flies by with a gift.", c: "c" },
  { id: "aurora", title: "Northern lights", text: "They glow behind your windows, not over your work.", c: "d" },
  { id: "slingshot", title: "Snowball slingshot", text: "Stretch, aim, let go.", c: "e" },
  { id: "fireflies", title: "Fireflies", text: "For slow summer evenings.", c: "f" },
  { id: "fireworks", title: "Fireworks", text: "For the big nights.", c: "f" },
];

function Clip({ id }: { id: string }) {
  const ref = useRef<HTMLVideoElement>(null), still = useReducedMotion();
  useEffect(() => {
    const v = ref.current!; if (still) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: .4 });
    io.observe(v); return () => io.disconnect();
  }, [still]);
  return <video ref={ref} src={`/media/${id}.mp4`} poster={`/media/${id}.webp`} muted loop playsInline preload="none" aria-hidden tabIndex={-1} />;
}

function Tile({ t, i }: { t: (typeof TILES)[number]; i: number }) {
  const mx = useMotionValue(50), my = useMotionValue(50), still = useReducedMotion();
  const rx = useSpring(0, { stiffness: 180, damping: 18 }), ry = useSpring(0, { stiffness: 180, damping: 18 });
  const glow = useMotionTemplate`radial-gradient(420px circle at ${mx}% ${my}%, rgba(255,255,255,.12), transparent 70%)`;
  return (
    <motion.article className={`tile ${t.c}`} style={{ rotateX: rx, rotateY: ry, transformPerspective: 1100 }}
      initial={{ opacity: 0, y: 70, rotate: i % 2 ? 2.5 : -2.5 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }} viewport={{ once: true, margin: "-8% 0px" }} transition={{ type: "spring", stiffness: 120, damping: 17, delay: (i % 2) * .08 }}
      onPointerMove={e => { if (still || e.pointerType !== "mouse") return; const r = e.currentTarget.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; mx.set(x * 100); my.set(y * 100); ry.set((x - .5) * 5); rx.set((.5 - y) * 5); }}
      onPointerLeave={() => { rx.set(0); ry.set(0); }}>
      <Clip id={t.id} /><motion.i className="glow" style={{ background: glow }} />
      <div><h3>{t.title}</h3><p>{t.text}</p></div>
    </motion.article>
  );
}

export function Play() {
  return (
    <section className="play" id="play" data-weather=".22">
      <h2>Little things to play with</h2>
      <p className="lead">Every clip is drawn by the app itself.</p>
      <div className="bento">{TILES.map((t, i) => <Tile key={t.id} t={t} i={i} />)}</div>
    </section>
  );
}

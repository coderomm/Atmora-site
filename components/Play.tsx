"use client";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { Clip } from "./Clip";

const TILES = [
  { id: "shake", title: "Shake it off", text: "Snow piles up on your windows. Give one a shake and it tumbles off.", c: "a" },
  { id: "snowman", title: "Build a snowman", text: "Pile three snowballs and it wakes up. Watch out for the fox.", c: "b" },
  { id: "santa", title: "Ring for Santa", text: "Pull the bells and he flies by with a gift.", c: "c" },
  { id: "trees", title: "Trees and a snowplough", text: "Decorate your own trees, then send the plough to clear the snow.", c: "d" },
  { id: "slingshot", title: "Snowball slingshot", text: "Stretch, aim, let go.", c: "e" },
  { id: "snowball", title: "Roll a snowball", text: "Hold on the snow and roll. It grows.", c: "f" },
  { id: "lights", title: "Fairy lights", text: "Strung along the tops of your windows.", c: "f" },
];
const MORE = ["A fox that wanders and naps on your screen", "One gift a day from Santa", "Wallpapers included", "Weather on every screen", "Matching settings for every weather", "A shortcut to switch it on or off"];

function Tile({ t, i }: { t: (typeof TILES)[number]; i: number }) {
  const mx = useMotionValue(50), my = useMotionValue(50), still = useReducedMotion();
  const rx = useSpring(0, { stiffness: 180, damping: 18 }), ry = useSpring(0, { stiffness: 180, damping: 18 });
  const glow = useMotionTemplate`radial-gradient(420px circle at ${mx}% ${my}%, rgba(255,255,255,.12), transparent 70%)`;
  return (
    <motion.article className={`tile ${t.c}`} style={{ rotateX: rx, rotateY: ry, transformPerspective: 1100 }}
      initial={{ opacity: 0, y: 70, rotate: i % 2 ? 2.5 : -2.5 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }} viewport={{ once: true, margin: "-8% 0px" }} transition={{ type: "spring", stiffness: 120, damping: 17, delay: (i % 2) * .08 }}
      onPointerMove={e => { if (still || e.pointerType !== "mouse") return; const r = e.currentTarget.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; mx.set(x * 100); my.set(y * 100); ry.set((x - .5) * 5); rx.set((.5 - y) * 5); }}
      onPointerLeave={() => { rx.set(0); ry.set(0); }}>
      <Clip src={`/media/${t.id}.mp4`} poster={`/media/${t.id}.webp`} /><motion.i className="glow" style={{ background: glow }} />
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
      <ul className="more" aria-label="Also in the app">{MORE.map(m => <li key={m}>{m}</li>)}</ul>
    </section>
  );
}

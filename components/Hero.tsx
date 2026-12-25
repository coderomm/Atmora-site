"use client";
import { ON_SALE } from "@/lib/plans";
import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion, type MotionValue } from "motion/react";
import { SEASONS } from "@/lib/weather";
import { useSky } from "./Sky";
import { Behind } from "./Behind";
import { Picker } from "./Picker";
import { Apple, SeasonIcon } from "./Icons";
import { Leaf } from "./Leaf";

const TITLE = ["Weather", "you can", "play with."];
const DOCK = ["SuperGitSight", "MilestoneClip", "CodeClip", "Tumblesky", "Collabydraw", "Shopify"];

function Tumble() {
  let n = 0;
  return (
    <h1>
      <span className="sr">Weather you can play with.</span>
      {TITLE.map(line => (
        <span className="line" key={line} aria-hidden>
          {[...line].map((ch, i) => {
            const k = n++;
            return <motion.span key={i} initial={{ y: -150, rotate: ((k * 47) % 90) - 45, opacity: 0 }} animate={{ y: 0, rotate: 0, opacity: 1 }}
              transition={{ type: "spring", stiffness: 210, damping: 13, delay: .1 + k * .028 }}>{ch === " " ? "\u00a0" : ch}</motion.span>;
          })}
        </span>
      ))}
    </h1>
  );
}

function shake(x: MotionValue<number>) {
  const a = x.get();
  animate(x, [a, a - 46, a + 44, a - 38, a + 30, a - 16, a], { duration: .62, ease: "easeInOut" });
}

function Clock() {
  const [now, set] = useState("");
  useEffect(() => { const f = () => set(new Date().toLocaleString("en-US", { weekday: "short", hour: "numeric", minute: "2-digit" }).replace(",", "")); f(); const t = setInterval(f, 10000); return () => clearInterval(t); }, []);
  return <span>{now}</span>;
}

function Desk() {
  const { season } = useSky(), still = useReducedMotion();
  const area = useRef<HTMLDivElement>(null), [front, setFront] = useState("note"), [played, setPlayed] = useState(false);
  const nx = useMotionValue(0), px = useMotionValue(0);
  // The other wallpapers load once the page is up.
  const [all, setAll] = useState(false);
  useEffect(() => { const t = setTimeout(() => setAll(true), 1500); return () => clearTimeout(t); }, []);
  // One small wiggle once the snow has settled, so it's plain the windows can be moved.
  useEffect(() => { if (still) return; const t = setTimeout(() => { if (nx.get() === 0) shake(nx); }, 3900); return () => clearTimeout(t); }, [nx, still]);
  const win = (id: string) => ({
    drag: true as const, dragConstraints: area, dragElastic: .1, dragMomentum: false, onPointerDown: () => setFront(id), onDragStart: () => setPlayed(true),
    whileDrag: { cursor: "grabbing" }, "data-ledge": "26", "data-loose": "", "data-r": "16", "data-z": front === id ? "3" : "2", style: { zIndex: front === id ? 3 : 2 },
  });
  return (
    <div className="desk-wrap">
      <Leaf className="on-desk" />
      <div className="desk" data-ledge="26" data-r="38" data-catch=".22">
        {SEASONS.map(s => (all || s === season || s === "winter") && <img key={s} className="wall" data-on={s === season} src={`/wallpapers/${s}.webp`} srcSet={`/wallpapers/${s}-800.webp 800w, /wallpapers/${s}.webp 2000w`} sizes="(max-width: 700px) 100vw, 1180px" alt="" />)}
        <Behind />
        <div className="menubar" aria-hidden><Apple /><b>Tumblesky</b><span className="m">File</span><span className="m">Edit</span><span className="m">View</span><i /><SeasonIcon season={season} /><Clock /></div>
        <div className="area" ref={area}>
          <motion.div className="win picker" {...win("pick")} style={{ ...win("pick").style, x: px }}>
            <div className="bar"><u /><u /><u /><b>Choose the weather</b></div>
            <Picker id="tile" />
          </motion.div>
          <motion.div className="win note" {...win("note")} style={{ ...win("note").style, x: nx }}>
            <div className="bar"><u /><u /><u /><b>Today</b></div>
            <ul><li className="done">Answer emails</li><li className="done">Look very busy</li><li data-done={played}>Shake this window</li></ul>
            <button type="button" className="btn small" onClick={() => { shake(nx); setPlayed(true); }}>Go on, shake it</button>
          </motion.div>
        </div>
        <div className="dock" data-ledge="12" data-r="22" data-z="1" aria-hidden>
          {DOCK.map(n => <span key={n} data-name={n}><img src={n === "Tumblesky" ? "/brand/icon.svg" : `/brand/dock/${n.toLowerCase()}.webp`} alt="" width={52} height={52} /></span>)}
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  const rise = (delay: number) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: .7, ease: [.2, .8, .2, 1] as const } });
  return (
    <section className="hero" data-weather="1">
      <div className="skies" aria-hidden>{SEASONS.map(s => <i key={s} className={`sky-${s}`} />)}<Behind page /></div>
      <Tumble />
      <motion.p {...rise(.75)}>Tumblesky brings nine kinds of weather to your Mac desktop. Snow piles up on your windows, leaves wait to be swept, and fireworks open where you click.</motion.p>
      <motion.div className="cta" {...rise(.9)}><a className="btn light" href="#pricing"><Apple />{ON_SALE ? "Get Tumblesky" : "Coming soon for Mac"}</a><a className="btn ghost" href="#play">See what it does</a></motion.div>
      <motion.div {...rise(1.05)} className="stage"><Desk /></motion.div>
      <motion.p className="hint" {...rise(1.5)}>Go on, play. Try all nine, drag a window, poke the leaf.</motion.p>
    </section>
  );
}

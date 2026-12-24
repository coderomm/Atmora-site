"use client";
import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion, type MotionValue } from "motion/react";
import { SEASONS } from "@/lib/weather";
import { SEASON_NAMES, useSky } from "./Sky";
import { Apple, SeasonIcon } from "./Icons";
import { Leaf } from "./Leaf";

const TITLE = ["Weather", "you can", "play with."];
const DOCK = ["#5AA2FF", "#FFA94D", "#5CD494", "#FF6FA0", "tumblesky", "#9A86FF", "#45CFE0", "#FFD65A", "#A8AFBD"];

function Tumble() {
  let n = 0;
  return (
    <h1 aria-label="Weather you can play with.">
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
  const { season, pick, gust } = useSky(), still = useReducedMotion();
  const area = useRef<HTMLDivElement>(null), [front, setFront] = useState("note"), [played, setPlayed] = useState(false);
  const nx = useMotionValue(0), px = useMotionValue(0);
  // One small wiggle, so it's plain the windows can be moved.
  useEffect(() => { if (still) return; const t = setTimeout(() => { if (nx.get() === 0) shake(nx); }, 2600); return () => clearTimeout(t); }, [nx, still]);
  const win = (id: string) => ({
    drag: true as const, dragConstraints: area, dragElastic: .1, dragMomentum: false, onPointerDown: () => setFront(id), onDragStart: () => setPlayed(true),
    whileDrag: { cursor: "grabbing" }, "data-ledge": "26", "data-loose": "", "data-r": "16", "data-z": front === id ? "3" : "2", style: { zIndex: front === id ? 3 : 2 },
  });
  return (
    <div className="desk-wrap">
      <Leaf className="on-desk" />
      <div className="desk" data-ledge="26" data-r="38" data-catch=".22">
        {SEASONS.map(s => <img key={s} className="wall" data-on={s === season} src={`/wallpapers/${s}.webp`} alt="" loading={s === "winter" ? "eager" : "lazy"} />)}
        <div className="menubar" aria-hidden><Apple /><b>Tumblesky</b><span className="m">File</span><span className="m">Edit</span><span className="m">View</span><i /><SeasonIcon season={season} /><Clock /></div>
        <div className="area" ref={area}>
          <motion.div className="win picker" {...win("pick")} style={{ ...win("pick").style, x: px }}>
            <div className="bar"><u /><u /><u /><b>Choose the weather</b></div>
            <div className="tiles">
              {SEASONS.map(s => (
                <button key={s} type="button" aria-pressed={season === s} onClick={e => { pick(s); const r = e.currentTarget.getBoundingClientRect(); setTimeout(() => gust(r.left + r.width / 2, r.top, 18), 60); }}>
                  {season === s && <motion.i layoutId="tile" transition={{ type: "spring", stiffness: 380, damping: 28 }} />}
                  <span><SeasonIcon season={s} /></span><em>{SEASON_NAMES[s]}</em>
                </button>
              ))}
            </div>
          </motion.div>
          <motion.div className="win note" {...win("note")} style={{ ...win("note").style, x: nx }}>
            <div className="bar"><u /><u /><u /><b>Today</b></div>
            <ul><li className="done">Answer emails</li><li className="done">Look very busy</li><li data-done={played}>Shake this window</li></ul>
            <button type="button" className="btn small" onClick={() => { shake(nx); setPlayed(true); }}>Go on, shake it</button>
          </motion.div>
        </div>
        <div className="dock" data-ledge="12" data-r="22" data-z="1" aria-hidden>
          {DOCK.map(c => c === "tumblesky" ? <img key={c} src="/brand/icon.svg" alt="" /> : <span key={c} style={{ background: `linear-gradient(${c}, color-mix(in srgb, ${c} 74%, #223))` }} />)}
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  const rise = (delay: number) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: .7, ease: [.2, .8, .2, 1] as const } });
  return (
    <section className="hero" data-weather="1">
      <div className="skies" aria-hidden>{SEASONS.map(s => <i key={s} className={`sky-${s}`} />)}</div>
      <Tumble />
      <motion.p {...rise(.75)}>Tumblesky fills your Mac desktop with snow, leaves, petals and rain that land on your windows and invite you to play.</motion.p>
      <motion.div className="cta" {...rise(.9)}><a className="btn light" href="#pricing"><Apple />Get Tumblesky</a><a className="btn ghost" href="#play">See what it does</a></motion.div>
      <motion.div {...rise(1.05)} className="stage"><Desk /></motion.div>
      <motion.p className="hint" {...rise(1.5)}>Go on, play. Drag a window, change the weather, poke the leaf.</motion.p>
    </section>
  );
}

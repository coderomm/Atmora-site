"use client";
import { motion } from "motion/react";
import { SEASONS } from "@/lib/weather";
import { SEASON_NAMES, useSky } from "./Sky";
import { SeasonIcon } from "./Icons";

/** All nine weathers. */
export function Picker({ id, onPick }: { id: string; onPick?: () => void }) {
  const { season, pick, gust } = useSky();
  return (
    <div className="tiles">
      {SEASONS.map(s => (
        <button key={s} type="button" aria-pressed={season === s} onClick={e => { pick(s); const r = e.currentTarget.getBoundingClientRect(); setTimeout(() => gust(r.left + r.width / 2, r.top, 18), 60); onPick?.(); }}>
          {season === s && <motion.i layoutId={id} transition={{ type: "spring", stiffness: 380, damping: 28 }} />}
          <span><SeasonIcon season={s} /></span><em>{SEASON_NAMES[s]}</em>
        </button>
      ))}
    </div>
  );
}

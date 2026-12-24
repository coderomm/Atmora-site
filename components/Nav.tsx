"use client";
import Link from "next/link";
import { motion } from "motion/react";
import { SEASONS } from "@/lib/weather";
import { SEASON_NAMES, useSky } from "./Sky";
import { SeasonIcon } from "./Icons";

export function Nav() {
  const { season, pick } = useSky();
  return (
    <header className="nav">
      <div className="pill" data-ledge="7" data-catch=".3" data-r="28" data-fixed="1">
        <Link className="brand" href="/"><img src="/brand/icon.svg" alt="" width={34} height={34} />Tumblesky</Link>
        <nav aria-label="Main"><Link href="/#year">Seasons</Link><Link href="/#play">Play</Link><Link href="/#pricing">Pricing</Link><Link href="/#faq">FAQ</Link></nav>
        <div className="mini" role="group" aria-label="Change the weather on this page">
          {SEASONS.map(s => (
            <button key={s} type="button" aria-pressed={season === s} aria-label={SEASON_NAMES[s]} title={SEASON_NAMES[s]} onClick={() => pick(s)}>
              {season === s && <motion.i layoutId="mini" transition={{ type: "spring", stiffness: 420, damping: 30 }} />}<span><SeasonIcon season={s} /></span>
            </button>
          ))}
        </div>
        <Link className="btn small" href="/#pricing">Get the app</Link>
      </div>
    </header>
  );
}

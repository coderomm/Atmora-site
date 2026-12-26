"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ON_SALE } from "@/lib/plans";
import { SEASON_NAMES, useSky } from "./Sky";
import { SeasonIcon } from "./Icons";
import { Picker } from "./Picker";

export function Nav() {
  const { season } = useSky(), [open, setOpen] = useState(false), box = useRef<HTMLDivElement>(null), button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); button.current?.focus(); } };
    addEventListener("pointerdown", away); addEventListener("keydown", key);
    return () => { removeEventListener("pointerdown", away); removeEventListener("keydown", key); };
  }, [open]);
  return (
    <header className="nav">
      <div className="pill" data-ledge="7" data-catch=".3" data-r="28" data-z="8" data-fixed="1">
        <Link className="brand" href="/"><img src="/brand/icon.svg" alt="" width={34} height={34} />Tumblesky</Link>
        <nav aria-label="Main"><Link href="/#year">Weather</Link><Link href="/#play">Play</Link><Link href="/#pricing">Pricing</Link><Link href="/#faq">FAQ</Link></nav>
        <div className="now" ref={box}>
          <button type="button" ref={button} aria-expanded={open} aria-controls="weathers" aria-label={`Weather on this page: ${SEASON_NAMES[season]}. Change it`} onClick={() => setOpen(!open)}>
            <SeasonIcon season={season} /><span>{SEASON_NAMES[season]}</span><svg viewBox="0 0 12 12" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M2.500 4.500 6 8l3.500-3.500" /></svg>
          </button>
          <AnimatePresence>{open && (
            <motion.div id="weathers" className="drop" data-ledge="0" data-catch="0" data-z="9" data-fixed="1" initial={{ opacity: 0, y: -12, scale: .94 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: .96, transition: { duration: .14 } }} transition={{ type: "spring", stiffness: 420, damping: 30 }}>
              <Picker id="drop" onPick={() => setOpen(false)} />
            </motion.div>)}
          </AnimatePresence>
        </div>
        <Link className="btn small" href={ON_SALE ? "/#pricing" : "/#waitlist"} onClick={() => document.querySelector<HTMLInputElement>("#waitlist input")?.focus({ preventScroll: true })}>{ON_SALE ? "Get the app" : "Join the waitlist"}</Link>
      </div>
    </header>
  );
}

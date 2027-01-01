"use client";
import { useEffect, useRef } from "react";
import { EARLY } from "@/lib/plans";
import { useOffer } from "./Offer";
import { SignUp } from "./SignUp";
/** The waitlist on the sky, before launch. `id` makes it the place that "Join the waitlist" links lead to. */
export function Waitlist({ from, id }: { from: string; id?: string }) {
  const { ready, mail, early } = useOffer(), box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!id) return;
    // Arriving through a link, the cursor is already in the field.
    const go = () => { if (location.hash === `#${id}`) box.current?.querySelector("input")?.focus({ preventScroll: true }); };
    go(); addEventListener("hashchange", go); return () => removeEventListener("hashchange", go);
  }, [id]);
  return <div className="waitlist" id={id} ref={box}>{ready && !mail ? <p className="btn light wait">Coming in January</p> : <SignUp from={from} button="Join the waitlist" note={early ? `Opens in January. The first ${EARLY.waitlist} get a third off.` : "Opens in January. About one email a month."} />}</div>;
}

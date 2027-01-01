"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { EARLY, ON_SALE, type Plan } from "@/lib/plans";
import { SITE } from "@/lib/site-url";
import { source, start, track } from "@/lib/track";

type Offer = { ready: boolean; country: string | null; left: number | null; early: boolean; mail: boolean; joined: number | null; count: (joined: number | null) => void };
const FIRST: Offer = { ready: false, country: null, left: null, early: true, mail: false, joined: null, count: () => {} };
const Ctx = createContext<Offer>(FIRST);
export const useOffer = () => useContext(Ctx);
/** Knows the visitor's country and whether early-bird places are left. Everyone sees US prices until that arrives. */
export function OfferProvider({ children }: { children: React.ReactNode }) {
  const [offer, set] = useState<Offer>(FIRST);
  useEffect(() => { start(); fetch("/api/offer").then(r => r.json()).then(d => set(o => ({ ...o, ...d, ready: true }))).catch(() => set(o => ({ ...o, ready: true }))); }, []);
  const count = useCallback((joined: number | null) => { if (joined !== null) set(o => ({ ...o, joined })); }, []);
  return <Ctx value={useMemo(() => ({ ...offer, count }), [offer, count])}>{children}</Ctx>;
}
/** Dodo's checkout, with the early-bird code already in place and the channel the buyer came from. */
export function checkout(plan: Plan, offer: Offer) {
  const q = new URLSearchParams({ quantity: "1", redirect_url: `${SITE}/thanks` });
  if (offer.early) q.set("discountCode", EARLY.code);
  if (offer.country) q.set("country", offer.country);
  q.set("metadata_source", source() || "direct");
  return `https://checkout.dodopayments.com/buy/${plan.id}?${q}`;
}
/** One line above the menu. It fades away while reading down and comes back on the way up. Closing it is for good, and it goes by itself when the places run out. */
export function Bar() {
  const { early, left } = useOffer(), path = usePathname(), show = early && path !== "/thanks", [copied, setCopied] = useState(false), box = useRef<HTMLElement>(null);
  useEffect(() => {
    let closed = false; try { closed = localStorage.getItem("bar-closed") === EARLY.code; } catch {}
    if (!show || closed) document.documentElement.dataset.nobar = ""; else delete document.documentElement.dataset.nobar;
  }, [show]);
  useEffect(() => {
    if (!show) return;
    const root = document.documentElement; let turn = scrollY, down = false;
    // `turn` is where the direction last changed. A few pixels of slack keep a shaky finger from flickering the bar.
    const look = () => {
      const y = Math.max(0, scrollY);
      if (down ? y > turn : y < turn) turn = y;
      if (y < 60) down = false; else if (Math.abs(y - turn) > 10) { down = y > turn; turn = y; }
      if (down && !box.current?.contains(document.activeElement)) root.dataset.down = ""; else delete root.dataset.down;
    };
    look(); addEventListener("scroll", look, { passive: true });
    return () => { removeEventListener("scroll", look); delete root.dataset.down; };
  }, [show]);
  if (!show) return null;
  const close = () => { document.documentElement.dataset.nobar = ""; try { localStorage.setItem("bar-closed", EARLY.code); } catch {} track("offer_bar_closed"); };
  const copy = () => { navigator.clipboard?.writeText(EARLY.code).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1800); track("offer_code_copied"); }).catch(() => {}); };
  return (
    <aside className="offer-bar" aria-label="Launch offer" ref={box}>
      {ON_SALE ? <>
        <p><span className="wide">Tumblesky is here. Get a</span><span className="slim">A</span> third off with</p>
        <button type="button" className="chip" onClick={copy} aria-label={`Copy the code ${EARLY.code}`}>{copied ? "Copied" : EARLY.code}<svg viewBox="0 0 14 14" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{copied ? <path d="m2.500 7.500 3 3 6-7" /> : <><rect x="4.8" y="4.8" width="7.2" height="7.2" rx="1.8" /><path d="M9.200 2.200H4A1.8 1.8 0 0 0 2.200 4v5.2" /></>}</svg></button>
        {left !== null && <small>{left} of {EARLY.seats} left</small>}
      </> : <>
        <p><span className="wide">Opening in January, with a</span><span className="slim">A</span> third off for the</p>
        <span className="chip"><span className="wide">first {EARLY.waitlist} on the waitlist</span><span className="slim">first {EARLY.waitlist} to join</span></span>
      </>}
      <Link className="go" href="/#pricing" onClick={() => track("offer_bar_clicked")}><span>{ON_SALE ? "Get it" : "See the price"}</span><svg viewBox="0 0 14 14" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M2 7h10M8 3l4 4-4 4" /></svg></Link>
      <button type="button" className="shut" onClick={close} aria-label="Close this offer"><svg viewBox="0 0 12 12" width="11" height="11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="m2 2 8 8M10 2l-8 8" /></svg></button>
    </aside>
  );
}

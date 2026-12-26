"use client";
import { createContext, useContext, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { EARLY, ON_SALE, type Plan } from "@/lib/plans";
import { SITE } from "@/lib/site-url";
import { source, start, track } from "@/lib/track";

type Offer = { ready: boolean; country: string | null; left: number | null; early: boolean; mail: boolean };
const FIRST: Offer = { ready: false, country: null, left: null, early: true, mail: false };
const Ctx = createContext<Offer>(FIRST);
export const useOffer = () => useContext(Ctx);
/** Knows the visitor's country and whether early-bird places are left. Everyone sees US prices until that arrives. */
export function OfferProvider({ children }: { children: React.ReactNode }) {
  const [offer, set] = useState<Offer>(FIRST);
  useEffect(() => { start(); fetch("/api/offer").then(r => r.json()).then(d => set({ ...d, ready: true })).catch(() => set(o => ({ ...o, ready: true }))); }, []);
  return <Ctx value={offer}>{children}</Ctx>;
}
/** Dodo's checkout, with the early-bird code already in place and the channel the buyer came from. */
export function checkout(plan: Plan, offer: Offer) {
  const q = new URLSearchParams({ quantity: "1", redirect_url: `${SITE}/thanks` });
  if (offer.early) q.set("discountCode", EARLY.code);
  if (offer.country) q.set("country", offer.country);
  q.set("metadata_source", source() || "direct");
  return `https://checkout.dodopayments.com/buy/${plan.id}?${q}`;
}
/** One line above the menu. It goes away for good when closed, and by itself when the places run out. */
export function Bar() {
  const { early, left } = useOffer(), path = usePathname(), show = early && path !== "/thanks";
  useEffect(() => {
    let closed = false; try { closed = localStorage.getItem("bar-closed") === EARLY.code; } catch {}
    if (!show || closed) document.documentElement.dataset.nobar = ""; else delete document.documentElement.dataset.nobar;
  }, [show]);
  if (!show) return null;
  const close = () => { document.documentElement.dataset.nobar = ""; try { localStorage.setItem("bar-closed", EARLY.code); } catch {} track("offer_bar_closed"); };
  return (
    <aside className="offer-bar" aria-label="Launch offer">
      <Link href="/#pricing" onClick={() => track("offer_bar_clicked")}><b>{ON_SALE ? "Early birds: a third off" : "January launch: a third off"}</b><span>{left !== null && ON_SALE ? `${left} of ${EARLY.seats} places left` : `first ${EARLY.seats} buyers`}</span></Link>
      <button type="button" onClick={close} aria-label="Close this offer"><svg viewBox="0 0 12 12" width="12" height="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="m2 2 8 8M10 2l-8 8" /></svg></button>
    </aside>
  );
}

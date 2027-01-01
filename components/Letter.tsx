"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { EARLY, ON_SALE } from "@/lib/plans";
import { track } from "@/lib/track";
import { useOffer } from "./Offer";
import { LETTER as KEY, SignUp } from "./SignUp";
const REST = 45 * 864e5, BOXES = "#pricing, #waitlist, #download";
const seen = () => { try { return Date.now() - Number(localStorage.getItem(KEY) ?? 0) < REST; } catch { return true; } };
const remember = () => { try { localStorage.setItem(KEY, `${Date.now()}`); } catch {} };
/**
 * A small letter in the corner that asks for an email. It never covers the page, waits until someone has
 * really looked around, keeps away from other email boxes and from legal pages, and once shown stays away for 45 days.
 */
export function Letter() {
  const { mail, early } = useOffer(), path = usePathname(), [open, set] = useState(false), [pricing, setPricing] = useState(false), done = useRef(false);
  const quiet = path === "/thanks" || path === "/privacy" || path === "/terms";
  useEffect(() => {
    if (!mail || quiet || done.current || seen()) return;
    const from = Date.now();
    const look = () => {
      const here = scrollY / Math.max(1, document.body.scrollHeight - innerHeight), boxes = [...document.querySelectorAll(BOXES)].map(b => b.getBoundingClientRect());
      const pricing = boxes.some(b => b.top < innerHeight && b.bottom > 0), typing = document.activeElement?.matches("input, textarea");
      if (seen()) return clearInterval(t);
      if (Date.now() - from < 20_000 || here < .35 || pricing || typing) return;
      done.current = true; clearInterval(t); set(true); remember(); track("letter_shown");
    };
    const t = setInterval(look, 1000);
    return () => clearInterval(t);
  }, [mail, quiet]);
  useEffect(() => {
    // These places have their own email box, so the letter steps aside there, unless someone is typing in it.
    const boxes = document.querySelectorAll(BOXES), near = new Set<Element>(); if (!open || !boxes.length) return;
    const watch = new IntersectionObserver(es => { for (const e of es) near[e.isIntersecting ? "add" : "delete"](e.target); if (!document.activeElement?.closest(".letter")) setPricing(near.size > 0); });
    boxes.forEach(b => watch.observe(b)); return () => { watch.disconnect(); setPricing(false); };
  }, [open, path]);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") set(false); };
    addEventListener("keydown", key); return () => removeEventListener("keydown", key);
  }, [open]);
  const words = ON_SALE ? { t: "Not today? That’s fine", p: "We’ll write when there’s a new weather to try, or an offer worth having." }
    : { t: "Be there for the first snow", p: early ? `Tumblesky opens in January, and the first ${EARLY.waitlist} on the waitlist pay a third less.` : "Tumblesky opens in January. We’ll write that day." };
  return (
    <AnimatePresence>{open && !quiet && !pricing && (
      <motion.aside className="letter" aria-label="Email list" data-ledge="22" data-r="26" data-z="8" data-fixed="1" initial={{ y: 60, opacity: 0, rotate: 3 }} animate={{ y: 0, opacity: 1, rotate: 0 }} exit={{ y: 60, opacity: 0, transition: { duration: .2 } }} transition={{ type: "spring", stiffness: 240, damping: 22 }}>
        <button type="button" className="shut" onClick={() => { set(false); track("letter_closed"); }} aria-label="Close"><svg viewBox="0 0 12 12" width="13" height="13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="m2 2 8 8M10 2l-8 8" /></svg></button>
        <h2>{words.t}</h2><p>{words.p}</p>
        <SignUp from="letter" button={ON_SALE ? "Keep me posted" : "Join the waitlist"} onDone={() => setTimeout(() => set(false), 4500)} />
      </motion.aside>)}
    </AnimatePresence>
  );
}

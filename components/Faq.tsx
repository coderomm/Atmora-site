"use client";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
const QA: [string, React.ReactNode][] = [
  ["How does the license work?", "Buy once for 1, 3 or 5 Macs, or unlimited Macs. Your license key arrives by email right after checkout. Paste it into Tumblesky (Unlock Tumblesky…) and it’s activated on that Mac."],
  ["Can I move my license to a new Mac?", "Yes. On the old Mac open Tumblesky › Settings › Licence › Deactivate this Mac, then paste the same key on the new Mac. If the old Mac is no longer available, email us from your purchase address."],
  ["Are updates included?", "Yes, every update within the major version you bought is free."],
  ["Is there a subscription?", "No. Tumblesky is a one-time purchase."],
  ["Does it slow my Mac down?", "It is drawn with Metal and runs lightly. It pauses while an app is full screen and while your screen is asleep."],
  ["Can I get a refund?", <>Please see our <Link href="/terms#refunds">refund policy</Link>.</>],
];
export function Faq() {
  const [open, set] = useState<number | null>(0);
  return (
    <section className="faq" id="faq" data-weather=".22">
      <h2>Good questions</h2>
      <div>{QA.map(([q, a], i) => (
        <div className="qa" key={q} data-open={open === i}>
          <h3><button type="button" aria-expanded={open === i} aria-controls={`a${i}`} onClick={() => set(open === i ? null : i)}>{q}<i aria-hidden /></button></h3>
          <AnimatePresence initial={false}>{open === i && <motion.div id={`a${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ type: "spring", stiffness: 260, damping: 30 }}><p>{a}</p></motion.div>}</AnimatePresence>
        </div>))}
      </div>
    </section>
  );
}

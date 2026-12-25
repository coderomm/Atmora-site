"use client";
import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";
import { FAQ } from "@/lib/faq";
/** Every answer is in the page, open or not, so search can read it. */
export function Faq() {
  const [open, set] = useState<number | null>(0);
  return (
    <section className="faq" id="faq" data-weather=".22">
      <h2>Good questions</h2>
      <div>{FAQ.map(({ q, a, more }, i) => (
        <div className="qa" key={q} data-open={open === i}>
          <h3><button type="button" aria-expanded={open === i} aria-controls={`a${i}`} onClick={() => set(open === i ? null : i)}>{q}<i aria-hidden /></button></h3>
          <motion.div id={`a${i}`} className="a-box" inert={open !== i} initial={false} animate={{ height: open === i ? "auto" : 0, opacity: open === i ? 1 : 0 }} transition={{ type: "spring", stiffness: 260, damping: 30 }}><p>{a}{more && <> <Link href={more.href}>{more.text}</Link></>}</p></motion.div>
        </div>))}
      </div>
    </section>
  );
}

"use client";
import { motion } from "motion/react";
const FACTS = [
  { t: "Your work comes first", p: "The weather floats on top. Clicks still go to your apps.", d: "M6 3l12 9-5.200 1L16 19.500l-2.600 1.300-3.100-6.500L6 18Z" },
  { t: "Full screen? It pauses", p: "Films, games and presentations stay clear.", d: "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" },
  { t: "Light on your Mac", p: "It is drawn with Metal, and it stops while your screen sleeps.", d: "M13 2 5 13.500h6L10 22l9-12.500h-6.500Z" },
  { t: "Nothing to spy on", p: "The app has no tracking, no analytics, and no special permissions to grant.", d: "M12 3l7.500 3v5.500c0 4.700-3.100 8-7.500 9.500-4.400-1.500-7.500-4.800-7.500-9.500V6ZM8.800 12l2.300 2.300 4.300-4.600" },
];
export function Calm() {
  return (
    <section className="calm" data-weather=".22">
      <h2>It knows when to stay out of the way</h2>
      <ul>{FACTS.map((f, i) => (
        <motion.li key={f.t} initial={{ opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-10% 0px" }} transition={{ delay: i * .08, type: "spring", stiffness: 140, damping: 18 }}>
          <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={f.d} /></svg>
          <h3>{f.t}</h3><p>{f.p}</p>
        </motion.li>))}
      </ul>
    </section>
  );
}

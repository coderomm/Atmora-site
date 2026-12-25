"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { checkout, ON_SALE, PLANS } from "@/lib/plans";
import { Leaf } from "./Leaf";

export function Pricing() {
  const [i, set] = useState(0), p = PLANS[i];
  return (
    <section className="pricing" id="pricing" data-weather=".8">
      <h2>Pay once. Keep the weather.</h2>
      <p className="lead">No subscription. Every plan has every feature.</p>
      <div className="card-wrap">
        <Leaf className="on-card" />
        <div className="card" data-ledge="26" data-r="34">
          <div className="seats" role="group" aria-label="How many Macs">
            {PLANS.map((q, k) => <button key={q.id} type="button" aria-pressed={k === i} onClick={() => set(k)}>{k === i && <motion.i layoutId="seat" transition={{ type: "spring", stiffness: 420, damping: 32 }} />}<span>{q.name}</span></button>)}
          </div>
          <div className="price" aria-live="polite">
            <span>$</span>
            <AnimatePresence mode="popLayout" initial={false}><motion.b key={p.price} initial={{ y: -50, opacity: 0, rotate: -8 }} animate={{ y: 0, opacity: 1, rotate: 0 }} exit={{ y: 50, opacity: 0, rotate: 8 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>{p.price}</motion.b></AnimatePresence>
            <small>USD, once</small>
          </div>
          <p className="sub">{p.sub}</p>
          {ON_SALE ? <a className="btn big" href={checkout(p.id)}>Buy Tumblesky · ${p.price} USD</a> : <p className="btn big wait">Coming soon</p>}
          <ul><li>Every season, every toy</li><li>Free updates within this major version</li><li>License key by email after checkout</li><li>Move it to a new Mac any time</li></ul>
          <p className="fine">{!ON_SALE && "You’ll be able to buy it here at launch. "}Payments are handled securely by Dodo Payments, our merchant of record.</p>
        </div>
      </div>
    </section>
  );
}

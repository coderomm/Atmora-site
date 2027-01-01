"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EARLY, ON_SALE, PLANS } from "@/lib/plans";
import { priceIn } from "@/lib/prices";
import { track } from "@/lib/track";
import { Leaf } from "./Leaf";
import { checkout, useOffer } from "./Offer";
import { SignUp } from "./SignUp";
import { ToMac } from "./ToMac";

export function Pricing() {
  const [i, set] = useState(0), offer = useOffer(), p = PLANS[i], cost = priceIn(p, offer.country), now = offer.early ? cost.early : cost.full;
  const counted = offer.left !== null && ON_SALE;
  return (
    <section className="pricing" id="pricing" data-weather=".8">
      <h2>Pay once. Keep the weather.</h2>
      <p className="lead" data-land="lead">No subscription. Every plan has every feature, and 14 days to get your money back.</p>
      <div className="card-wrap">
        <Leaf className="on-card" />
        <div className="card" data-land="whole" data-crown="76" data-ledge="26" data-r="34">
          <div className="seats" role="group" aria-label="How many Macs">
            {PLANS.map((q, k) => <button key={q.id} type="button" aria-pressed={k === i} onClick={() => { set(k); track("plan_picked", { plan: q.name }); }}>{k === i && <motion.i layoutId="seat" transition={{ type: "spring", stiffness: 420, damping: 32 }} />}<span>{q.name}</span></button>)}
          </div>
          <div className="price" aria-live="polite" data-long={now.length > 3}>
            {offer.early && <del><span className="sr">Usual price </span>{cost.sign}{cost.full}</del>}
            <span>{cost.sign}</span>
            <AnimatePresence mode="popLayout" initial={false}><motion.b key={now} initial={{ y: -50, opacity: 0, rotate: -8 }} animate={{ y: 0, opacity: 1, rotate: 0 }} exit={{ y: 50, opacity: 0, rotate: 8 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>{now}</motion.b></AnimatePresence>
            <small>{cost.code}, once</small>
          </div>
          <p className="sub">{p.sub}</p>
          {offer.early && <div className="early">
            <p><b>Early-bird price</b> {counted ? `${offer.left} of ${EARLY.seats} places left` : ON_SALE ? "while places last" : `for the first ${EARLY.waitlist} on the waitlist`}</p>
            {counted && <i aria-hidden style={{ "--used": `${100 - (offer.left! / EARLY.seats) * 100}%` } as React.CSSProperties} />}
          </div>}
          {ON_SALE ? <><a className="btn big" href={checkout(p, offer)} onClick={() => track("buy_clicked", { plan: p.name, country: offer.country ?? "" })}>Buy for {cost.sign}{now}</a><ToMac /></>
            : offer.mail || !offer.ready ? <SignUp from="pricing" button="Join the waitlist" /> : <p className="btn big wait">Coming in January</p>}
          <ul><li>All nine weathers, every toy, 18 wallpapers</li><li>Free updates within this major version</li><li>License key by email after checkout</li><li>Move it to a new Mac any time</li></ul>
          <p className="fine">{cost.note} Payments are handled securely by Dodo Payments, our merchant of record.</p>
        </div>
      </div>
    </section>
  );
}

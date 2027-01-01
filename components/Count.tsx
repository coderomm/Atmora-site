"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { EARLY, ON_SALE } from "@/lib/plans";
import { track } from "@/lib/track";
import { useOffer } from "./Offer";
/** Before launch: a small badge in the corner with how many people are on the waitlist. While there are only a few, the server sends no number and it says what the offer is. */
export function Count() {
  const { ready, mail, joined } = useOffer(), path = usePathname();
  if (ON_SALE || !ready || !mail || path === "/thanks" || path === "/privacy" || path === "/terms") return null;
  const n = joined ?? 0, full = n >= EARLY.waitlist;
  return (
    <Link className="count" href="/#waitlist" data-ledge="8" data-r="18" data-z="7" data-fixed="1" onClick={() => { track("count_clicked"); document.querySelector<HTMLInputElement>("#waitlist input")?.focus({ preventScroll: true }); }}>
      {joined === null ? <span>The <b>first {EARLY.waitlist}</b> get a third off</span> : full ? <span><b>{n}</b> on the waitlist</span> : <><span><b>{n}</b> / {EARLY.waitlist} on the waitlist</span><i aria-hidden style={{ "--used": `${(n / EARLY.waitlist) * 100}%` } as React.CSSProperties} /></>}
    </Link>
  );
}

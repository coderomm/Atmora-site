"use client";
import { useId, useState } from "react";
import Link from "next/link";
import { EARLY, ON_SALE } from "@/lib/plans";
import { track } from "@/lib/track";
import { useOffer } from "./Offer";
import { useSky } from "./Sky";
/** Someone who has just joined, or closed the letter, isn’t asked again by it for 45 days. */
export const LETTER = "letter-seen";
/** One email field. Used for the waitlist, beside the price before launch, and in the letter. */
export function SignUp({ from, button, note = "About one email a month.", onDone }: { from: string; button: string; note?: string; onDone?: () => void }) {
  const id = useId(), [state, set] = useState<"" | "busy" | "done" | "bad" | "failed">(""), { gust } = useSky(), { count } = useOffer(), [saved, setSaved] = useState<boolean | null>(null);
  const send = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget, data = new FormData(form), r = form.getBoundingClientRect();
    set("busy");
    const res = await fetch("/api/subscribe", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email: data.get("email"), site: data.get("site") }) }).catch(() => null);
    if (!res?.ok) return set(res?.status === 400 ? "bad" : "failed");
    const now = await res.json().catch(() => null); count(now?.joined ?? null); setSaved(now?.saved ?? null);
    set("done"); try { localStorage.setItem(LETTER, `${Date.now()}`); } catch {}
    gust(r.left + r.width / 2, r.top, 40); track("email_joined", { from }); onDone?.();
  };
  if (state === "done") return <p className="joined" role="status"><b>You’re on the {ON_SALE ? "list" : "waitlist"}.</b> {ON_SALE ? "We’ll write when there’s something worth opening." : `${saved === null ? `The first ${EARLY.waitlist} get a third off.` : saved ? "Your third off is saved." : `If you were one of the first ${EARLY.waitlist}, your third off is saved.`} We’ll write the day Tumblesky opens.`}</p>;
  return (
    <form className="signup" onSubmit={send} noValidate>
      <label className="sr" htmlFor={id}>Your email</label>
      <input id={id} name="email" type="email" autoComplete="email" inputMode="email" placeholder="Your email" required aria-invalid={state === "bad"} aria-describedby={`${id}-n`} />
      <input className="sr" name="site" tabIndex={-1} autoComplete="off" aria-hidden />
      <button className="btn" disabled={state === "busy"}>{state === "busy" ? "One moment…" : button}</button>
      <p id={`${id}-n`} role={state === "bad" || state === "failed" ? "alert" : undefined}>{state === "bad" ? "That email doesn’t look right. Check it and try again." : state === "failed" ? "That didn’t go through. Please try again in a minute." : <>{note} Leave any time. <Link href="/privacy">Privacy</Link></>}</p>
    </form>
  );
}

"use client";
import { useId, useState } from "react";
import Link from "next/link";
import { track } from "@/lib/track";
import { useSky } from "./Sky";
/** One email field. Used beside the price before launch, and in the letter. */
export function SignUp({ from, button, onDone }: { from: string; button: string; onDone?: () => void }) {
  const id = useId(), [state, set] = useState<"" | "busy" | "done" | "bad" | "failed">(""), { gust } = useSky();
  const send = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget, data = new FormData(form), r = form.getBoundingClientRect();
    set("busy");
    const res = await fetch("/api/subscribe", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email: data.get("email"), site: data.get("site") }) }).catch(() => null);
    if (!res?.ok) return set(res?.status === 400 ? "bad" : "failed");
    set("done"); gust(r.left + r.width / 2, r.top, 40); track("email_joined", { from }); onDone?.();
  };
  if (state === "done") return <p className="joined" role="status"><b>You’re on the list.</b> We’ll write when there’s something worth opening.</p>;
  return (
    <form className="signup" onSubmit={send} noValidate>
      <label className="sr" htmlFor={id}>Your email</label>
      <input id={id} name="email" type="email" autoComplete="email" inputMode="email" placeholder="Your email" required aria-invalid={state === "bad"} aria-describedby={`${id}-n`} />
      <input className="sr" name="site" tabIndex={-1} autoComplete="off" aria-hidden />
      <button className="btn" disabled={state === "busy"}>{state === "busy" ? "One moment…" : button}</button>
      <p id={`${id}-n`} role={state === "bad" || state === "failed" ? "alert" : undefined}>{state === "bad" ? "That email doesn’t look right. Check it and try again." : state === "failed" ? "That didn’t go through. Please try again in a minute." : <>About one email a month. Leave any time. <Link href="/privacy">Privacy</Link></>}</p>
    </form>
  );
}

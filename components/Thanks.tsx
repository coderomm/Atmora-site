"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { track } from "@/lib/track";
import { Apple } from "./Icons";
import { ToMac } from "./ToMac";
/** Where Dodo Payments sends people after they pay. The key arrives in the address, is shown here, and is taken out of the address at once. */
export function Thanks() {
  const [key, setKey] = useState(""), [state, set] = useState<"" | "paid" | "waiting" | "failed">(""), [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!location.search) return;
    const q = new URLSearchParams(location.search), status = q.get("status");
    setKey(q.get("license_key") ?? "");
    set(status === "succeeded" ? "paid" : status === "processing" || status === "requires_customer_action" ? "waiting" : status ? "failed" : "");
    history.replaceState(history.state, "", "/thanks");
    if (status === "succeeded") track("purchase");
  }, []);
  if (state === "failed") return <><h1>That payment didn’t go through</h1><p>There’s no license key yet, so please try again. If money did leave your account, use the contact link at the bottom of this page and we’ll sort it out.</p><p><Link className="btn" href="/#pricing">Try again</Link></p></>;
  if (state === "waiting") return <><h1>Nearly there</h1><p>Your bank is still confirming the payment. Your license key will come by email as soon as it does.</p></>;
  return (
    <>
      <h1>Thank you. Here comes the weather.</h1>
      {key ? <div className="key">{key.split(",").map(k => <code key={k}>{k}</code>)}<button type="button" className="btn small" onClick={async () => { try { await navigator.clipboard.writeText(key); setCopied(true); } catch {} }}>{copied ? "Copied" : "Copy the key"}</button></div>
        : <p>Your license key is in your email. If you don’t see it in a few minutes, look in your spam folder.</p>}
      <p className="get"><a className="btn" href="/download" onClick={() => track("download_clicked", { from: "thanks" })}><Apple />Download Tumblesky</a></p>
      <ol>
        <li>Open the download, then drag Tumblesky onto Applications.</li>
        <li>Open Tumblesky from Applications. A short welcome shows you around.</li>
        <li>Paste your key when it asks.</li>
      </ol>
      <p><Link href="/install">See each step with pictures</Link></p>
      <ToMac />
      <p>The key and the download link are in your email too, so keep that message. Need a hand? Use the contact link at the bottom of this page.</p>
    </>
  );
}

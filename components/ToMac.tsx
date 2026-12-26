"use client";
import { useEffect, useState } from "react";
import { SITE } from "@/lib/site-url";
import { track } from "@/lib/track";
/** For someone on a phone, where a Mac app can't be installed: send the page to their Mac with AirDrop, Notes or a message. */
export function ToMac({ page = "/" }: { page?: string }) {
  const [phone, set] = useState(false), [copied, setCopied] = useState(false);
  useEffect(() => set(/iPhone|Android/i.test(navigator.userAgent)), []);
  if (!phone) return null;
  const send = async () => {
    track("sent_to_mac");
    const url = `${SITE}${page}?ref=phone`;
    try { if (navigator.share) await navigator.share({ title: "Tumblesky for Mac", url }); else { await navigator.clipboard.writeText(url); setCopied(true); } } catch {}
  };
  return <button type="button" className="to-mac" onClick={send}>{copied ? "Link copied. Open it on your Mac." : "On your phone? Send this to your Mac"}</button>;
}

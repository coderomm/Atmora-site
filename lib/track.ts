"use client";
/**
 * Counting visits without cookies: nothing is saved in the browser. It stays off until NEXT_PUBLIC_POSTHOG_KEY is set.
 * The channel someone came from is kept in memory, and goes with them to checkout so sales can be counted by channel.
 */
import type { PostHog } from "posthog-js";
let hog: PostHog | null = null, started = false, from = "";
const waiting: [string, Record<string, string>?][] = [];
const clean = (s: string) => s.toLowerCase().replace(/^www\./, "").replace(/[^a-z0-9._-]/g, "").slice(0, 40);

export function source() {
  if (from || typeof window === "undefined") return from;
  const q = new URLSearchParams(location.search), tag = q.get("utm_source") ?? q.get("ref"), campaign = q.get("utm_campaign");
  let host = ""; try { host = document.referrer ? new URL(document.referrer).hostname : ""; } catch {}
  if (host === location.hostname) host = "";
  return from = [clean(tag ?? host) || "direct", campaign && clean(campaign)].filter(Boolean).join("/");
}
export function start() {
  source();
  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  if (started || !key) return;
  started = true;
  const load = async () => {
    const { default: posthog } = await import("posthog-js");
    // After buying, the address holds a license key and an email. Neither may ever be sent, so queries are cut from every address.
    const cut = (v: unknown) => (typeof v === "string" && /^https?:/.test(v) ? v.split(/[?#]/)[0] : v);
    posthog.init(key, {
      api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://us.i.posthog.com", defaults: "2026-08-30", cookieless_mode: "always",
      autocapture: false, disable_session_recording: true, person_profiles: "never",
      before_send: e => { if (e) for (const k of Object.keys(e.properties)) e.properties[k] = cut(e.properties[k]); return e; },
    });
    hog = posthog; hog.register({ source: source() });
    for (const [n, p] of waiting.splice(0)) hog.capture(n, p);
  };
  if ("requestIdleCallback" in window) requestIdleCallback(load, { timeout: 4000 }); else setTimeout(load, 2500);
}
export function track(name: string, props?: Record<string, string>) {
  if (hog) hog.capture(name, props); else if (process.env.NEXT_PUBLIC_POSTHOG_KEY && waiting.length < 30) waiting.push([name, props]);
}

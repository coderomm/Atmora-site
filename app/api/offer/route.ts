import { headers } from "next/headers";
import { EARLY } from "@/lib/plans";
export const dynamic = "force-dynamic";
/** How many early-bird places are really left, straight from Dodo Payments. Null when it can't be read, and then no number is shown. */
let last = { at: 0, left: null as number | null };
async function placesLeft(): Promise<number | null> {
  const key = process.env.DODO_API_KEY;
  if (!key) return null;
  if (Date.now() - last.at < 30_000) return last.left;
  last = { at: Date.now(), left: await ask(key) };
  return last.left;
}
async function ask(key: string): Promise<number | null> {
  try {
    const r = await fetch(`https://live.dodopayments.com/discounts/code/${EARLY.code}`, { headers: { authorization: `Bearer ${key}` }, cache: "no-store", signal: AbortSignal.timeout(3000) });
    if (!r.ok) return null;
    const d = await r.json();
    return Math.max(0, (d.usage_limit ?? EARLY.seats) - d.times_used - (d.times_reserved ?? 0));
  } catch { return null; }
}
export async function GET() {
  const country = (await headers()).get("x-vercel-ip-country"), left = await placesLeft();
  return Response.json({ country: country && /^[A-Z]{2}$/.test(country) ? country : null, left, early: left !== 0 && process.env.EARLY_BIRD !== "off", mail: !!process.env.RESEND_API_KEY }, { headers: { "cache-control": "private, no-store" } });
}

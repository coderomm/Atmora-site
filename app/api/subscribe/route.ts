import { headers } from "next/headers";
import { EARLY } from "@/lib/plans";
import { shown, waiting } from "@/lib/waitlist";
/** Adds an email address to the launch list in Resend. */
const seen = new Map<string, number[]>();
export async function POST(req: Request) {
  const key = process.env.RESEND_API_KEY, h = await headers();
  if (!key) return Response.json({ ok: false }, { status: 503 });
  if (h.get("sec-fetch-site") && h.get("sec-fetch-site") !== "same-origin") return Response.json({ ok: false }, { status: 403 });
  const who = h.get("x-forwarded-for")?.split(",")[0] ?? "", now = Date.now(), recent = (seen.get(who) ?? []).filter(t => now - t < 600_000);
  if (recent.length >= 5) return Response.json({ ok: false }, { status: 429 });
  if (seen.size > 5000) seen.clear();
  seen.set(who, [...recent, now]);
  const body = await req.json().catch(() => null) as { email?: unknown; site?: unknown } | null;
  if (body?.site) return Response.json({ ok: true }); // A field people can't see: only bots fill it in.
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  if (email.length > 254 || !/^[^\s@<>"]+@[^\s@<>"]+\.[a-z]{2,}$/.test(email)) return Response.json({ ok: false }, { status: 400 });
  const segment = process.env.RESEND_SEGMENT_ID;
  const r = await fetch("https://api.resend.com/contacts", { method: "POST", headers: { authorization: `Bearer ${key}`, "content-type": "application/json" }, body: JSON.stringify({ email, unsubscribed: false, ...(segment && { segments: [{ id: segment }] }) }), signal: AbortSignal.timeout(6000) }).catch(() => null);
  // Someone already on the list hears the same thing as someone new.
  if (r?.ok || r?.status === 409) { const n = await waiting(true); return Response.json({ ok: true, joined: shown(n), saved: n === null ? null : n <= EARLY.waitlist }); }
  return Response.json({ ok: false }, { status: 502 });
}

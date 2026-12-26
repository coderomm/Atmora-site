import "server-only";
/** Fewer people than this and the number isn't shown, or even sent to the browser. */
const FROM = 20;
export const shown = (n: number | null) => (n !== null && n >= FROM ? n : null);
/** How many people are really on the waitlist, counted from Resend. Only this number ever leaves the server, never the people. Null when it can't be read. */
let last = { at: 0, count: null as number | null };
export async function waiting(fresh = false): Promise<number | null> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  if (!fresh && Date.now() - last.at < 30_000) return last.count;
  last = { at: Date.now(), count: await count(key) };
  return last.count;
}
async function count(key: string): Promise<number | null> {
  try {
    let total = 0, after = "";
    // Resend gives no total, so this reads the pages. Past a few hundred the exact number no longer matters.
    for (let page = 0; page < 5; page++) {
      const r = await fetch(`https://api.resend.com/contacts?limit=100${after && `&after=${after}`}`, { headers: { authorization: `Bearer ${key}` }, cache: "no-store", signal: AbortSignal.timeout(3000) });
      if (!r.ok) return null;
      const d = await r.json() as { has_more?: boolean; data: { id: string; unsubscribed: boolean }[] };
      total += d.data.filter(c => !c.unsubscribed).length;
      if (!d.has_more || !d.data.length) break;
      after = d.data[d.data.length - 1].id;
    }
    return total;
  } catch { return null; }
}

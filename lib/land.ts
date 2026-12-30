/** Where a link to a part of the page should stop. */
const NAV = 84, GAP = 14;   // the floating header, and a little air around what we show

export function landing(el: HTMLElement): number {
  const top = (e: Element) => e.getBoundingClientRect().top + scrollY, h = innerHeight;
  // A full-screen scene starts exactly at its own top.
  if (el.dataset.land === "top") return top(el);
  // Something to look at as a whole goes in the middle of the free space: with its heading if both
  // fit, otherwise on its own, with the heading fully behind the header rather than half showing.
  const whole = el.querySelector<HTMLElement>("[data-land=whole]");
  if (whole) {
    const end = whole.getBoundingClientRect().bottom + scrollY, room = h - NAV - GAP;
    const middle = (from: number) => from - NAV - Math.max(0, room - (end - from)) / 2;
    const head = el.querySelector("h2"), lead = el.querySelector("[data-land=lead]");
    if (head && end - top(head) <= room) return middle(top(head));
    const crown = top(whole) - Number(whole.dataset.crown ?? 0);   // what sits on top of it
    const y = middle(end - crown <= room ? crown : top(whole));
    return lead ? Math.max(y, lead.getBoundingClientRect().bottom + scrollY - NAV + 20) : y;
  }
  // Otherwise the heading sits just below the header, not the empty space above it.
  const head = el.matches("section") ? el.querySelector("h2") ?? el : el;
  return top(head) - NAV - 36;
}

/** The element a link points to, if it is on this page. */
export function spot(hash: string): HTMLElement | null {
  try { return hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null; } catch { return null; }
}

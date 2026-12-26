import type { Plan } from "./plans";
/**
 * The share of the US price each country pays, in percent. A copy of the table in Dodo Payments
 * (Settings > Pricing > Purchasing power parity), which is what checkout really charges: change both together.
 * India isn't here: it has its own rupee prices, in lib/plans.ts and on each product in Dodo.
 */
const SHARES: Record<number, string> = {
  30: "AF AO AZ BD BY BT BI EG GM GH GW ID IR KE KG LA MG MW MY MR MM NP NG PK RU RW SL LK SR SY TJ TZ TH TL TN TM UA UZ VN ZM",
  35: "DZ AM BJ BO BA BW BN BF KH CM TD CO CG CI ET GE GN GY KZ LS MK ML MN NI NE PY PH SN SZ TG TR UG",
  40: "BG CF CD DO SV GQ FJ GA IQ LB MU MD ME MA MZ NA RO RS SO ZA ZW",
  45: "AL AR BH BR CV CL KM DJ EC GT HN JO LR LY PA SD",
  50: "CN HR DM HU MV OM PE PL LC SA TT",
  55: "BZ CZ GR LV LT MO MX PT VC ST SC SK",
  60: "CR CY EE GD JM JP KR KW PG QA WS SG SI ES",
  65: "AD HT IT MT PS AE UY",
  70: "AG CW HK KI KN SB",
  75: "AW AT BE FR DE GL SM SX TO",
  80: "FI IE NL PR SE",
  85: "CA NO PW TV GB",
  90: "AU DK FO LU MH NZ VU VI",
  95: "BS IL FM",
};
const SHARE = new Map(Object.entries(SHARES).flatMap(([p, list]) => list.split(" ").map(c => [c, Number(p)] as const)));
const early = 0.6666; // EARLYSKY takes 33.34% off.
const tidy = (n: number) => (Number.isInteger(n) ? `${n}` : n.toFixed(2));
export type Price = { sign: string; code: string; full: string; early: string; local: boolean; note: string };
/** What a plan costs in a country, before any tax: the usual price, and the early-bird one. */
export function priceIn(plan: Plan, country: string | null): Price {
  if (country === "IN") return { sign: "₹", code: "INR", full: plan.inr.toLocaleString("en-IN"), early: Math.round(plan.inr * early).toLocaleString("en-IN"), local: true, note: "Price for India. GST is added at checkout." };
  const share = (country && SHARE.get(country)) || 100, full = Math.round(plan.price * share) / 100;
  return { sign: "$", code: "USD", full: tidy(full), early: tidy(Math.round(full * early * 100) / 100), local: share < 100,
    note: share < 100 ? "Lower price for your country, charged in your currency. Tax may be added at checkout." : country && country !== "US" ? "Charged in your currency. Tax may be added at checkout." : "Tax may be added at checkout." };
}

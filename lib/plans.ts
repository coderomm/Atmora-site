/** What Tumblesky costs. The amounts here must match the products in Dodo Payments. */
export const PLANS = [
  { name: "1 Mac", sub: "For the Mac you use every day", macs: 1, price: 15, inr: 600, id: "pdt_0Ntzg4fs9AGC9eswXXWUc" },
  { name: "3 Macs", sub: "Desk, laptop and one to share", macs: 3, price: 24, inr: 960, id: "pdt_0Ntzg4hT7MU7M1PyAmmbP" },
  { name: "5 Macs", sub: "One for everyone at home", macs: 5, price: 36, inr: 1440, id: "pdt_0Ntzg4idfgaKB4HXtd9j6" },
];
export type Plan = (typeof PLANS)[number];
/** The launch offer: a real code in Dodo Payments, which stops working by itself after `seats` uses. */
export const EARLY = { code: "EARLYSKY", seats: 100, share: 2 / 3 };
/** Turns true by itself when the app's release script adds release.json. */
export const ON_SALE = process.env.ON_SALE === "yes";

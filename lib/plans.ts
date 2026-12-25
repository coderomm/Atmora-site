export const PLANS = [
  { name: "1 Mac", sub: "Personal license for 1 Mac", price: 15, id: "pdt_0Ntzg4fs9AGC9eswXXWUc" },
  { name: "3 Macs", sub: "Personal license for 3 Macs", price: 37, id: "pdt_0Ntzg4hT7MU7M1PyAmmbP" },
  { name: "5 Macs", sub: "Personal license for 5 Macs", price: 57, id: "pdt_0Ntzg4idfgaKB4HXtd9j6" },
  { name: "Unlimited", sub: "License for unlimited Macs", price: 99, id: "pdt_0Ntzg4ji8ipRDdDQhvrSh" },
];
/** Turns true by itself when the app's release script adds release.json. */
export const ON_SALE = process.env.ON_SALE === "yes";
export const checkout = (id: string) => `https://checkout.dodopayments.com/buy/${id}?quantity=1`;

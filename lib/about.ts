import { MAKER } from "./maker";
import { ON_SALE, PLANS } from "./plans";
/** The plain facts about Tumblesky. The About page, the search details and llms.txt all say these same words. */
export const RELEASED = "2027-01-01";
/** How people also write the name. */
export const ALSO = ["Tumble Sky", "TumbleSky", "tumblesky.app"];
/** The launch film on YouTube. */
export const FILM = "https://www.youtube.com/watch?v=B-Q2lRrQc7s";
export const DIFFERENT = "Tumblesky the Mac app is not the Tumblesky block puzzle game played in a browser, the TumbleSky photography site at tumblesky.com, the song “Tumble Sky”, or the phone game “Tumble - The Sky Islands”. They only share a name.";
const prices = PLANS.map(p => `$${p.price} for ${p.name}`).join(", ").replace(/, ([^,]*)$/, " or $1");
export const FACTS: [string, string][] = [
  ["What it is", "A Mac app that draws animated weather over your desktop, which you can play with"],
  ["The weathers", "Cherry blossom, rain, fireflies, autumn leaves, shooting stars, northern lights, fireworks, snow and blizzard"],
  ["Made by", `${MAKER.name}, a solo developer`],
  ["First version", ON_SALE ? "1.0.0, out on 1 January 2027" : "Coming in January 2027"],
  ["Price", `${prices}, paid once in US dollars. Lower in many countries, including India`],
  ["Refunds", "A full refund within 14 days of buying, for any reason"],
  ["Subscription", "None. There is no Pro version and nothing extra to buy: every plan has every feature"],
  ["Works on", "macOS 14 Sonoma or later, with Apple silicon or Intel"],
  ["Where to get it", "Only from tumblesky.app. It is not on the Mac App Store"],
  ["Safety", "Signed with an Apple Developer ID and notarized by Apple"],
  ["Privacy", "No tracking or analytics in the app, and no special permissions"],
  ["What it doesn’t do", "No sound, no forecast or live local weather, and no iPhone, iPad or Windows version"],
];
export const ABOUT_FAQ = [
  { q: "Is Tumblesky a weather forecast app?", a: "No. It doesn’t tell you the weather outside. You choose the weather you’d like on your desktop, such as blossom, rain or fireflies, and it plays there while you work." },
  { q: "Is Tumblesky a game?", a: "Not quite. It’s a desktop app with things to play with: fireflies that gather round your pointer, fireworks where you click, leaves you can sweep away, and snowballs and snowmen. The Tumblesky puzzle game you can play in a browser is made by someone else." },
  { q: "Is Tumblesky free?", a: `No. It’s a one-time purchase: ${prices}. There’s no free trial, but you can get a full refund within 14 days. There’s no subscription, and updates within the major version you bought are free.` },
  { q: "Can I get Tumblesky from the Mac App Store?", a: "No. You buy and download it at tumblesky.app. Apple has checked and notarized the app, so macOS opens it the normal way." },
  { q: "Is it Tumblesky or Tumble Sky?", a: "It’s one word, Tumblesky. If a search engine changes it to “tumble sky”, search for “Tumblesky Mac app” or go straight to tumblesky.app." },
];

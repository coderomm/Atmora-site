import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Apple } from "@/components/Icons";
import { Schema } from "@/components/Schema";
import { ABOUT_FAQ, DIFFERENT, FACTS, FILM } from "@/lib/about";
import { Out } from "@/lib/guide-kit";
import { MAKER, REPO } from "@/lib/maker";
import { aboutSchema } from "@/lib/schema";
import { EMAIL, NAME } from "@/lib/site";
import { WEATHERS } from "@/lib/weathers";
const title = "What is Tumblesky? The Mac weather app, in short", description = "Tumblesky is a Mac app that brings nine kinds of weather to your desktop, to play with. What it costs, which Macs it runs on, who makes it and what it isn’t.";
const images = [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Tumblesky" }];
export const metadata: Metadata = { title: { absolute: title }, description, alternates: { canonical: "/about" },
  openGraph: { title, description, url: "/about", siteName: NAME, type: "website", locale: "en_US", images }, twitter: { card: "summary_large_image", title, description, images } };

export default function Page() {
  return (
    <>
      <Schema data={aboutSchema(title, description)} />
      <main className="paper" data-weather=".3"><article className="doc guide install" data-ledge="16" data-r="30">
        <header><h1>What is Tumblesky?</h1>
        <p>Tumblesky is a Mac app that brings a whole year of weather to your desktop, and lets you play with it. Petals land on your windows, fireflies come to your pointer, and fireworks open where you click.</p>
        <p className="get"><Link className="btn" href="/#pricing"><Apple />See the plans</Link></p></header>
        <h2>The facts</h2>
        <dl className="facts">{FACTS.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        <h2>The nine weathers</h2>
        <ul>{[...WEATHERS.slice(2), ...WEATHERS.slice(0, 2)].map(w => <li key={w.slug}><Link href={`/weather/${w.slug}`}>{w.name}</Link></li>)}</ul>
        <h2>Who makes it</h2>
        <p>Tumblesky is made by <a href={MAKER.url} target="_blank" rel="me noopener">{MAKER.name}</a>. You can <Out to={FILM}>watch the film</Out>, read the changelog or report a bug <Out to={REPO}>on GitHub</Out>, or <a href={`mailto:${EMAIL}`}>write to us</a>.</p>
        <h2>Other things called Tumblesky</h2>
        <p>{DIFFERENT}</p>
        <section className="asked"><h2>Common questions</h2>{ABOUT_FAQ.map(f => <div key={f.q}><h3>{f.q}</h3><p>{f.a}</p></div>)}</section>
        <nav aria-label="Read next"><h2>Read next</h2><ul className="rows"><li><Link href="/install">How to install it</Link></li><li><Link href="/#faq">More questions</Link></li><li><Link href="/guides">All guides</Link></li></ul></nav>
      </article></main>
      <Footer />
    </>
  );
}

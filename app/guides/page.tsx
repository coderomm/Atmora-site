import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { GUIDES } from "@/lib/guides";
export const metadata: Metadata = { title: "Guides to snow, lights and weather on a Mac", description: "Short, honest guides to bringing a Mac desktop to life: snow, Christmas decorations, New Year fireworks, and how the apps compare.", alternates: { canonical: "/guides" } };
export default function Page() {
  return (
    <>
      <main className="paper" data-weather=".3"><article className="doc guide" data-ledge="16" data-r="30">
        <header><h1>Guides</h1>
        <p>How to bring a Mac desktop to life, and which apps do it well.</p></header>
        {(["How to", "Compare", "Alternatives"] as const).map(k => <section key={k} id={k.toLowerCase().replace(" ", "-")}><h2>{k}</h2><ul className="rows">{GUIDES.filter(g => g.group === k).map(g => <li key={g.slug}><Link href={`/guides/${g.slug}`}>{g.title}</Link><p>{g.description}</p></li>)}</ul></section>)}
      </article></main>
      <Footer />
    </>
  );
}

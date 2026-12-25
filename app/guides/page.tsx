import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { GUIDES } from "@/lib/guides";
export const metadata: Metadata = { title: "Guides to snow, lights and weather on a Mac", description: "Short, honest guides to bringing a Mac desktop to life: snow, Christmas decorations, New Year fireworks, and how the apps compare.", alternates: { canonical: "/guides" } };
export default function Page() {
  return (
    <>
      <main className="paper" data-weather=".3"><article className="doc guide" data-ledge="16" data-r="30">
        <h1>Guides</h1>
        <p>How to bring a Mac desktop to life, and which apps do it well.</p>
        {(["How to", "Compare"] as const).map(k => <section key={k}><h2>{k}</h2>{GUIDES.filter(g => g.group === k).map(g => <p key={g.slug}><Link href={`/guides/${g.slug}`}><b>{g.title}</b></Link><br />{g.description}</p>)}</section>)}
      </article></main>
      <Footer />
    </>
  );
}

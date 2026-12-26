import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Schema } from "@/components/Schema";
import { CHECKED } from "@/lib/guide-kit";
import { guide, GUIDES } from "@/lib/guides";
import { MAKER } from "@/lib/maker";
import { guideSchema } from "@/lib/schema";
import { NAME } from "@/lib/site";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => GUIDES.map(g => ({ slug: g.slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params, g = guide(slug); if (!g) return {};
  const { title, description } = g, url = `/guides/${slug}`, images = [{ url: `/media/${g.image}`, width: 1200, height: 630, alt: title }];
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, siteName: NAME, type: "article", locale: "en_US", images }, twitter: { card: "summary_large_image", title, description, images } };
}
export default async function Page({ params }: Props) {
  const { slug } = await params, g = guide(slug); if (!g) notFound();
  return (
    <>
      <Schema data={guideSchema(g)} />
      <main className="paper" data-weather=".3"><article className="doc guide" data-ledge="16" data-r="30">
        <header><p className="crumb"><Link href="/guides">Guides</Link></p>
        <h1>{g.title}</h1>
        <p><em>By {MAKER.name}, maker of Tumblesky. Updated {CHECKED}.</em></p></header>
        {g.body}
        {g.faq.length > 0 && <section className="asked"><h2>Common questions</h2>{g.faq.map(f => <div key={f.q}><h3>{f.q}</h3><p>{f.a}</p></div>)}</section>}
        <nav aria-label="Read next"><h2>Read next</h2><ul className="rows">{g.related.map(s => guide(s)).filter(o => !!o).map(o => <li key={o.slug}><Link href={`/guides/${o.slug}`}>{o.title}</Link></li>)}<li><Link href="/guides">All guides</Link></li></ul></nav>
      </article></main>
      <Footer />
    </>
  );
}

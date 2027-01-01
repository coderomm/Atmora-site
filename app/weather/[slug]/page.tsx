import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clip } from "@/components/Clip";
import { Footer } from "@/components/Footer";
import { Apple, SeasonIcon } from "@/components/Icons";
import { Schema } from "@/components/Schema";
import { SetSky } from "@/components/SetSky";
import { weatherSchema } from "@/lib/schema";
import { ON_SALE, PLANS } from "@/lib/plans";
import { NAME } from "@/lib/site";
import { guide } from "@/lib/guides";
import { WEATHERS } from "@/lib/weathers";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => WEATHERS.map(w => ({ slug: w.slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params, w = WEATHERS.find(w => w.slug === slug); if (!w) return {};
  const images = [{ url: `/media/og-${slug}.jpg`, width: 1200, height: 630, alt: `${w.name} on a Mac desktop` }];
  return { title: w.title, description: w.description, alternates: { canonical: `/weather/${slug}` },
    openGraph: { title: w.title, description: w.description, url: `/weather/${slug}`, siteName: NAME, type: "website", locale: "en_US", images }, twitter: { card: "summary_large_image", title: w.title, description: w.description, images } };
}

export default async function Page({ params }: Props) {
  const { slug } = await params, w = WEATHERS.find(w => w.slug === slug); if (!w) notFound();
  return (
    <>
      <SetSky id={w.id} /><Schema data={weatherSchema(w)} />
      <main className="one" data-weather=".5">
        <h1>{w.title}</h1>
        <p className="lead">{w.lead}</p>
        <div className="show" data-ledge="16" data-r="28"><img src={`/media/year-${w.id}.webp`} srcSet={`/media/year-${w.id}-800.webp 800w, /media/year-${w.id}.webp 1440w`} sizes="(max-width: 1100px) 100vw, 1040px" width={1440} height={786} fetchPriority="high" alt={`${w.name} on a Mac desktop with Tumblesky`} /><Clip src={`/media/year-${w.id}.mp4`} /></div>
        <div className="two">
          <section><h2>What it does</h2><ul>{w.does.map(t => <li key={t}>{t}</li>)}</ul></section>
          <section><h2>Make it yours</h2><ul>{w.yours.map(t => <li key={t}>{t}</li>)}</ul></section>
        </div>
        <p className="about">{w.name} is one of nine weathers in Tumblesky, an app for macOS 14 or later that lives in your menu bar. Pay once, from ${PLANS[0].price}, and get all of them.</p>
        <p className="act"><Link className="btn" href={ON_SALE ? "/#pricing" : "/#waitlist"}><Apple />{ON_SALE ? "Get Tumblesky" : "Join the waitlist"}</Link></p>
        <nav className="others" aria-label="Good to know"><h2>Good to know</h2><ul>{w.guides.map(s => guide(s)).filter(g => !!g).map(g => <li key={g.slug}><Link href={`/guides/${g.slug}`}>{g.title}</Link></li>)}</ul></nav>
        <nav className="others" aria-label="Other weathers"><h2>Eight more to try</h2><ul>{WEATHERS.filter(o => o !== w).map(o => <li key={o.slug}><Link href={`/weather/${o.slug}`}><SeasonIcon season={o.id} />{o.name}</Link></li>)}</ul></nav>
      </main>
      <Footer />
    </>
  );
}

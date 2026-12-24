import type { Metadata } from "next";
import { Calm } from "@/components/Calm";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Apple } from "@/components/Icons";
import { Play } from "@/components/Play";
import { Pricing } from "@/components/Pricing";
import { Schema } from "@/components/Schema";
import { Year } from "@/components/Year";
import { homeSchema } from "@/lib/schema";
import { EMAIL, release } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  const latest = release();
  return (
    <>
      <Schema data={homeSchema()} />
      <main>
        <Hero /><Year /><Play /><Calm /><Pricing /><Faq />
        <section className="end" id="download" data-weather="1">
          <img src="/brand/logo.svg" alt="" width={300} height={300} />
          <h2>Let some weather in.</h2>
          <p>For macOS 14 Sonoma or later. It lives in your menu bar.</p>
          {latest ? <a className="btn light" href="/download"><Apple />Download for Mac</a> : <><a className="btn light" href="#pricing"><Apple />Get your license</a><p className="soon">The download link will appear here at launch.</p></>}
          <p className="soon" id="contact">Questions or feedback? Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. We usually reply within one business day.</p>
        </section>
      </main>
      <Footer />
    </>
  );
}

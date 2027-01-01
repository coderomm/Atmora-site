import Link from "next/link";
import { Social } from "./Social";
import { GUIDES } from "@/lib/guides";
import { MAKER } from "@/lib/maker";
import { EMAIL } from "@/lib/site";
import { WEATHERS } from "@/lib/weathers";
export function Footer() {
  return (
    <footer className="foot">
      <div className="foot-in">
        <div className="foot-top">
          <div className="foot-brand">
            <Link className="foot-logo" href="/"><img src="/brand/icon.svg" alt="" width={60} height={60} />Tumblesky</Link>
            <p>Nine kinds of weather for your Mac desktop, and all of it to play with.</p>
            <Social />
          </div>
          <nav className="foot-col" aria-label="Weathers"><h2>Weather</h2><ul>{WEATHERS.map(w => <li key={w.slug}><Link href={`/weather/${w.slug}`}>{w.name}</Link></li>)}</ul></nav>
          <nav className="foot-col foot-guides" aria-label="Guides"><h2>Guides</h2><ul>{GUIDES.filter(g => g.group === "How to").slice(0, 8).map(g => <li key={g.slug}><Link href={`/guides/${g.slug}`}>{g.short}</Link></li>)}<li><Link href="/guides">All guides</Link></li></ul></nav>
          <nav className="foot-col foot-guides" aria-label="Compare"><h2>Compare</h2><ul>{GUIDES.filter(g => g.group === "Compare").slice(0, 8).map(g => <li key={g.slug}><Link href={`/guides/${g.slug}`}>{g.short}</Link></li>)}<li><Link href="/guides#compare">All comparisons</Link></li></ul></nav>
          <nav className="foot-col" aria-label="Tumblesky"><h2>Tumblesky</h2><ul><li><Link href="/about">What is it?</Link></li><li><Link href="/#play">Play</Link></li><li><Link href="/#pricing">Pricing</Link></li><li><Link href="/install">How to install</Link></li><li><Link href="/#faq">Questions</Link></li><li><a href={`mailto:${EMAIL}`}>Contact</a></li></ul></nav>
        </div>
        <div className="foot-end"><span>© 2027 Tumblesky. Made by <a href={MAKER.url} target="_blank" rel="me noopener">{MAKER.name}</a></span><nav aria-label="Legal"><Link href="/terms">Terms</Link><Link href="/terms#refunds">Refunds</Link><Link href="/privacy">Privacy</Link></nav></div>
      </div>
      <div className="foot-word" aria-hidden>Tumblesky</div>
    </footer>
  );
}

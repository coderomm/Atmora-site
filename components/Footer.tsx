import Link from "next/link";
import { Social } from "./Social";
import { EMAIL } from "@/lib/site";
import { GUIDES } from "@/lib/guides";
import { MAKER } from "@/lib/maker";
import { WEATHERS } from "@/lib/weathers";
export function Footer() {
  return (
    <footer className="foot">
      <nav className="kinds" aria-label="Weathers"><b>Weather for your Mac</b>{WEATHERS.map(w => <Link key={w.slug} href={`/weather/${w.slug}`}>{w.name}</Link>)}</nav>
      <nav className="kinds more-kinds" aria-label="Guides"><b><Link href="/guides">Guides</Link></b>{GUIDES.map(g => <Link key={g.slug} href={`/guides/${g.slug}`}>{g.short}</Link>)}</nav>
      <div className="links"><span>© 2026 Tumblesky. Made by <a href={MAKER.url} target="_blank" rel="me noopener">{MAKER.name}</a></span><Social /><nav aria-label="Footer"><Link href="/terms">Terms</Link><Link href="/terms#refunds">Refunds</Link><Link href="/privacy">Privacy</Link><a href={`mailto:${EMAIL}`}>Contact</a></nav></div>
    </footer>
  );
}

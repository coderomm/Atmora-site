import Link from "next/link";
import { EMAIL } from "@/lib/site";
import { WEATHERS } from "@/lib/weathers";
export function Footer() {
  return (
    <footer className="foot">
      <nav className="kinds" aria-label="Weathers"><b>Weather for your Mac</b>{WEATHERS.map(w => <Link key={w.slug} href={`/weather/${w.slug}`}>{w.name}</Link>)}</nav>
      <div className="links"><span>© 2026 Tumblesky</span><nav aria-label="Footer"><Link href="/terms">Terms</Link><Link href="/terms#refunds">Refunds</Link><Link href="/privacy">Privacy</Link><a href={`mailto:${EMAIL}`}>Contact</a></nav></div>
    </footer>
  );
}

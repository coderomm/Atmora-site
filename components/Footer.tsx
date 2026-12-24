import Link from "next/link";
import { EMAIL } from "@/lib/site";
export function Footer() {
  return (
    <footer className="foot">
      <div className="links"><span>© 2026 Tumblesky</span><nav aria-label="Footer"><Link href="/terms">Terms</Link><Link href="/terms#refunds">Refunds</Link><Link href="/privacy">Privacy</Link><a href={`mailto:${EMAIL}`}>Contact</a></nav></div>
    </footer>
  );
}

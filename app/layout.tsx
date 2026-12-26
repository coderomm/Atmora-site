import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Letter } from "@/components/Letter";
import { Nav } from "@/components/Nav";
import { Bar, OfferProvider } from "@/components/Offer";
import { HIDE_BAR } from "@/lib/bar";
import { Sky } from "@/components/Sky";
import { NAME, SITE, SUMMARY } from "@/lib/site";
import "./globals.css";

const nunito = localFont({ src: "./fonts/Nunito.ttf", weight: "200 1000", variable: "--font", display: "swap" });
const title = "Tumblesky: snow, rain and fireworks for your Mac desktop";
export const metadata: Metadata = {
  metadataBase: new URL(SITE), applicationName: NAME, category: "technology",
  title: { default: title, template: `%s | ${NAME}` }, description: SUMMARY,
  openGraph: { title, description: SUMMARY, type: "website", siteName: NAME, locale: "en_US", url: "/" }, twitter: { card: "summary_large_image", title, description: SUMMARY },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  // Set these where the site is hosted, once the search consoles hand out their codes.
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION, other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined },
};
export const viewport: Viewport = { themeColor: "#2E4488" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en" data-season="winter" className={nunito.variable} suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: HIDE_BAR }} /></head><body><OfferProvider><Sky><Bar /><Nav />{children}<Letter /></Sky></OfferProvider></body></html>;
}

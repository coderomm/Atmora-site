import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Nav } from "@/components/Nav";
import { Sky } from "@/components/Sky";
import "./globals.css";

const nunito = localFont({ src: "./fonts/Nunito.ttf", weight: "200 1000", variable: "--font", display: "swap" });
const description = "Tumblesky fills your Mac desktop with snow, leaves, petals and rain that land on your windows and invite you to play.";
export const metadata: Metadata = {
  metadataBase: new URL("https://atmora.omsharma.tech"),
  title: { default: "Tumblesky: weather you can play with", template: "%s · Tumblesky" },
  description, openGraph: { title: "Tumblesky", description: "Weather you can play with, on your Mac.", type: "website", url: "/" }, twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#2E4488" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en" data-season="winter" className={nunito.variable}><body><Sky><Nav />{children}</Sky></body></html>;
}

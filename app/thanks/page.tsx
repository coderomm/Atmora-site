import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Thanks } from "@/components/Thanks";
export const metadata: Metadata = { title: "Thank you", robots: { index: false, follow: false }, referrer: "no-referrer" };
export default function Page() {
  return <><main className="paper" data-weather="1"><article className="doc thanks" data-ledge="16" data-r="30"><Thanks /></article></main><Footer /></>;
}

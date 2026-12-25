import type { MetadataRoute } from "next";
import { NAME, SUMMARY } from "@/lib/site";
export default function manifest(): MetadataRoute.Manifest {
  return { name: NAME, short_name: NAME, description: SUMMARY, start_url: "/", display: "browser", background_color: "#E6EDFA", theme_color: "#2E4488", icons: [{ src: "/brand/icon-512.png", sizes: "512x512", type: "image/png" }, { src: "/brand/icon.svg", sizes: "any", type: "image/svg+xml" }] };
}

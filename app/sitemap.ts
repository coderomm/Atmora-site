import type { MetadataRoute } from "next";
import { SITE, UPDATED } from "@/lib/site";
import { GUIDES } from "@/lib/guides";
import { WEATHERS } from "@/lib/weathers";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE, lastModified: UPDATED, images: [`${SITE}/opengraph-image.png`] },
    ...WEATHERS.map(w => ({ url: `${SITE}/weather/${w.slug}`, lastModified: UPDATED, images: [`${SITE}/media/og-${w.slug}.jpg`],
      videos: [{ title: `${w.name} in Tumblesky`, description: w.description, thumbnail_loc: `${SITE}/media/og-${w.slug}.jpg`, content_loc: `${SITE}/media/year-${w.id}.mp4`, duration: 8 }] })),
    { url: `${SITE}/about`, lastModified: UPDATED },
    { url: `${SITE}/install`, lastModified: UPDATED },
    { url: `${SITE}/guides`, lastModified: UPDATED }, ...GUIDES.map(g => ({ url: `${SITE}/guides/${g.slug}`, lastModified: g.updated })),
    { url: `${SITE}/terms`, lastModified: "2026-12-13" }, { url: `${SITE}/privacy`, lastModified: "2026-12-13" },
  ];
}

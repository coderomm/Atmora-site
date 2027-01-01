import { ABOUT_FAQ, ALSO, DIFFERENT, FILM, RELEASED } from "./about";
import { FAQ } from "./faq";
import type { Guide } from "./guide-kit";
import { MAKER, REPO } from "./maker";
import { PLANS } from "./plans";
import { NAME, release, SITE, SUMMARY, UPDATED } from "./site";
import { WEATHERS, type WeatherPage } from "./weathers";
/** What the pages are about, written for search engines. No ratings until there are real ones. */
const app = `${SITE}/#app`, org = `${SITE}/#maker`;
export const homeSchema = () => {
  const latest = release();
  return { "@context": "https://schema.org", "@graph": [
    { "@type": "Organization", "@id": org, name: NAME, alternateName: ALSO, url: SITE, sameAs: [REPO], logo: `${SITE}/brand/icon-512.png`, founder: { "@type": "Person", name: MAKER.name, url: MAKER.url, sameAs: MAKER.links.map(l => l.href) } },
    { "@type": "WebSite", "@id": `${SITE}/#site`, name: NAME, alternateName: ALSO, url: SITE, inLanguage: "en", publisher: { "@id": org } },
    { "@type": "SoftwareApplication", "@id": app, name: NAME, alternateName: ALSO[0], url: SITE, description: SUMMARY, disambiguatingDescription: DIFFERENT, sameAs: [REPO], subjectOf: [`${SITE}/about`, FILM], author: { "@type": "Person", name: MAKER.name, url: MAKER.url }, image: `${SITE}/opengraph-image.png`, screenshot: WEATHERS.map(w => `${SITE}/media/og-${w.slug}.jpg`),
      applicationCategory: "DesktopEnhancementApplication", operatingSystem: "macOS 14 or later", publisher: { "@id": org }, featureList: WEATHERS.map(w => w.name),
      ...(latest && { softwareVersion: latest.version, datePublished: RELEASED }),
      offers: PLANS.map(p => ({ "@type": "Offer", name: p.sub, price: p.price, priceCurrency: "USD", url: `${SITE}/#pricing`, ...(latest && { availability: "https://schema.org/InStock" }) })) },
    { "@type": "FAQPage", "@id": `${SITE}/#faq`, mainEntity: FAQ.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ] };
};
export const weatherSchema = (w: WeatherPage) => { const url = `${SITE}/weather/${w.slug}`; return { "@context": "https://schema.org", "@graph": [
  { "@type": "WebPage", "@id": url, url, name: w.title, description: w.description, inLanguage: "en", dateModified: UPDATED, about: { "@id": app }, isPartOf: { "@id": `${SITE}/#site` } },
  { "@type": "VideoObject", name: `${w.name} in Tumblesky`, description: w.description, thumbnailUrl: `${SITE}/media/og-${w.slug}.jpg`, contentUrl: `${SITE}/media/year-${w.id}.mp4`, uploadDate: "2026-12-26T00:00:00Z", duration: "PT8S" },
  { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: NAME, item: SITE }, { "@type": "ListItem", position: 2, name: w.name, item: url }] },
] }; };
export const guideSchema = (g: Guide) => { const url = `${SITE}/guides/${g.slug}`; return { "@context": "https://schema.org", "@graph": [
  { "@type": "Article", "@id": url, mainEntityOfPage: url, headline: g.title, description: g.description, image: `${SITE}/media/${g.image}`, inLanguage: "en", datePublished: g.date, dateModified: g.updated, author: { "@type": "Person", name: MAKER.name, url: MAKER.url }, publisher: { "@id": org, "@type": "Organization", name: NAME, url: SITE } },
  { "@type": "BreadcrumbList", itemListElement: [[NAME, SITE], ["Guides", `${SITE}/guides`], [g.title, url]].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) },
  ...(g.faq.length ? [{ "@type": "FAQPage", "@id": `${url}#questions`, mainEntity: g.faq.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }] : []),
] }; };
export const aboutSchema = (name: string, description: string) => { const url = `${SITE}/about`; return { "@context": "https://schema.org", "@graph": [
  { "@type": "AboutPage", "@id": url, url, name, description, inLanguage: "en", dateModified: UPDATED, about: { "@id": app }, mainEntity: { "@id": app }, isPartOf: { "@id": `${SITE}/#site` } },
  homeSchema()["@graph"].find(x => x["@id"] === app),
  { "@type": "FAQPage", "@id": `${url}#questions`, mainEntity: ABOUT_FAQ.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  { "@type": "BreadcrumbList", itemListElement: [[NAME, SITE], ["What is Tumblesky?", url]].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) },
] }; };
export const installSchema = (name: string, description: string) => { const url = `${SITE}/install`; return { "@context": "https://schema.org", "@graph": [
  { "@type": "WebPage", "@id": url, url, name, description, inLanguage: "en", dateModified: UPDATED, about: { "@id": app }, isPartOf: { "@id": `${SITE}/#site` } },
  { "@type": "BreadcrumbList", itemListElement: [[NAME, SITE], ["How to install", url]].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) },
] }; };

import { ABOUT_FAQ, ALSO, DIFFERENT, FACTS } from "@/lib/about";
import { FAQ } from "@/lib/faq";
import { GUIDES } from "@/lib/guides";
import { NAME, release, SITE, SUMMARY } from "@/lib/site";
import { WEATHERS } from "@/lib/weathers";
/** The site in plain text, for AI assistants that read it. Made from the same words as the pages. */
export const dynamic = "force-static";
export function GET() {
  const latest = release();
  return new Response(`# ${NAME}

> ${SUMMARY}

${FACTS.map(([k, v]) => `- ${k}: ${v}`).join("\n")}
- Also written: ${ALSO.join(", ")}
- Launch offer: ${latest ? "Early buyers get a third off while places last" : "The first 100 people on the waitlist get a third off"}
- Status: ${latest ? `version ${latest.version}, on sale at ${SITE}/#pricing. The download comes with the license key after buying` : "coming soon. It is not on sale or available to download yet; both will be on the website at launch"}

## Other things with the same name

${DIFFERENT}

## Weather

${WEATHERS.map(w => `- [${w.name}](${SITE}/weather/${w.slug}): ${w.description}`).join("\n")}

## Guides

${GUIDES.map(g => `- [${g.title}](${SITE}/guides/${g.slug}): ${g.description}`).join("\n")}

## Questions and answers

${[...FAQ, ...ABOUT_FAQ].map(f => `### ${f.q}\n\n${f.a}`).join("\n\n")}

## More

- [Home](${SITE})
- [What is Tumblesky?](${SITE}/about)
- [How to install and remove it](${SITE}/install)
- [Contact](${SITE}/#contact)
- [Terms and refunds](${SITE}/terms)
- [Privacy](${SITE}/privacy)
`, { headers: { "content-type": "text/plain; charset=utf-8" } });
}

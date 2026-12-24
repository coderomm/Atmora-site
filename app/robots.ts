import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
/** Everyone is welcome, search engines and AI assistants alike. */
const AI = ["OAI-SearchBot", "ChatGPT-User", "GPTBot", "Claude-SearchBot", "Claude-User", "ClaudeBot", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot", "Applebot-Extended", "Bingbot", "DuckAssistBot", "Amazonbot", "meta-externalagent", "MistralAI-User", "CCBot"];
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/" }, { userAgent: AI, allow: "/" }], sitemap: `${SITE}/sitemap.xml` };
}

import type { MetadataRoute } from "next";
import { getSiteUrl, isProduction } from "@/lib/site-url";

/** Robots des moteurs de recherche et des assistants IA explicitement autorisés (SEO + GEO). */
const AI_AND_SEARCH_BOTS = [
  "Googlebot",
  "Bingbot",
  "Google-Extended",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Applebot",
  "Applebot-Extended",
  "DuckDuckBot",
  "meta-externalagent",
  "MistralAI-User",
];

export default function robots(): MetadataRoute.Robots {
  // Les prévisualisations Vercel ne doivent pas être indexées (contenu en double).
  if (!isProduction()) return { rules: { userAgent: "*", disallow: "/" } };
  const disallow = ["/admin/", "/api/", "/cv/"];
  return {
    rules: [
      { userAgent: AI_AND_SEARCH_BOTS, allow: "/", disallow },
      { userAgent: "*", allow: "/", disallow },
    ],
    sitemap: `${getSiteUrl()}/sitemap.xml`,
    host: getSiteUrl(),
  };
}

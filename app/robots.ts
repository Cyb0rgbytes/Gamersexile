import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

/* Crawlers that collect pages to train AI models. Members' clips, names and
 * team pages are not offered for training (see the Terms). Search engines
 * and AI search previews that link back are still allowed. */
const AI_TRAINING_BOTS = [
  "GPTBot",
  "ClaudeBot",
  "anthropic-ai",
  "CCBot",
  "Google-Extended",
  "Applebot-Extended",
  "Bytespider",
  "Meta-ExternalAgent",
  "cohere-training-data-crawler",
  "Diffbot",
  "omgili",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/", "/*/admin/"] },
      { userAgent: AI_TRAINING_BOTS, disallow: "/" },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}

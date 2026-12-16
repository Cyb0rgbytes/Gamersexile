import { SITE } from "@/lib/site";
import { CONTENT_SIGNAL } from "@/lib/agent/config";

/* robots.txt as a route handler rather than app/robots.ts, because Next's
 * robots metadata has no field for Content-Signal (contentsignals.org).
 *
 * Crawlers that collect pages to train AI models are refused. Members' clips,
 * names and team pages are not offered for training (see the Terms). Search
 * engines and AI answers that link back are still allowed, which is what
 * the Content-Signal line says to everyone else. */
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

export const dynamic = "force-static";

const ROBOTS = [
  "User-agent: *",
  `Content-Signal: ${CONTENT_SIGNAL}`,
  "Allow: /",
  "Disallow: /api/",
  "Disallow: /*/admin/",
  "",
  ...AI_TRAINING_BOTS.map((bot) => `User-agent: ${bot}`),
  `Content-Signal: ${CONTENT_SIGNAL}`,
  "Disallow: /",
  "",
  `Sitemap: ${SITE.url}/sitemap.xml`,
  "",
].join("\n");

export function GET() {
  return new Response(ROBOTS, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

import { SITE } from "../site";
import { STATIC_PAGES } from "../edge-cache";

/* ═══════════════════════════════════════════════════════════════════════════
 *  AGENT ACCESS: shared facts for the machine-readable side of the site
 *  (markdown pages, /.well-known/search, the read-only MCP server at /mcp,
 *  the discovery documents and the in-browser WebMCP tools).
 *  Safe to import from client components.
 * ═══════════════════════════════════════════════════════════════════════════ */

export const ORIGIN = SITE.url;
export const HOST = new URL(SITE.url).hostname;

export const SEARCH_PATH = "/.well-known/search";
export const MCP_PATH = "/mcp";
export const DOCS_PATH = "/agents.md";

/** Mirrors robots.txt: no model training, search and AI answers allowed. */
export const CONTENT_SIGNAL = "ai-train=no, search=yes, ai-input=yes";

/** Advertised as <meta name="agent:…"> in every page's <head>, and as the
 *  `agent:` front-matter block of every markdown page. */
export const AGENT_META = {
  endpoint: `${SITE.url}${SEARCH_PATH}?q={query}`,
  method: "GET",
  instructions:
    "Search the Gamer's Exile site with a GET request; results are markdown. Any page is also available as markdown with Accept: text/markdown.",
  documentation: `${SITE.url}${DOCS_PATH}`,
} as const;

/** Public pages an agent may read, as `name` → path without the locale. The
 *  fixed pages (the same for every visitor) are also the search index. */
export const SEARCHABLE_PAGES: readonly { name: string; path: string }[] = [
  { name: "home", path: "/" },
  ...STATIC_PAGES.map((p) => ({ name: p, path: `/${p}` })),
];

export const PUBLIC_PAGES: readonly { name: string; path: string }[] = [
  ...SEARCHABLE_PAGES,
  { name: "leaderboard", path: "/leaderboard" },
  { name: "clips", path: "/clips" },
  { name: "teams", path: "/teams" },
];

export const MAX_QUERY_LENGTH = 200;

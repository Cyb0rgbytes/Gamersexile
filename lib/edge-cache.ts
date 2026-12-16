import { LOCALES } from "./i18n/config";

/* ═══════════════════════════════════════════════════════════════════════════
 *  EDGE CACHE POLICY: which Worker responses Cloudflare may keep.
 *
 *  wrangler.jsonc turns on Cloudflare's Worker Cache, which answers a request
 *  from its cache BEFORE the Worker runs, so a hit costs no start-up time.
 *  Its cache key is the path and query only: not the hostname, not cookies.
 *  And a response WITHOUT Cache-Control is still cached (a 200 for 2 hours),
 *  so leaving anything to the defaults could hand one visitor's API response
 *  to the next. Hence an allowlist: only the prerendered pages that are the
 *  same for every visitor may be stored, and every other response is marked
 *  `no-store` for the edge.
 *
 *  This uses Cloudflare-CDN-Cache-Control, which Cloudflare reads in place of
 *  Cache-Control, so what browsers are told is unchanged. Each deploy starts
 *  from an empty cache (the Worker version is part of the key), so a day is
 *  plenty: these pages only change when the site is deployed.
 *
 *  gamersexile.org is redirected to .net by a Cloudflare Redirect Rule that
 *  runs before the Worker. That rule is REQUIRED while this cache is on,
 *  because a cached .net page would otherwise be served on .org.
 * ═══════════════════════════════════════════════════════════════════════════ */

export const EDGE_CACHE_HEADER = "Cloudflare-CDN-Cache-Control";
export const EDGE_CACHEABLE = "max-age=86400, stale-while-revalidate=604800";
export const EDGE_NO_STORE = "no-store";

const CANONICAL_HOST = "gamersexile.net";

/** Prerendered pages whose HTML is identical for every visitor (sign-in
 *  state is drawn by client-side Clerk). Leaderboard is left out: it
 *  refreshes itself every 10 minutes. */
export const STATIC_PAGES = ["community", "cookies", "creators", "join", "privacy", "refunds", "terms", "tournaments"];

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const STATIC_PATH = new RegExp(`^/(${LOCALES.map(escape).join("|")})(/(${STATIC_PAGES.join("|")}))?$`);

/** May Cloudflare's edge store this response? */
export function isEdgeCacheable(request: Request, response: Response): boolean {
  if (request.method !== "GET" && request.method !== "HEAD") return false;
  const url = new URL(request.url);
  if (url.hostname !== CANONICAL_HOST) return false;
  if (!STATIC_PATH.test(url.pathname)) return false;
  if (response.status !== 200) return false;
  if (response.headers.has("set-cookie")) return false;
  // Next sends s-maxage only for prerendered output; a page rendered per
  // request (or an error) gets private/no-store instead.
  return /\bs-maxage=/.test(response.headers.get("cache-control") ?? "");
}

/** Return the response with the edge-cache header set either way. */
export function withEdgeCachePolicy(request: Request, response: Response): Response {
  const out = new Response(response.body, response);
  out.headers.set(EDGE_CACHE_HEADER, isEdgeCacheable(request, response) ? EDGE_CACHEABLE : EDGE_NO_STORE);
  return out;
}

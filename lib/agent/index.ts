import { withEdgeCachePolicy } from "../edge-cache";
import { DEFAULT_LOCALE, isLocale } from "../i18n/config";
import { AGENT_META, CONTENT_SIGNAL, DOCS_PATH, MAX_QUERY_LENGTH, MCP_PATH, ORIGIN, SEARCH_PATH } from "./config";
import { markdown, reply } from "./http";
import { estimateTokens, htmlToMarkdown, wantsMarkdown } from "./markdown";
import { handleMcp } from "./mcp";
import { rank, resultsMarkdown, siteIndex, type Render } from "./search";
import { AI_CATALOG_PATH, API_CATALOG_PATH, OPENAPI_PATH, wellKnown } from "./well-known";

/* ═══════════════════════════════════════════════════════════════════════════
 *  AGENT ENTRY POINT, called by custom-worker.ts before OpenNext. It answers
 *  the agent paths (/.well-known/*, /mcp, /agents.md) and turns a page into
 *  markdown when the request prefers it. Everything else returns null and
 *  goes to Next as before, with withAgentHeaders() added to the result.
 * ═══════════════════════════════════════════════════════════════════════════ */

/** RFC 8288 Link header on every page: where agents find the machine-readable side. */
export const AGENT_LINKS = [
  `<${API_CATALOG_PATH}>; rel="api-catalog"`,
  `<${OPENAPI_PATH}>; rel="service-desc"`,
  `<${DOCS_PATH}>; rel="service-doc"`,
  `<${AI_CATALOG_PATH}>; rel="describedby"`,
].join(", ");

const isAgentPath = (path: string) => path.startsWith("/.well-known/") || path === MCP_PATH || path === DOCS_PATH;

/** A page route (not an API, asset, Next or Clerk path)? */
const isPagePath = (path: string) =>
  !/^\/(?:api|_next|__clerk|\.well-known)(?:\/|$)/.test(path) && !/\.[\w]+$/.test(path) && path !== MCP_PATH;

function appendVary(headers: Headers, value: string) {
  const vary = headers.get("vary");
  if (!vary) headers.set("vary", value);
  else if (!vary.split(",").some((v) => v.trim().toLowerCase() === value.toLowerCase())) headers.set("vary", `${vary}, ${value}`);
}

/** Link header on the home redirect and every HTML page; `Vary: Accept` on
 *  HTML, because the same URL also serves markdown and the edge cache must
 *  keep the two apart. */
export function withAgentHeaders(request: Request, response: Response): Response {
  const path = new URL(request.url).pathname;
  const html = (response.headers.get("content-type") ?? "").startsWith("text/html");
  if (!html && path !== "/") return response;
  const out = new Response(response.body, response);
  // OpenNext can route a request through this Worker twice (its self-reference).
  if (!out.headers.get("link")?.includes('rel="api-catalog"')) out.headers.append("Link", AGENT_LINKS);
  if (html) appendVary(out.headers, "Accept");
  return out;
}

function frontMatter(fields: Record<string, string>): string {
  const lines = Object.entries(fields).map(([k, v]) => `${k}: ${JSON.stringify(v)}`);
  const agent = Object.entries(AGENT_META).map(([k, v]) => `  ${k}: ${JSON.stringify(v)}`);
  return ["---", ...lines, "agent:", ...agent, "---", ""].join("\n");
}

/** The page rendered as usual, then converted. Status, cookies and caching
 *  headers carry over, so the edge-cache decision is the same as for HTML. */
async function markdownPage(request: Request, render: Render): Promise<Response> {
  const headers = new Headers(request.headers);
  headers.set("accept", "text/html");
  const res = await render(new Request(request.url, { method: "GET", headers }));
  if (!(res.headers.get("content-type") ?? "").startsWith("text/html")) {
    return withEdgeCachePolicy(request, withAgentHeaders(request, res));
  }
  const path = new URL(request.url).pathname;
  const page = htmlToMarkdown(await res.text(), ORIGIN + path);
  const body = frontMatter({ title: page.title, description: page.description, url: page.canonical, lang: page.lang }) + "\n" + page.body + "\n";

  const out = new Response(request.method === "HEAD" ? null : body, { status: res.status, headers: res.headers });
  for (const h of ["content-length", "content-encoding", "etag", "link"]) out.headers.delete(h);
  out.headers.set("content-type", "text/markdown; charset=utf-8");
  out.headers.set("x-markdown-tokens", String(estimateTokens(body)));
  out.headers.set("content-signal", CONTENT_SIGNAL);
  out.headers.set("link", AGENT_LINKS);
  appendVary(out.headers, "Accept");
  return withEdgeCachePolicy(request, out);
}

async function searchEndpoint(request: Request, env: CloudflareEnv, render: Render): Promise<Response> {
  const url = new URL(request.url);
  const head = request.method === "HEAD";
  const q = (url.searchParams.get("q") ?? "").trim();
  const lang = url.searchParams.get("lang") ?? DEFAULT_LOCALE;
  const usage = `Usage: GET ${ORIGIN}${SEARCH_PATH}?q={query}&lang={language}. Docs: ${ORIGIN}${DOCS_PATH}`;

  if (!q) return markdown(`# Bad request\n\nThe q parameter is missing.\n\n${usage}\n`, { status: 400, head });
  if (q.length > MAX_QUERY_LENGTH) return markdown(`# Bad request\n\nThe query is longer than ${MAX_QUERY_LENGTH} characters.\n`, { status: 400, head });
  if (!isLocale(lang)) return markdown(`# Bad request\n\nUnknown lang "${lang.slice(0, 20)}".\n\n${usage}\n`, { status: 400, head });
  if (await rateLimited(request, env)) return markdown("# Too many requests\n\nTry again in a minute.\n", { status: 429, head, headers: { "Retry-After": "60" } });

  try {
    const hits = rank(await siteIndex(lang, url.origin, render), q);
    return markdown(resultsMarkdown(q, lang, hits), { cache: true, head });
  } catch {
    return markdown("# Search unavailable\n\nThe search index could not be built. Try again shortly.\n", { status: 503, head, headers: { "Retry-After": "30" } });
  }
}

async function rateLimited(request: Request, env: CloudflareEnv): Promise<boolean> {
  const ip = request.headers.get("cf-connecting-ip") ?? "unknown";
  const { success } = await env.RL_PUBLIC.limit({ key: `agent:${ip}` });
  return !success;
}

/** The agent response for this request, or null to let Next handle it. */
export async function handleAgentRequest(request: Request, env: CloudflareEnv, render: Render): Promise<Response | null> {
  const url = new URL(request.url);
  const path = url.pathname;
  const readOnly = request.method === "GET" || request.method === "HEAD";

  if (path === MCP_PATH) return handleMcp(request, { origin: url.origin, render }, () => rateLimited(request, env));

  if (isAgentPath(path)) {
    if (request.method === "OPTIONS") {
      return reply(null, "", { status: 204, headers: { "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS", "Access-Control-Max-Age": "86400" } });
    }
    if (!readOnly) return reply("Method not allowed\n", "text/plain; charset=utf-8", { status: 405, headers: { Allow: "GET, HEAD, OPTIONS" } });
    if (path === SEARCH_PATH) return searchEndpoint(request, env, render);
    return wellKnown(path, request);
  }

  if (readOnly && isPagePath(path) && !request.headers.has("rsc") && wantsMarkdown(request.headers.get("accept"))) {
    return markdownPage(request, render);
  }
  return null;
}

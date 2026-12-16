import { DEFAULT_LOCALE, LOCALES, isLocale } from "../i18n/config";
import { TOURNAMENTS } from "../tournaments";
import { SITE } from "../site";
import { DOCS_PATH, MAX_QUERY_LENGTH, ORIGIN, PUBLIC_PAGES } from "./config";
import { json, reply } from "./http";
import { htmlToMarkdown } from "./markdown";
import { rank, resultsMarkdown, siteIndex, type Render } from "./search";

/* ═══════════════════════════════════════════════════════════════════════════
 *  READ-ONLY MCP SERVER at POST /mcp (Streamable HTTP, stateless, JSON
 *  responses). No sign-in and no session: every tool reads public pages only,
 *  so it is open to any origin. Requests arrive here already rate-limited.
 * ═══════════════════════════════════════════════════════════════════════════ */

/** Newest first; an unknown version asked for in `initialize` gets the first. */
export const MCP_PROTOCOL_VERSIONS = ["2026-07-28", "2025-11-25", "2025-06-18", "2025-03-26"] as const;

export const MCP_SERVER_INFO = {
  name: "gamers-exile",
  title: "Gamer's Exile",
  version: "1.0.0",
} as const;

const MAX_BODY_BYTES = 64 * 1024;

const langSchema = {
  type: "string",
  enum: [...LOCALES],
  default: DEFAULT_LOCALE,
  description: "Site language. Defaults to English (en).",
} as const;

export const MCP_TOOLS = [
  {
    name: "search_site",
    title: "Search the site",
    description:
      "Full-text search across Gamer's Exile's public pages (home, community, tournaments, creators, join, and the legal pages). Returns markdown results with page URLs and snippets.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", minLength: 1, maxLength: MAX_QUERY_LENGTH, description: "Words to search for." },
        lang: langSchema,
      },
      required: ["query"],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: "get_page",
    title: "Read a page",
    description: "The content of one public Gamer's Exile page, as markdown.",
    inputSchema: {
      type: "object",
      properties: {
        page: { type: "string", enum: PUBLIC_PAGES.map((p) => p.name), description: "Which page to read." },
        lang: langSchema,
      },
      required: ["page"],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: "list_tournaments",
    title: "List tournaments",
    description: "Announced Gamer's Exile tournaments with game, start time (UTC), format, region and status.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
] as const;

type ToolName = (typeof MCP_TOOLS)[number]["name"];

interface Ctx {
  origin: string;
  render: Render;
}

class ToolInputError extends Error {}

function langOf(args: Record<string, unknown>): string {
  const lang = args.lang ?? DEFAULT_LOCALE;
  if (typeof lang !== "string" || !isLocale(lang)) throw new ToolInputError(`lang must be one of: ${LOCALES.join(", ")}`);
  return lang;
}

/** A public page as markdown, rendered by the Worker itself. */
export async function pageMarkdown(name: string, lang: string, ctx: Ctx): Promise<string> {
  const page = PUBLIC_PAGES.find((p) => p.name === name);
  if (!page) throw new ToolInputError(`page must be one of: ${PUBLIC_PAGES.map((p) => p.name).join(", ")}`);
  const path = page.path === "/" ? `/${lang}` : `/${lang}${page.path}`;
  const res = await ctx.render(new Request(ctx.origin + path, { headers: { accept: "text/html" } }));
  if (res.status !== 200) throw new Error(`The page returned HTTP ${res.status}.`);
  const md = htmlToMarkdown(await res.text(), ORIGIN + path);
  return `# ${md.title}\n\nURL: ${md.canonical}\n\n${md.body}\n`;
}

function tournamentsMarkdown(): string {
  if (TOURNAMENTS.length === 0) {
    return `No tournaments are announced yet. New events are announced first in the Discord: ${SITE.discord}\n`;
  }
  return TOURNAMENTS.map((t) =>
    [
      `## ${t.title}`,
      `- Game: ${t.game}`,
      `- Status: ${t.status}`,
      `- Starts (UTC): ${t.startsAt}`,
      `- Format: ${t.format}`,
      `- Teams: ${t.teamCount}`,
      `- Region: ${t.region}`,
      t.prizePool ? `- Prize pool: ${t.prizePool}` : null,
      t.result ? `- Result: ${t.result.champion} beat ${t.result.runnerUp}` : null,
    ]
      .filter(Boolean)
      .join("\n"),
  ).join("\n\n") + `\n\nDetails: ${ORIGIN}/en/tournaments\n`;
}

async function callTool(name: ToolName, args: Record<string, unknown>, ctx: Ctx): Promise<string> {
  switch (name) {
    case "search_site": {
      const query = typeof args.query === "string" ? args.query.trim() : "";
      if (!query || query.length > MAX_QUERY_LENGTH) throw new ToolInputError(`query must be 1–${MAX_QUERY_LENGTH} characters`);
      const lang = langOf(args);
      return resultsMarkdown(query, lang, rank(await siteIndex(lang, ctx.origin, ctx.render), query));
    }
    case "get_page":
      return pageMarkdown(String(args.page ?? ""), langOf(args), ctx);
    case "list_tournaments":
      return tournamentsMarkdown();
  }
}

type Id = string | number | null;
const rpcResult = (id: Id, result: unknown) => ({ jsonrpc: "2.0", id, result });
const rpcError = (id: Id, code: number, message: string) => ({ jsonrpc: "2.0", id, error: { code, message } });

const MCP_HEADERS = {
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, MCP-Protocol-Version, Mcp-Session-Id, Last-Event-ID",
  "Access-Control-Expose-Headers": "MCP-Protocol-Version",
};

const rpcReply = (body: unknown, status = 200) => json(body, { status, headers: MCP_HEADERS });

export async function handleMcp(request: Request, ctx: Ctx, rateLimited: () => Promise<boolean>): Promise<Response> {
  if (request.method === "OPTIONS") return reply(null, "", { status: 204, headers: { ...MCP_HEADERS, "Access-Control-Max-Age": "86400" } });
  if (request.method !== "POST") {
    return reply(`This MCP server speaks Streamable HTTP: send JSON-RPC with POST. Docs: ${ORIGIN}${DOCS_PATH}\n`, "text/plain; charset=utf-8", {
      status: 405,
      headers: { ...MCP_HEADERS, Allow: "POST, OPTIONS" },
    });
  }

  const version = request.headers.get("mcp-protocol-version");
  if (version && !(MCP_PROTOCOL_VERSIONS as readonly string[]).includes(version)) {
    return rpcReply(rpcError(null, -32600, `Unsupported MCP-Protocol-Version. Supported: ${MCP_PROTOCOL_VERSIONS.join(", ")}`), 400);
  }
  if (!(request.headers.get("content-type") ?? "").toLowerCase().includes("application/json")) {
    return rpcReply(rpcError(null, -32700, "Content-Type must be application/json"), 415);
  }
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY_BYTES) {
    return rpcReply(rpcError(null, -32600, "Request too large"), 413);
  }
  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return rpcReply(rpcError(null, -32600, "Request too large"), 413);

  let msg: unknown;
  try {
    msg = JSON.parse(raw);
  } catch {
    return rpcReply(rpcError(null, -32700, "Parse error"), 400);
  }
  if (Array.isArray(msg)) return rpcReply(rpcError(null, -32600, "Batch requests are not supported"), 400);
  if (typeof msg !== "object" || msg === null) return rpcReply(rpcError(null, -32600, "Invalid request"), 400);

  const { jsonrpc, id, method, params } = msg as { jsonrpc?: unknown; id?: unknown; method?: unknown; params?: unknown };
  const validId = typeof id === "string" || typeof id === "number";

  // A response or a notification from the client: accepted, nothing to say.
  if (method === undefined && validId) return reply(null, "", { status: 202, headers: MCP_HEADERS });
  if (jsonrpc !== "2.0" || typeof method !== "string") return rpcReply(rpcError(validId ? id : null, -32600, "Invalid request"), 400);
  if (id === undefined) return reply(null, "", { status: 202, headers: MCP_HEADERS });
  if (!validId) return rpcReply(rpcError(null, -32600, "id must be a string or number"), 400);

  const p = (typeof params === "object" && params !== null ? params : {}) as Record<string, unknown>;

  switch (method) {
    case "initialize": {
      const asked = p.protocolVersion;
      const protocolVersion = (MCP_PROTOCOL_VERSIONS as readonly unknown[]).includes(asked) ? (asked as string) : MCP_PROTOCOL_VERSIONS[0];
      return rpcReply(
        rpcResult(id, {
          protocolVersion,
          capabilities: { tools: { listChanged: false } },
          serverInfo: MCP_SERVER_INFO,
          instructions: `Read-only access to Gamer's Exile's public pages: search them, read one as markdown, or list tournaments. Docs: ${ORIGIN}${DOCS_PATH}`,
        }),
      );
    }
    case "ping":
      return rpcReply(rpcResult(id, {}));
    case "tools/list":
      return rpcReply(rpcResult(id, { tools: MCP_TOOLS }));
    case "tools/call": {
      const tool = MCP_TOOLS.find((t) => t.name === p.name);
      if (!tool) return rpcReply(rpcError(id, -32602, `Unknown tool: ${String(p.name)}`));
      const args = (typeof p.arguments === "object" && p.arguments !== null ? p.arguments : {}) as Record<string, unknown>;
      if (await rateLimited()) return rpcReply(rpcError(id, -32000, "Rate limited: try again in a minute"), 429);
      try {
        const text = await callTool(tool.name, args, ctx);
        return rpcReply(rpcResult(id, { content: [{ type: "text", text }], isError: false }));
      } catch (e) {
        // Bad arguments come back as a tool result, so the model can correct them.
        const text = e instanceof ToolInputError ? `Invalid arguments: ${e.message}` : `Tool failed: ${(e as Error).message}`;
        return rpcReply(rpcResult(id, { content: [{ type: "text", text }], isError: true }));
      }
    }
    default:
      return rpcReply(rpcError(id, -32601, `Method not found: ${method}`));
  }
}

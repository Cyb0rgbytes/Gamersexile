import { LOCALES } from "../i18n/config";
import { SITE } from "../site";
import { CONTENT_SIGNAL, DOCS_PATH, HOST, MAX_QUERY_LENGTH, MCP_PATH, ORIGIN, PUBLIC_PAGES, SEARCH_PATH } from "./config";
import { json, markdown } from "./http";
import { MCP_PROTOCOL_VERSIONS, MCP_SERVER_INFO, MCP_TOOLS } from "./mcp";

/* ═══════════════════════════════════════════════════════════════════════════
 *  DISCOVERY DOCUMENTS under /.well-known/ (plus /agents.md). Each one only
 *  describes what the site really serves: markdown pages, the search
 *  endpoint and the read-only MCP server. There is no OAuth server and no
 *  token-protected API, so the OAuth discovery paths answer 404.
 * ═══════════════════════════════════════════════════════════════════════════ */

const u = (path: string) => ORIGIN + path;

export const API_CATALOG_PATH = "/.well-known/api-catalog";
export const OPENAPI_PATH = "/.well-known/openapi.json";
export const HEALTH_PATH = "/.well-known/health";
export const MCP_CARD_PATH = "/.well-known/mcp/server-card.json";
export const SKILLS_INDEX_PATH = "/.well-known/agent-skills/index.json";
export const SKILL_PATH = "/.well-known/agent-skills/gamers-exile/SKILL.md";
export const AI_CATALOG_PATH = "/.well-known/ai-catalog.json";

const OPENAPI_TYPE = "application/vnd.oai.openapi+json;version=3.1";

const SKILL_DESCRIPTION =
  "Find and read public information about Gamer's Exile (gamersexile.net), a gaming and esports community: tournaments, creators, community rules, how to join, and its legal pages.";

const AGENTS_MD = `# Gamer's Exile for agents

Gamer's Exile (${ORIGIN}) is a global community for gamers, streamers and esports players. Everything below is public, read-only and needs no sign-in or API key.

## Pages as markdown

Request any page with \`Accept: text/markdown\` to get markdown instead of HTML, for example \`${ORIGIN}/en/tournaments\`. Pages live under a language prefix: ${LOCALES.join(", ")}.

## Site search

\`GET ${ORIGIN}${SEARCH_PATH}?q={query}\` returns markdown results with page URLs and snippets. Optional \`lang\` (default \`en\`). The query is limited to ${MAX_QUERY_LENGTH} characters. OpenAPI description: ${u(OPENAPI_PATH)}

## MCP server

Streamable HTTP endpoint: \`${ORIGIN}${MCP_PATH}\` (POST, JSON-RPC, no authentication). Tools:

${MCP_TOOLS.map((t) => `- \`${t.name}\`: ${t.description}`).join("\n")}

Server card: ${u(MCP_CARD_PATH)}

## Limits

Search and tool calls are rate-limited per IP address. Please cache results; pages change only when the site is redeployed.

## Content use

\`Content-Signal: ${CONTENT_SIGNAL}\`. Search indexing and AI answers that link back are welcome. Do not use the content to train models. See ${ORIGIN}/robots.txt and ${ORIGIN}/en/terms.

## Discovery

- API catalog: ${u(API_CATALOG_PATH)}
- Agent catalog: ${u(AI_CATALOG_PATH)}
- Agent skills: ${u(SKILLS_INDEX_PATH)}
- Contact: ${SITE.email}
`;

const SKILL_MD = `---
name: gamers-exile
description: ${SKILL_DESCRIPTION}
---

# Gamer's Exile

Use this skill to answer questions about Gamer's Exile, a gaming and esports community at ${ORIGIN}.

1. Search first: \`GET ${ORIGIN}${SEARCH_PATH}?q=<words>\` (optional \`&lang=\`, one of ${LOCALES.join(", ")}). Results are markdown with page URLs.
2. Read a page as markdown by requesting its URL with the header \`Accept: text/markdown\`.
3. Or connect to the read-only MCP server at \`${ORIGIN}${MCP_PATH}\` (tools: ${MCP_TOOLS.map((t) => t.name).join(", ")}).

Public pages: ${PUBLIC_PAGES.map((p) => `\`/{lang}${p.path === "/" ? "" : p.path}\``).join(", ")}.

Tournaments, creator programs and events are announced first in the Discord: ${SITE.discord}. Do not invent dates, prize pools or member counts; quote the site.

Full documentation: ${ORIGIN}${DOCS_PATH}
`;

async function sha256(text: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

const linkSet = (anchor: string, desc: { href: string; type: string }) => ({
  anchor,
  "service-desc": [desc],
  "service-doc": [{ href: u(DOCS_PATH), type: "text/markdown" }],
  status: [{ href: u(HEALTH_PATH), type: "application/health+json" }],
});

const API_CATALOG = {
  linkset: [
    linkSet(u(SEARCH_PATH), { href: u(OPENAPI_PATH), type: OPENAPI_TYPE }),
    linkSet(u(MCP_PATH), { href: u(MCP_CARD_PATH), type: "application/json" }),
  ],
};

const OPENAPI = {
  openapi: "3.1.0",
  info: {
    title: "Gamer's Exile site search",
    version: "1.0.0",
    description: "Full-text search over Gamer's Exile's public pages, for agents. Read-only, no authentication.",
    contact: { email: SITE.email, url: ORIGIN },
  },
  servers: [{ url: ORIGIN }],
  paths: {
    [SEARCH_PATH]: {
      get: {
        operationId: "searchSite",
        summary: "Search the site",
        parameters: [
          { name: "q", in: "query", required: true, schema: { type: "string", minLength: 1, maxLength: MAX_QUERY_LENGTH }, description: "Words to search for." },
          { name: "lang", in: "query", required: false, schema: { type: "string", enum: [...LOCALES], default: "en" }, description: "Site language." },
        ],
        responses: {
          "200": { description: 'Markdown results; the body starts with "# Search results for:".', content: { "text/markdown": { schema: { type: "string" } } } },
          "400": { description: "Missing, too long or invalid parameter.", content: { "text/markdown": { schema: { type: "string" } } } },
          "429": { description: "Rate limited; try again in a minute.", content: { "text/markdown": { schema: { type: "string" } } } },
        },
      },
    },
  },
};

const MCP_CARD = {
  version: "1.0",
  protocolVersion: MCP_PROTOCOL_VERSIONS[0],
  serverInfo: MCP_SERVER_INFO,
  description: "Read-only access to Gamer's Exile's public pages: site search, pages as markdown, and the tournament list.",
  documentationUrl: u(DOCS_PATH),
  transport: { type: "streamable-http", endpoint: u(MCP_PATH) },
  remotes: [{ type: "streamable-http", url: u(MCP_PATH), supportedProtocolVersions: [...MCP_PROTOCOL_VERSIONS] }],
  authentication: { required: false },
  capabilities: { tools: { listChanged: false } },
  tools: MCP_TOOLS.map(({ name, title, description, inputSchema, annotations }) => ({ name, title, description, inputSchema, annotations })),
};

const AI_CATALOG = {
  specVersion: "0.9",
  host: {
    displayName: SITE.name,
    identifier: ORIGIN,
    documentationUrl: u(DOCS_PATH),
    logoUrl: u("/brand/icon-512.png"),
  },
  entries: [
    {
      identifier: `urn:air:${HOST}:mcp:site`,
      displayName: "Gamer's Exile MCP server",
      type: "application/mcp-server-card+json",
      url: u(MCP_CARD_PATH),
      description: MCP_CARD.description,
      representativeQueries: [
        "What tournaments are coming up at Gamer's Exile?",
        "How do I join the Gamer's Exile gaming community?",
        "What are the Gamer's Exile community rules?",
      ],
    },
    {
      identifier: `urn:air:${HOST}:api:search`,
      displayName: "Gamer's Exile site search",
      type: OPENAPI_TYPE,
      url: u(OPENAPI_PATH),
      description: OPENAPI.info.description,
      representativeQueries: [
        "Search Gamer's Exile for creator programs",
        "Find the Gamer's Exile privacy policy",
        "Which games does Gamer's Exile play?",
      ],
    },
    {
      identifier: `urn:air:${HOST}:skills:index`,
      displayName: "Gamer's Exile agent skills",
      type: "application/agent-skills+json",
      url: u(SKILLS_INDEX_PATH),
      description: SKILL_DESCRIPTION,
      representativeQueries: [
        "How can an agent read Gamer's Exile pages as markdown?",
        "Gamer's Exile esports community information",
      ],
    },
  ],
};

const POPPY = {
  protocol_version: "1.0",
  organization: { name: SITE.name, domain: HOST },
  web: {},
};

/** The discovery document at `path`, or a 404 for any other /.well-known path. */
export async function wellKnown(path: string, request: Request): Promise<Response | null> {
  const head = request.method === "HEAD";
  const cached = { cache: true, head };

  switch (path) {
    case API_CATALOG_PATH:
      return json(API_CATALOG, {
        ...cached,
        type: 'application/linkset+json; profile="https://www.rfc-editor.org/info/rfc9727"',
        headers: { Link: `<${u(API_CATALOG_PATH)}>; rel="api-catalog"` },
      });
    case OPENAPI_PATH:
      return json(OPENAPI, cached);
    case HEALTH_PATH:
      return json({ status: "pass" }, { head, type: "application/health+json" });
    case MCP_CARD_PATH:
      return json(MCP_CARD, cached);
    case SKILL_PATH:
      return markdown(SKILL_MD, cached);
    case SKILLS_INDEX_PATH:
      return json(
        {
          $schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json",
          skills: [
            { name: "gamers-exile", type: "skill-md", description: SKILL_DESCRIPTION, url: u(SKILL_PATH), digest: `sha256:${await sha256(SKILL_MD)}` },
          ],
        },
        cached,
      );
    case AI_CATALOG_PATH:
    case "/.well-known/ard.json":
      return json(AI_CATALOG, cached);
    case "/.well-known/poppy.json":
      return json(POPPY, cached);
    case DOCS_PATH:
      return markdown(AGENTS_MD, cached);
  }
  if (path.startsWith("/.well-known/")) return json({ error: "not_found" }, { status: 404, head });
  return null;
}

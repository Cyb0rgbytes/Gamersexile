import { EDGE_CACHE_HEADER, EDGE_CACHEABLE, EDGE_NO_STORE } from "../edge-cache";
import { CONTENT_SIGNAL } from "./config";
import { estimateTokens } from "./markdown";

/* Responses the Worker builds itself skip next.config.ts, so the security
 * headers it would add are set here. Discovery documents are public and
 * credential-free, so any origin may read them. */
const BASE_HEADERS: Record<string, string> = {
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains; preload",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Access-Control-Allow-Origin": "*",
};

export interface ReplyOptions {
  status?: number;
  /** Store at Cloudflare's edge (same answer for everyone until next deploy). */
  cache?: boolean;
  headers?: Record<string, string>;
  head?: boolean;
}

export function reply(body: string | null, contentType: string, opts: ReplyOptions = {}): Response {
  const headers = new Headers(BASE_HEADERS);
  if (body !== null) headers.set("Content-Type", contentType);
  headers.set("Cache-Control", opts.cache ? "public, max-age=3600" : "no-store");
  headers.set(EDGE_CACHE_HEADER, opts.cache ? EDGE_CACHEABLE : EDGE_NO_STORE);
  for (const [k, v] of Object.entries(opts.headers ?? {})) headers.set(k, v);
  return new Response(opts.head ? null : body, { status: opts.status ?? 200, headers });
}

export const json = (data: unknown, opts: ReplyOptions & { type?: string } = {}) =>
  reply(JSON.stringify(data, null, 2), opts.type ?? "application/json; charset=utf-8", opts);

export const markdown = (text: string, opts: ReplyOptions = {}) =>
  reply(text, "text/markdown; charset=utf-8", {
    ...opts,
    headers: { "Content-Signal": CONTENT_SIGNAL, "x-markdown-tokens": String(estimateTokens(text)), ...opts.headers },
  });

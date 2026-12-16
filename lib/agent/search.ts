import { htmlToMarkdown } from "./markdown";
import { ORIGIN, SEARCHABLE_PAGES } from "./config";

/* ═══════════════════════════════════════════════════════════════════════════
 *  SITE SEARCH for agents (GET /.well-known/search?q=…, and the MCP
 *  search_site tool). The index is the fixed pages of one language, rendered
 *  through the Worker itself and split into sections at each heading. Those
 *  pages only change on deploy, so each Worker isolate builds an index once.
 * ═══════════════════════════════════════════════════════════════════════════ */

export interface Section {
  page: string;
  heading: string;
  url: string;
  text: string;
}

export interface Hit extends Section {
  score: number;
}

export type Render = (request: Request) => Promise<Response>;

/** Split a page's markdown into sections at h1–h3. */
export function toSections(markdown: string, url: string, page: string): Section[] {
  const sections: Section[] = [];
  let heading = page;
  let lines: string[] = [];
  const flush = () => {
    const text = lines.join("\n").trim();
    if (text || heading !== page) sections.push({ page, heading, url, text });
    lines = [];
  };
  for (const line of markdown.split("\n")) {
    const h = /^#{1,3} (.+)$/.exec(line);
    if (h) {
      flush();
      heading = h[1].trim();
    } else lines.push(line);
  }
  flush();
  return sections;
}

/** Query terms: lower-case words; a run of CJK text stays one term and is
 *  matched as a substring, so unsegmented languages still match. */
export function terms(query: string): string[] {
  return [...new Set(query.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((t) => t.length > 1 || /[^\x00-\x7f]/.test(t)))];
}

function count(haystack: string, needle: string): number {
  let n = 0;
  for (let i = haystack.indexOf(needle); i !== -1; i = haystack.indexOf(needle, i + needle.length)) n++;
  return n;
}

export function rank(sections: Section[], query: string, limit = 10): Hit[] {
  const ts = terms(query);
  if (ts.length === 0) return [];
  const hits: Hit[] = [];
  for (const s of sections) {
    const head = s.heading.toLowerCase();
    const body = s.text.toLowerCase();
    let score = 0;
    let matched = 0;
    for (const t of ts) {
      const h = count(head, t);
      const b = count(body, t);
      if (h + b > 0) matched++;
      score += h * 5 + Math.min(b, 10);
    }
    if (score > 0) hits.push({ ...s, score: score * (matched === ts.length ? 2 : 1) });
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, limit);
}

function snippet(text: string, query: string, max = 240): string {
  const flat = text.replace(/\s+/g, " ").trim();
  const lower = flat.toLowerCase();
  const at = Math.min(...terms(query).map((t) => lower.indexOf(t)).filter((i) => i >= 0), flat.length);
  const start = at >= flat.length ? 0 : Math.max(0, at - 80);
  const out = flat.slice(start, start + max);
  return (start > 0 ? "…" : "") + out + (start + max < flat.length ? "…" : "");
}

/** The markdown body. It always starts with "# Search results for:". */
export function resultsMarkdown(query: string, lang: string, hits: Hit[]): string {
  const shown = query.replace(/\s+/g, " ").replace(/"/g, "'");
  const lines = [`# Search results for: "${shown}"`, ""];
  if (hits.length === 0) {
    lines.push(`No results on ${new URL(ORIGIN).hostname} (language: ${lang}). Try fewer or different words.`);
  } else {
    lines.push(`${hits.length} result${hits.length === 1 ? "" : "s"} on ${new URL(ORIGIN).hostname} (language: ${lang}).`);
    hits.forEach((h, i) => {
      lines.push("", `## ${i + 1}. ${h.heading} — ${h.page}`, "", `URL: ${h.url}`, "", `> ${snippet(h.text || h.heading, query)}`);
    });
  }
  return lines.join("\n") + "\n";
}

const indexes = new Map<string, Promise<Section[]>>();

/** Every fixed page in `lang`, rendered at `origin` (the request's own, so
 *  this also works on a local preview) but linked at the canonical ORIGIN. */
export function siteIndex(lang: string, origin: string, render: Render): Promise<Section[]> {
  const key = `${origin}|${lang}`;
  let index = indexes.get(key);
  if (!index) {
    index = Promise.all(
      SEARCHABLE_PAGES.map(async ({ path }) => {
        const localePath = path === "/" ? `/${lang}` : `/${lang}${path}`;
        const res = await render(new Request(origin + localePath, { headers: { accept: "text/html" } }));
        if (res.status !== 200) throw new Error(`index: ${localePath} returned ${res.status}`);
        const page = htmlToMarkdown(await res.text(), ORIGIN + localePath);
        const name = page.title.split(" — ")[0] || path;
        return toSections(page.body, ORIGIN + localePath, name);
      }),
    ).then((pages) => pages.flat());
    index.catch(() => indexes.delete(key));
    indexes.set(key, index);
  }
  return index;
}

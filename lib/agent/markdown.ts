/* ═══════════════════════════════════════════════════════════════════════════
 *  HTML → MARKDOWN for agents that send `Accept: text/markdown`.
 *  Converts only <main id="main"> (the page content, without header, footer
 *  or the React payload) and drops decoration: SVG art, aria-hidden accents,
 *  scripts, buttons and forms. A small tokenizer rather than a library,
 *  because the input is always this site's own well-formed Next.js output.
 * ═══════════════════════════════════════════════════════════════════════════ */

export interface PageMarkdown {
  title: string;
  description: string;
  canonical: string;
  lang: string;
  body: string;
}

const SKIP = new Set(["script", "style", "svg", "noscript", "template", "button", "form", "nav", "iframe", "video", "audio", "canvas", "select", "textarea", "dialog"]);
const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]);
const BLOCK = new Set(["p", "div", "section", "article", "header", "footer", "aside", "main", "ul", "ol", "dl", "dt", "dd", "figure", "figcaption", "table", "thead", "tbody", "tfoot", "address", "details", "summary"]);

/* Inline elements that the design often uses as separate words (a heading
 * split into one <span> per word): a boundary counts as a word gap. */
const INLINE_GAP = new Set(["span", "small", "strong", "b", "em", "i", "time", "abbr", "label", "mark", "code", "sup", "sub", "a"]);
const NO_SPACE_BEFORE = /^[\s.,;:!?)\]}%…、。，．！？：；」』）]/;

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", mdash: "—", ndash: "–", hellip: "…", rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“", middot: "·", copy: "©", times: "×" };

export function decodeEntities(s: string): string {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e: string) => {
    if (e[0] === "#") {
      const code = e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(code) && code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : m;
    }
    return ENTITIES[e.toLowerCase()] ?? m;
  });
}

function attr(attrs: string, name: string): string | null {
  const m = new RegExp(`(?:^|\\s)${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, "i").exec(attrs);
  return m ? decodeEntities(m[1] ?? m[2] ?? m[3] ?? "") : null;
}

function hasFlag(attrs: string, name: string): boolean {
  const bare = attrs.replace(/"[^"]*"|'[^']*'/g, '""');
  return new RegExp(`(?:^|\\s)${name}(?:\\s|=|/|$)`, "i").test(bare);
}

function absolute(href: string, base: string): string | null {
  if (!href || href.startsWith("#") || /^(javascript|data):/i.test(href)) return null;
  try {
    return new URL(href, base).toString();
  } catch {
    return null;
  }
}

/** Inner HTML of the first <main> element, or "" when there is none. */
function mainHtml(html: string): string {
  const open = /<main\b[^>]*>/i.exec(html);
  if (!open) return "";
  const start = open.index + open[0].length;
  const end = html.lastIndexOf("</main>");
  return end > start ? html.slice(start, end) : html.slice(start);
}

const TOKEN = /<!--[\s\S]*?-->|<!\[CDATA\[[\s\S]*?\]\]>|<(\/?)([a-zA-Z][\w:-]*)((?:[^>"']|"[^"]*"|'[^']*')*)>|([^<]+)|</g;

/** Markdown for an HTML fragment. `base` resolves relative links. */
export function fragmentToMarkdown(fragment: string, base: string): string {
  let out = "";
  let skipTag: string | null = null;
  let skipDepth = 0;
  const lists: { ordered: boolean; n: number }[] = [];
  const links: { start: number; href: string | null }[] = [];
  let inPre = false;
  let cellsInRow = 0;
  let gap = false;

  const spaceIfGap = (next: string) => {
    if (gap && out && !/[\s([]$/.test(out) && !NO_SPACE_BEFORE.test(next)) out += " ";
    gap = false;
  };

  const block = () => {
    if (!out.endsWith("\n\n")) out = out.replace(/[ \t]+$/, "") + (out.endsWith("\n") ? "\n" : "\n\n");
  };

  for (const m of fragment.matchAll(TOKEN)) {
    const [, slash, rawName, attrs = "", text] = m;
    const name = rawName?.toLowerCase();

    if (skipTag) {
      if (name === skipTag) {
        if (slash) skipDepth--;
        else if (!attrs.trimEnd().endsWith("/")) skipDepth++;
        if (skipDepth === 0) skipTag = null;
      }
      continue;
    }

    if (text !== undefined) {
      const t = decodeEntities(text);
      if (!inPre) spaceIfGap(t);
      out += inPre ? t : t.replace(/\s+/g, " ");
      continue;
    }
    if (!name) continue; // comment, CDATA or a stray "<"
    if (INLINE_GAP.has(name) && name !== "a") gap = true;

    if (!slash) {
      const selfClosing = VOID.has(name) || attrs.trimEnd().endsWith("/");
      const hidden = attr(attrs, "aria-hidden") === "true" || hasFlag(attrs, "hidden");
      if ((SKIP.has(name) || hidden) && !selfClosing) {
        skipTag = name;
        skipDepth = 1;
        continue;
      }
    }

    if (/^h[1-6]$/.test(name)) {
      block();
      if (!slash) out += "#".repeat(Number(name[1])) + " ";
      continue;
    }

    switch (name) {
      case "br":
        out += "\n";
        break;
      case "hr":
        block();
        out += "---";
        block();
        break;
      case "ul":
      case "ol":
        if (slash) lists.pop();
        else lists.push({ ordered: name === "ol", n: 0 });
        block();
        break;
      case "li": {
        if (slash) break;
        const list = lists[lists.length - 1];
        out = out.replace(/[ \t]+$/, "");
        if (!out.endsWith("\n")) out += "\n";
        const indent = "  ".repeat(Math.max(0, lists.length - 1));
        out += indent + (list?.ordered ? `${++list.n}. ` : "- ");
        break;
      }
      case "blockquote":
        block();
        if (!slash) out += "> ";
        break;
      case "pre":
        block();
        out += "```";
        if (!slash) out += "\n";
        inPre = !slash;
        if (slash) block();
        break;
      case "tr":
        if (slash) out += " |\n";
        else {
          out = out.replace(/[ \t]+$/, "");
          if (!out.endsWith("\n")) out += "\n";
          cellsInRow = 0;
        }
        break;
      case "td":
      case "th":
        if (!slash) out += cellsInRow++ === 0 ? "| " : " | ";
        break;
      case "a":
        if (!slash) {
          spaceIfGap("x");
          links.push({ start: out.length, href: absolute(attr(attrs, "href") ?? "", base) });
        } else {
          gap = true;
          const link = links.pop();
          if (!link?.href) break;
          const inner = out.slice(link.start);
          const label = inner.replace(/\s+/g, " ").trim();
          if (!label) break;
          if (!inner.includes("\n")) {
            out = out.slice(0, link.start) + `[${label.replace(/[[\]]/g, "")}](${link.href})`;
          } else {
            // A whole card wrapped in a link: keep its content, link underneath.
            const lines = inner.split("\n").map((l) => l.trim()).filter(Boolean);
            const heading = lines.find((l) => /^#{1,6} /.test(l)) ?? lines[0] ?? link.href;
            const first = heading.replace(/^(?:#{1,6}|>|-|\d+\.)\s+/, "");
            block();
            out += `[${first.replace(/[[\]]/g, "")}](${link.href})`;
            block();
          }
        }
        break;
      case "img": {
        const alt = attr(attrs, "alt")?.trim();
        if (alt) out += alt;
        break;
      }
      default:
        if (BLOCK.has(name)) block();
    }
  }

  return out
    .split("\n")
    .map((l) => l.replace(/[ \t]+$/, ""))
    .filter((l) => !/^\s*(?:[-*]|\d+\.|#{1,6}|>)\s*$/.test(l))
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/** The page's own <title>, description, canonical and lang, plus its body. */
export function htmlToMarkdown(html: string, base: string): PageMarkdown {
  const head = html.slice(0, Math.max(0, html.indexOf("<body")) || html.length);
  const meta = (name: string) => {
    for (const m of head.matchAll(/<meta\b([^>]*)>/gi)) {
      if ((attr(m[1], "name") ?? attr(m[1], "property")) === name) return attr(m[1], "content") ?? "";
    }
    return "";
  };
  const canonicalTag = [...head.matchAll(/<link\b([^>]*)>/gi)].find((m) => attr(m[1], "rel") === "canonical");
  const canonicalHref = canonicalTag ? attr(canonicalTag[1], "href") : null;
  return {
    title: decodeEntities(/<title[^>]*>([\s\S]*?)<\/title>/i.exec(head)?.[1]?.trim() ?? ""),
    description: meta("description"),
    canonical: (canonicalHref && absolute(canonicalHref, base)) ?? base,
    lang: attr(/<html\b([^>]*)>/i.exec(html)?.[1] ?? "", "lang") ?? "",
    body: fragmentToMarkdown(mainHtml(html), base),
  };
}

/** Rough token count for the x-markdown-tokens header (about 4 chars each). */
export const estimateTokens = (text: string) => Math.ceil(text.length / 4);

/** True when the client prefers markdown at least as much as HTML. */
export function wantsMarkdown(accept: string | null): boolean {
  if (!accept) return false;
  const q = (type: string) => {
    let best = 0;
    for (const part of accept.split(",")) {
      const [mime, ...params] = part.trim().toLowerCase().split(";");
      if (mime.trim() !== type) continue;
      const qp = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
      const v = qp ? Number(qp.slice(2)) : 1;
      if (Number.isFinite(v)) best = Math.max(best, v);
    }
    return best;
  };
  const md = q("text/markdown");
  return md > 0 && md >= q("text/html");
}

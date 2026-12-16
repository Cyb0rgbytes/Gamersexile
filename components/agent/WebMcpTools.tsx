"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { localePath, type Locale } from "@/lib/i18n/config";
import { MAX_QUERY_LENGTH, PUBLIC_PAGES, SEARCH_PATH } from "@/lib/agent/config";

/* ═══════════════════════════════════════════════════════════════════════════
 *  WebMCP: offers a few site actions to an AI agent running in the visitor's
 *  browser (https://webmachinelearning.github.io/webmcp/). Does nothing in
 *  browsers without the API. Read-only apart from navigating to a page.
 * ═══════════════════════════════════════════════════════════════════════════ */

interface WebMcpTool {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  annotations?: { readOnlyHint?: boolean };
  execute: (input: Record<string, unknown>) => Promise<unknown>;
}

interface ModelContext {
  registerTool: (tool: WebMcpTool, options?: { signal?: AbortSignal }) => unknown;
}

const text = (t: string) => ({ content: [{ type: "text", text: t }] });

export function WebMcpTools({ locale }: { locale: Locale }) {
  const router = useRouter();

  useEffect(() => {
    // The spec puts it on document; early Chrome builds used navigator.
    const mc =
      (document as Document & { modelContext?: ModelContext }).modelContext ??
      (navigator as Navigator & { modelContext?: ModelContext }).modelContext;
    if (typeof mc?.registerTool !== "function") return;

    const pageUrl = (path: string) => new URL(localePath(locale, path), location.origin).toString();

    const tools: WebMcpTool[] = [
      {
        name: "search_site",
        description: "Search Gamer's Exile's public pages. Returns markdown results with page URLs and snippets.",
        inputSchema: {
          type: "object",
          properties: { query: { type: "string", minLength: 1, maxLength: MAX_QUERY_LENGTH, description: "Words to search for." } },
          required: ["query"],
        },
        annotations: { readOnlyHint: true },
        async execute({ query }) {
          const q = typeof query === "string" ? query.trim() : "";
          if (!q) return text("Give a query to search for.");
          const res = await fetch(`${SEARCH_PATH}?q=${encodeURIComponent(q.slice(0, MAX_QUERY_LENGTH))}&lang=${encodeURIComponent(locale)}`, {
            headers: { accept: "text/markdown" },
          });
          return text(await res.text());
        },
      },
      {
        name: "list_pages",
        description: "List the public pages of Gamer's Exile with their URLs.",
        inputSchema: { type: "object", properties: {} },
        annotations: { readOnlyHint: true },
        async execute() {
          return text(PUBLIC_PAGES.map((p) => `- ${p.name}: ${pageUrl(p.path)}`).join("\n"));
        },
      },
      {
        name: "open_page",
        description: "Navigate this tab to one of Gamer's Exile's public pages.",
        inputSchema: {
          type: "object",
          properties: { page: { type: "string", enum: PUBLIC_PAGES.map((p) => p.name), description: "Which page to open." } },
          required: ["page"],
        },
        async execute({ page }) {
          const target = PUBLIC_PAGES.find((p) => p.name === page);
          if (!target) return text(`Unknown page. Choose one of: ${PUBLIC_PAGES.map((p) => p.name).join(", ")}.`);
          router.push(localePath(locale, target.path));
          return text(`Opened ${pageUrl(target.path)}`);
        },
      },
    ];

    const controller = new AbortController();
    const registrations: { unregister?: () => void }[] = [];
    for (const tool of tools) {
      try {
        const result = mc.registerTool(tool, { signal: controller.signal });
        if (result instanceof Promise) result.catch(() => {});
        else if (result && typeof (result as { unregister?: unknown }).unregister === "function") registrations.push(result as { unregister: () => void });
      } catch {
        // Already registered by another instance, or an older API shape.
      }
    }
    return () => {
      controller.abort();
      for (const r of registrations) {
        try {
          r.unregister?.();
        } catch {}
      }
    };
  }, [locale, router]);

  return null;
}

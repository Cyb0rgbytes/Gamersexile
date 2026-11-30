import { readBodyCapped } from "@/lib/clips/server";
import { securityEvent } from "@/lib/security/log";
import { isRateLimited } from "@/lib/security/ratelimit";

/* POST /api/csp-report — browsers send Content-Security-Policy(-Report-Only)
 * violations here (report-uri in next.config.ts). Only the directive, the
 * blocked origin and the page path are logged; no query strings. */

type Report = Record<string, unknown>;

const originOf = (v: unknown) => {
  if (typeof v !== "string") return null;
  try {
    return new URL(v).origin;
  } catch {
    return v.slice(0, 40);
  }
};
const pathOf = (v: unknown) => {
  try {
    return typeof v === "string" ? new URL(v).pathname : null;
  } catch {
    return null;
  }
};

export async function POST(req: Request) {
  const ip = req.headers.get("cf-connecting-ip") ?? "unknown";
  if (await isRateLimited("public", `ip:${ip}`)) return new Response(null, { status: 429 });

  try {
    const body = JSON.parse(new TextDecoder().decode(await readBodyCapped(req, 8192))) as unknown;
    // report-uri: { "csp-report": {...} }; Reporting API: [{ type, body: {...} }]
    const reports: Report[] = Array.isArray(body)
      ? body.map((r: { body?: Report }) => r.body ?? {})
      : [((body as { "csp-report"?: Report })["csp-report"] ?? {}) as Report];
    for (const r of reports.slice(0, 5)) {
      securityEvent("csp-violation", {
        directive: String(r["effective-directive"] ?? r.effectiveDirective ?? r["violated-directive"] ?? ""),
        blocked: originOf(r["blocked-uri"] ?? r.blockedURL),
        page: pathOf(r["document-uri"] ?? r.documentURL),
      });
    }
  } catch {
    // Malformed reports are ignored.
  }
  return new Response(null, { status: 204 });
}

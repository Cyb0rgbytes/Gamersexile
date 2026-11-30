import "server-only";
import { securityEvent } from "./log";

/* CSRF guard for cookie-authenticated Route Handlers. Server Actions get
 * Next's built-in Origin check; plain route handlers do not. Browsers send
 * Origin and Sec-Fetch-Site on every cross-site POST/PUT/DELETE, so a request
 * that carries either and isn't same-origin did not come from this site. */
export function isSameOrigin(req: Request): boolean {
  const site = req.headers.get("sec-fetch-site");
  if (site && site !== "same-origin" && site !== "none") return reject(req, `sec-fetch-site:${site}`);
  const origin = req.headers.get("origin");
  if (origin && origin !== new URL(req.url).origin) return reject(req, `origin:${origin}`);
  return true;
}

/** JSON endpoints also require a JSON content type, which a cross-site
 *  HTML form or "simple" fetch cannot send without a CORS preflight. */
export function isJsonRequest(req: Request): boolean {
  const type = (req.headers.get("content-type") ?? "").split(";")[0].trim().toLowerCase();
  return type === "application/json" || reject(req, `content-type:${type || "none"}`);
}

function reject(req: Request, reason: string): false {
  securityEvent("cross-origin-blocked", { path: new URL(req.url).pathname, method: req.method, reason });
  return false;
}

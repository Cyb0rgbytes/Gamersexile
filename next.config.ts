import type { NextConfig } from "next";

/* gamersexile.net is canonical. Visitors on gamersexile.org (with or without
 * www) are sent to the same path on .net with a permanent 308, so links and
 * search rankings consolidate on one domain. Both domains must point at this
 * deployment in DNS / the host's domain settings for this to take effect.
 * Since the Worker Cache (wrangler.jsonc) the gamersexile.org redirect is done
 * by a Cloudflare Redirect Rule before the Worker runs; this is the fallback. */
const ALT_HOSTS = ["gamersexile.org", "www.gamersexile.org", "www.gamersexile.net"];

/* Hosts the pages legitimately load from: Clerk (production frontend API on
 * clerk.gamersexile.net, *.clerk.accounts.dev in development, and its bot
 * protection on *.protect.clerk.com, which probes several ports), Cloudflare
 * Turnstile, Clerk-hosted and Discord avatars. */
const CLERK = "https://clerk.gamersexile.net https://*.clerk.accounts.dev";
const CLERK_PROTECT = "https://cdn.protect.clerk.com https://*.protect.clerk.com:*";
const FULL_CSP = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' ${CLERK} ${CLERK_PROTECT} https://challenges.cloudflare.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://img.clerk.com https://images.clerk.dev https://cdn.discordapp.com",
  "font-src 'self' data:",
  `connect-src 'self' ${CLERK} ${CLERK_PROTECT} https://clerk-telemetry.com`,
  "frame-src https://challenges.cloudflare.com",
  "worker-src 'self' blob:",
  "media-src 'self' blob:",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "object-src 'none'",
  "form-action 'self'",
  "report-uri /api/csp-report",
].join("; ");

/* Security headers on every page and API response. The enforced CSP covers
 * clickjacking, <base> and plugin injection; the full allow-list runs in
 * Report-Only mode first, with violations logged by /api/csp-report. Once the
 * logs are clean, move FULL_CSP into the enforced header. */
const SECURITY_HEADERS = [
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains; preload" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'" },
  { key: "Content-Security-Policy-Report-Only", value: FULL_CSP },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: SECURITY_HEADERS }];
  },
  async redirects() {
    return ALT_HOSTS.map((host) => ({
      source: "/:path*",
      has: [{ type: "host" as const, value: host }],
      destination: "https://gamersexile.net/:path*",
      permanent: true,
    }));
  },
};

export default nextConfig;

/* Local dev: expose the Cloudflare bindings from wrangler.jsonc (D1, R2)
 * to `next dev` through getCloudflareContext(), backed by local Miniflare
 * storage in .wrangler/. No effect on production builds. */
import("@opennextjs/cloudflare").then((m) => m.initOpenNextCloudflareForDev());

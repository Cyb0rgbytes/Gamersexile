import "server-only";

/* Structured security events. Workers observability (wrangler.jsonc) keeps
 * these; filter the logs on `"type":"security"`. Never log tokens, emails or
 * request bodies. */

export type SecurityEvent =
  | "forbidden"
  | "rate-limited"
  | "cross-origin-blocked"
  | "clip-auto-hidden"
  | "clip-moderated"
  | "account-created"
  | "account-deleted"
  | "webhook-rejected"
  | "csp-violation";

export function securityEvent(event: SecurityEvent, fields: Record<string, string | number | boolean | null | undefined> = {}) {
  console.warn(JSON.stringify({ type: "security", event, at: new Date().toISOString(), ...fields }));
}

import "server-only";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { headers } from "next/headers";
import { securityEvent } from "./log";

/* Per-minute limits backed by the Workers rate-limit bindings declared in
 * wrangler.jsonc. "actions": reactions, reports, team and profile changes.
 * "upload": every request of the chunked clip upload (one clip is ≤ 9). The
 * daily clip quota in lib/clips/server.ts is a separate, longer limit. */
export type LimitBucket = "actions" | "upload" | "public";

/** True when `key` (a user id, or "ip:<addr>") is over the bucket's limit. */
export async function isRateLimited(bucket: LimitBucket, key: string): Promise<boolean> {
  const { env } = await getCloudflareContext({ async: true });
  const limiter = bucket === "actions" ? env.RL_ACTIONS : bucket === "upload" ? env.RL_UPLOAD : env.RL_PUBLIC;
  const { success } = await limiter.limit({ key: `${bucket}:${key}` });
  if (!success) securityEvent("rate-limited", { bucket, key });
  return !success;
}

/** Visitor IP as Cloudflare reports it, for limits on signed-out requests. */
export async function clientIp(): Promise<string> {
  const h = await headers();
  return h.get("cf-connecting-ip") ?? h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
}

import { and, eq, inArray, lt, or, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/d1";
import * as schema from "./db/schema";

/* ═══════════════════════════════════════════════════════════════════════════
 *  DATA RETENTION — run once a day by the Worker's cron trigger
 *  (custom-worker.ts, wrangler.jsonc "triggers"). Runs outside Next, so it
 *  takes the bindings directly and must not import server-only modules.
 *  The limits here are the ones the Privacy Policy states.
 * ═══════════════════════════════════════════════════════════════════════════ */

const DAY = 86400;
/** Unfinished uploads (and their posters) are removed after one day. */
export const PENDING_UPLOAD_TTL_S = DAY;
/** Reports are kept a year for moderation history and appeals. */
export const REPORT_RETENTION_S = 365 * DAY;
/** Expired or revoked invite links are kept 30 days, then deleted. */
export const INVITE_RETENTION_S = 30 * DAY;

type Env = Pick<CloudflareEnv, "DB" | "CLIPS">;

export async function runRetention(env: Env, now = Math.floor(Date.now() / 1000)) {
  const [uploads, db] = await Promise.all([purgeAbandonedUploads(env.CLIPS, now), purgeDatabase(env, now)]);
  console.log(JSON.stringify({ type: "retention", at: new Date(now * 1000).toISOString(), uploads, ...db }));
}

async function purgeAbandonedUploads(bucket: R2Bucket, now: number): Promise<number> {
  const cutoff = (now - PENDING_UPLOAD_TTL_S) * 1000;
  let cursor: string | undefined;
  let removed = 0;
  do {
    const page = await bucket.list({ prefix: "uploads/", cursor, limit: 500 });
    const stale = page.objects.filter((o) => o.uploaded.getTime() < cutoff);
    for (const o of stale.filter((o) => o.key.endsWith(".json"))) {
      const rec = await bucket.get(o.key);
      const p = rec ? await rec.json<{ key?: string; uploadId?: string }>().catch(() => null) : null;
      if (p?.key && p.uploadId) {
        await bucket.resumeMultipartUpload(p.key, p.uploadId).abort().catch(() => {});
        await bucket.delete(p.key);
      }
    }
    if (stale.length) await bucket.delete(stale.map((o) => o.key));
    removed += stale.length;
    cursor = page.truncated ? page.cursor : undefined;
  } while (cursor);
  return removed;
}

async function purgeDatabase(env: Env, now: number) {
  const db = drizzle(env.DB, { schema });
  const { clips, clipReports, teamInvites } = schema;

  const oldReports = await db
    .delete(clipReports)
    .where(lt(clipReports.createdAt, now - REPORT_RETENTION_S))
    .returning({ clipId: clipReports.clipId });
  const touched = [...new Set(oldReports.map((r) => r.clipId))];
  // D1 allows 100 values per statement.
  for (let i = 0; i < touched.length; i += 90) {
    await db
      .update(clips)
      .set({ reportCount: sql`(select count(*) from ${clipReports} where ${clipReports.clipId} = ${clips.id})` })
      .where(inArray(clips.id, touched.slice(i, i + 90)));
  }

  const invites = await db
    .delete(teamInvites)
    .where(
      and(
        lt(teamInvites.createdAt, now - INVITE_RETENTION_S),
        or(eq(teamInvites.revoked, true), lt(teamInvites.expiresAt, now - INVITE_RETENTION_S)),
      ),
    )
    .returning({ token: teamInvites.token });

  return { reports: oldReports.length, invites: invites.length };
}

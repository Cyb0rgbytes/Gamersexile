import { revalidatePath } from "next/cache";
import { eq, sql } from "drizzle-orm";
import { syncProfile } from "@/lib/auth";
import { getClipsBucket, getDb, schema } from "@/lib/db";
import { MAX_CLIP_BYTES } from "@/lib/clips/constants";
import {
  ClipError,
  abortPending,
  assertUploadQuota,
  dropPending,
  errorResponse,
  loadPending,
  pendingThumbKey,
  readBodyCapped,
  thumbKeyFor,
  guardUpload,
  ownClip,
} from "@/lib/clips/server";

/* POST /api/clips/upload/:id/complete — step 4. Assembles the parts, checks
 * the stored object's real size, then (and only then) inserts the clip row —
 * or, for a re-cut, points the existing row at the new video and deletes the
 * old objects. */
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const userId = await guardUpload(req, { json: true });
    const { id } = await params;
    const pending = await loadPending(id, userId);
    if (!pending.replaces) await assertUploadQuota(userId, { includePending: false });

    let parts: { partNumber: number; etag: string }[];
    try {
      const body = JSON.parse(new TextDecoder().decode(await readBodyCapped(req, 8192))) as { parts?: unknown };
      if (!Array.isArray(body.parts)) throw new Error();
      parts = body.parts.map((p: { partNumber?: unknown; etag?: unknown }) => {
        if (!Number.isInteger(p.partNumber) || typeof p.etag !== "string") throw new Error();
        return { partNumber: p.partNumber as number, etag: p.etag };
      });
    } catch {
      throw new ClipError("invalid-upload");
    }
    parts.sort((a, b) => a.partNumber - b.partNumber);
    if (parts.length !== pending.parts || parts.some((p, i) => p.partNumber !== i + 1)) {
      throw new ClipError("invalid-upload");
    }

    const bucket = await getClipsBucket();
    let video: R2Object;
    try {
      video = await bucket.resumeMultipartUpload(pending.key, pending.uploadId).complete(parts);
    } catch {
      throw new ClipError("invalid-upload");
    }

    // Belt and braces: the stored object must be exactly what was declared.
    if (video.size !== pending.size || video.size > MAX_CLIP_BYTES) {
      await abortPending(pending);
      throw new ClipError(video.size > MAX_CLIP_BYTES ? "too-large" : "size-mismatch");
    }

    // Move the poster (≤ 300 KB, uploaded at step 2) from the pending area to
    // the clip's permanent prefix.
    let thumbKey: string | null = null;
    for (const ext of ["webp", "jpg"] as const) {
      const src = await bucket.get(pendingThumbKey(userId, id, ext));
      if (!src) continue;
      const contentType = src.httpMetadata?.contentType ?? (ext === "webp" ? "image/webp" : "image/jpeg");
      thumbKey = thumbKeyFor(id, ext);
      await bucket.put(thumbKey, await src.arrayBuffer(), {
        httpMetadata: { contentType },
        customMetadata: { userId, clipId: id },
      });
      break;
    }

    const db = await getDb();

    if (pending.replaces) {
      let old: Awaited<ReturnType<typeof ownClip>>;
      try {
        old = await ownClip(pending.replaces, userId);
      } catch (err) {
        // The clip was deleted (or changed hands) while uploading: drop the new files.
        await bucket.delete([pending.key, ...(thumbKey ? [thumbKey] : [])]);
        await dropPending(pending);
        throw err;
      }
      await db
        .update(schema.clips)
        .set({
          videoKey: pending.key,
          thumbKey,
          mime: pending.mime,
          sizeBytes: video.size,
          durationS: pending.durationS,
          editedAt: sql`(unixepoch())`,
        })
        .where(eq(schema.clips.id, old.id));
      await bucket.delete([old.videoKey, ...(old.thumbKey ? [old.thumbKey] : [])]);
      await dropPending(pending);
      revalidatePath("/[lang]/clips", "layout");
      return Response.json({ ok: true, id: old.id }, { headers: { "Cache-Control": "no-store" } });
    }

    // Name and avatar for the clip card. Not fatal if Clerk is unreachable.
    await syncProfile().catch((e) => console.warn("[clips] profile sync failed", e));

    await db.insert(schema.clips).values({
      id,
      userId,
      title: pending.title,
      game: pending.game,
      // Pending records from before descriptions existed have none.
      description: pending.description ?? null,
      videoKey: pending.key,
      thumbKey,
      mime: pending.mime,
      sizeBytes: video.size,
      durationS: pending.durationS,
    });
    await dropPending(pending);

    revalidatePath("/[lang]/clips", "layout");
    return Response.json({ ok: true, id }, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    return errorResponse(err);
  }
}

"use client";

import { ERROR_CODES, THUMB_TARGET_BYTES, THUMB_WIDTH, type ClipErrorCode, type VideoMime } from "./constants";

/* ═══════════════════════════════════════════════════════════════════════════
 *  UPLOAD CLIENT (browser side of app/api/clips/upload/**)
 *  Poster frame from a <video> + <canvas>, then: open → poster → 8 MiB parts
 *  over XHR (for progress) → complete. Used for new clips and for replacing a
 *  clip's video after a re-cut.
 * ═══════════════════════════════════════════════════════════════════════════ */

const isCode = (v: unknown): v is ClipErrorCode => typeof v === "string" && (ERROR_CODES as readonly string[]).includes(v);

export class UploadError extends Error {
  constructor(public code: ClipErrorCode) {
    super(code);
  }
}

/* ── Poster frame ─────────────────────────────────────────────────────── */

function once(target: EventTarget, ok: string, ms: number): Promise<void> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => done(new Error("timeout")), ms);
    const onOk = () => done();
    const onErr = () => done(new Error("media-error"));
    function done(err?: Error) {
      clearTimeout(timer);
      target.removeEventListener(ok, onOk);
      target.removeEventListener("error", onErr);
      if (err) reject(err);
      else resolve();
    }
    target.addEventListener(ok, onOk);
    target.addEventListener("error", onErr);
  });
}

const toBlob = (canvas: HTMLCanvasElement, type: string, q: number) =>
  new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, q));

/** A ~640px poster from ~1 s in, plus the duration. Formats the browser can't
 *  decode give no poster (the clip still posts). */
export async function makePoster(file: Blob): Promise<{ blob: Blob | null; duration: number | null }> {
  const url = URL.createObjectURL(file);
  const video = document.createElement("video");
  video.muted = true;
  video.playsInline = true;
  video.preload = "auto";
  video.src = url;
  let duration: number | null = null;
  try {
    await once(video, "loadedmetadata", 15000);
    duration = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : null;
    if (!video.videoWidth || !video.videoHeight) return { blob: null, duration };

    video.currentTime = Math.min(1, (duration ?? 2) / 2);
    await once(video, "seeked", 15000);

    const width = Math.min(THUMB_WIDTH, video.videoWidth);
    const height = Math.round((width * video.videoHeight) / video.videoWidth);
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return { blob: null, duration };
    ctx.drawImage(video, 0, 0, width, height);

    // WebP where the browser can encode it (Safari can't and returns PNG).
    let type = "image/webp";
    let blob = await toBlob(canvas, type, 0.75);
    if (!blob || blob.type !== type) {
      type = "image/jpeg";
      blob = await toBlob(canvas, type, 0.8);
    }
    for (let q = 0.65; blob && blob.size > THUMB_TARGET_BYTES && q >= 0.35; q -= 0.15) {
      blob = await toBlob(canvas, type, q);
    }
    return { blob: blob && blob.size <= THUMB_TARGET_BYTES * 1.5 ? blob : null, duration };
  } catch {
    return { blob: null, duration };
  } finally {
    video.removeAttribute("src");
    video.load();
    URL.revokeObjectURL(url);
  }
}

/* ── Transport ────────────────────────────────────────────────────────── */

function send(
  method: string,
  url: string,
  body: XMLHttpRequestBodyInit | null,
  opts: { contentType?: string; onProgress?: (loaded: number) => void; register?: (xhr: XMLHttpRequest) => void } = {},
): Promise<Record<string, unknown>> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    try {
      opts.register?.(xhr);
    } catch (err) {
      return reject(err);
    }
    xhr.open(method, url);
    if (opts.contentType) xhr.setRequestHeader("Content-Type", opts.contentType);
    xhr.responseType = "json";
    if (opts.onProgress) xhr.upload.onprogress = (e) => opts.onProgress!(e.loaded);
    xhr.onload = () => {
      const res = (xhr.response ?? {}) as Record<string, unknown>;
      if (xhr.status >= 200 && xhr.status < 300 && res.ok) resolve(res);
      else reject(new UploadError(isCode(res.error) ? res.error : xhr.status === 413 ? "too-large" : "server"));
    };
    xhr.onerror = () => reject(new UploadError("network"));
    xhr.onabort = () => reject(new DOMException("aborted", "AbortError"));
    xhr.send(body);
  });
}

export interface UploadJob {
  file: Blob;
  fileName: string;
  mime: VideoMime;
  durationS: number | null;
  poster: Blob | null;
  /** New clip: title, game, description. Replacement: the clip whose video is replaced. */
  meta: { title: string; game: string; description: string } | { replaces: string };
  onProgress: (percent: number, phase: "uploading" | "finishing") => void;
}

/** Runs the whole upload. Returns the clip id. `abort()` cancels it and cleans
 *  up the half-finished upload on the server. */
export function startUpload(job: UploadJob): { done: Promise<string>; abort: () => void } {
  let xhr: XMLHttpRequest | null = null;
  let uploadId: string | null = null;
  let aborted = false;
  const register = (x: XMLHttpRequest) => {
    // Aborted between two requests: never start the next one.
    if (aborted) throw new DOMException("aborted", "AbortError");
    xhr = x;
  };

  const done = (async () => {
    try {
      const init = await send(
        "POST",
        "/api/clips/upload",
        JSON.stringify({ ...job.meta, mime: job.mime, fileName: job.fileName, size: job.file.size, durationS: job.durationS }),
        { contentType: "application/json", register },
      );
      uploadId = String(init.id);
      const partSize = Number(init.partSize);
      const total = Number(init.parts);
      const base = `/api/clips/upload/${uploadId}`;

      if (job.poster) {
        // A failed poster is not worth failing the clip over.
        await send("PUT", `${base}/thumb`, job.poster, { contentType: job.poster.type, register }).catch((err) => {
          if (err instanceof DOMException) throw err;
        });
      }

      const parts: { partNumber: number; etag: string }[] = [];
      for (let n = 1; n <= total; n++) {
        const start = (n - 1) * partSize;
        const chunk = job.file.slice(start, Math.min(start + partSize, job.file.size));
        const res = await send("PUT", `${base}/part/${n}`, chunk, {
          contentType: "application/octet-stream",
          register,
          onProgress: (loaded) => job.onProgress(Math.min(99, Math.floor(((start + loaded) / job.file.size) * 100)), "uploading"),
        });
        parts.push({ partNumber: Number(res.partNumber), etag: String(res.etag) });
      }

      job.onProgress(100, "finishing");
      const fin = await send("POST", `${base}/complete`, JSON.stringify({ parts }), { contentType: "application/json", register });
      uploadId = null;
      return String(fin.id);
    } catch (err) {
      if (uploadId) void fetch(`/api/clips/upload/${uploadId}`, { method: "DELETE" }).catch(() => {});
      uploadId = null;
      throw err;
    }
  })();

  return {
    done,
    abort: () => {
      aborted = true;
      (xhr as XMLHttpRequest | null)?.abort();
    },
  };
}

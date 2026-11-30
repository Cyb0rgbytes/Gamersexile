"use client";

import { MAX_CLIP_BYTES } from "./constants";

/* ═══════════════════════════════════════════════════════════════════════════
 *  IN-BROWSER TRIM + COMPRESS
 *  A typed wrapper around lib/clips/transcode.worker.ts (Mediabunny over
 *  WebCodecs). Cloudflare Workers can't run ffmpeg, so video is processed on
 *  the member's device before upload; the server still enforces every limit.
 * ═══════════════════════════════════════════════════════════════════════════ */

export type ProbeResult =
  | { ok: false }
  | {
      ok: true;
      duration: number;
      width: number;
      height: number;
      videoCodec: string | null;
      hasAudio: boolean;
      /** The browser can encode H.264 at (up to) this size. */
      canEncode: boolean;
      audioCodec: "aac" | "opus";
    };

export interface RunPlan {
  start: number;
  end: number;
  audioCodec: "aac" | "opus";
  /** Present = re-encode at this bitrate / height. Absent = fast trim (copy where possible). */
  encode?: { videoBps: number; height?: number };
}

export type WorkerRequest =
  | { type: "probe"; id: number; file: Blob }
  | { type: "run"; id: number; file: Blob; plan: RunPlan }
  | { type: "cancel" };

export type WorkerResponse =
  | { type: "probed"; id: number; result: ProbeResult }
  | { type: "progress"; progress: number }
  | { type: "done"; id: number; buffer: ArrayBuffer }
  | { type: "error"; id: number; canceled: boolean; message: string };

/** Biggest source a member may pick when the browser can process it. */
export const MAX_SOURCE_BYTES = 1024 * 1024 * 1024;
/** Aim a little under the server cap so container overhead never tips it over. */
const TARGET_BYTES = MAX_CLIP_BYTES * 0.92;
const AUDIO_BPS = 128_000;
const MIN_VIDEO_BPS = 600_000;
const MAX_VIDEO_BPS = 8_000_000;
/** Shortest clip the trim editor allows, in seconds. */
export const MIN_CLIP_S = 1;

export class TranscodeError extends Error {
  constructor(
    public code: "canceled" | "too-long-to-fit" | "failed",
    message: string = code,
  ) {
    super(message);
  }
}

/** WebCodecs + workers are needed; everything else falls back to "upload as is". */
export const canProcessVideo = () =>
  typeof window !== "undefined" && "VideoEncoder" in window && "VideoDecoder" in window && "Worker" in window;

/**
 * Decide how to turn `source` into an upload: untouched, fast trim, or
 * re-encode. Re-encodes when the trimmed section would be over the cap, the
 * video is above 1080p, the bitrate is very high, or the codec isn't H.264.
 */
export function planFor(
  probe: Extract<ProbeResult, { ok: true }>,
  sourceBytes: number,
  start: number,
  end: number,
): RunPlan | "as-is" | "too-long-to-fit" {
  const length = end - start;
  const trimmed = start > 0.05 || end < probe.duration - 0.05;
  const estBytes = (sourceBytes * length) / probe.duration;
  const srcBps = (sourceBytes * 8) / probe.duration;
  const mustEncode =
    estBytes > TARGET_BYTES || probe.height > 1080 || srcBps > 12_000_000 || probe.videoCodec !== "avc";

  if (!mustEncode) {
    if (!trimmed && sourceBytes <= MAX_CLIP_BYTES) return "as-is";
    return { start, end, audioCodec: probe.audioCodec };
  }

  const videoBps = Math.min(MAX_VIDEO_BPS, Math.floor((TARGET_BYTES * 8) / length - AUDIO_BPS));
  if (videoBps < MIN_VIDEO_BPS) return "too-long-to-fit";
  // Below ~2.5 Mbps 1080p turns to mush; 720p looks better at the same size.
  const cap = videoBps < 2_500_000 ? 720 : 1080;
  return {
    start,
    end,
    audioCodec: probe.audioCodec,
    encode: { videoBps, ...(probe.height > cap ? { height: cap } : {}) },
  };
}

/** One worker per editor; terminate it with dispose(). */
export function createTranscoder() {
  const worker = new Worker(new URL("./transcode.worker.ts", import.meta.url), { type: "module" });
  let seq = 0;
  let onProgress: ((p: number) => void) | null = null;
  const waiting = new Map<number, { resolve: (v: WorkerResponse) => void }>();

  worker.onmessage = (e: MessageEvent<WorkerResponse>) => {
    const msg = e.data;
    if (msg.type === "progress") return onProgress?.(msg.progress);
    waiting.get(msg.id)?.resolve(msg);
    waiting.delete(msg.id);
  };

  const ask = (req: WorkerRequest & { id: number }, transfer: Transferable[] = []) =>
    new Promise<WorkerResponse>((resolve) => {
      waiting.set(req.id, { resolve });
      worker.postMessage(req, transfer);
    });

  return {
    async probe(file: Blob): Promise<ProbeResult> {
      const res = await ask({ type: "probe", id: ++seq, file });
      return res.type === "probed" ? res.result : { ok: false };
    },

    /** Runs the plan; retries once at a lower bitrate if the result is still over the cap. */
    async run(file: Blob, plan: RunPlan, progress: (p: number) => void): Promise<Blob> {
      let current = plan;
      for (let attempt = 0; attempt < 2; attempt++) {
        onProgress = progress;
        const res = await ask({ type: "run", id: ++seq, file, plan: current });
        onProgress = null;
        if (res.type === "error") throw new TranscodeError(res.canceled ? "canceled" : "failed", res.message);
        if (res.type !== "done") throw new TranscodeError("failed");
        const blob = new Blob([res.buffer], { type: "video/mp4" });
        if (blob.size <= MAX_CLIP_BYTES) return blob;
        const bps = Math.floor((current.encode?.videoBps ?? MAX_VIDEO_BPS) * (TARGET_BYTES / blob.size) * 0.9);
        if (bps < MIN_VIDEO_BPS) break;
        current = { ...current, encode: { ...current.encode, videoBps: bps } };
      }
      throw new TranscodeError("too-long-to-fit");
    },

    cancel() {
      worker.postMessage({ type: "cancel" } satisfies WorkerRequest);
    },

    dispose() {
      worker.terminate();
      for (const w of waiting.values()) w.resolve({ type: "error", id: -1, canceled: true, message: "disposed" });
      waiting.clear();
    },
  };
}

export type Transcoder = ReturnType<typeof createTranscoder>;

/// <reference lib="webworker" />
import {
  ALL_FORMATS,
  BlobSource,
  BufferTarget,
  Conversion,
  ConversionCanceledError,
  Input,
  Mp4OutputFormat,
  Output,
  Quality,
  canEncodeAudio,
  canEncodeVideo,
} from "mediabunny";
import type { ProbeResult, RunPlan, WorkerRequest, WorkerResponse } from "./transcode";

/* Runs Mediabunny (WebCodecs) off the main thread: probe a file, then trim
 * and/or re-encode it to MP4 (H.264 + AAC/Opus). The source never leaves the
 * device; only the result is sent back. */

declare const self: DedicatedWorkerGlobalScope;

let current: Conversion | null = null;

const post = (msg: WorkerResponse, transfer: Transferable[] = []) => self.postMessage(msg, transfer);

async function probe(file: Blob): Promise<ProbeResult> {
  const input = new Input({ source: new BlobSource(file), formats: ALL_FORMATS });
  try {
    const [duration, video, audio] = await Promise.all([
      input.computeDuration(),
      input.getPrimaryVideoTrack(),
      input.getPrimaryAudioTrack(),
    ]);
    if (!video) return { ok: false };
    const [width, height] = await Promise.all([video.getDisplayWidth(), video.getDisplayHeight()]);
    const [canAvc, canAac] = await Promise.all([
      canEncodeVideo("avc", { width: Math.min(width, 1920), height: Math.min(height, 1080) }),
      audio ? canEncodeAudio("aac") : Promise.resolve(true),
    ]);
    return {
      ok: true,
      duration,
      width,
      height,
      videoCodec: video.codec ?? null,
      hasAudio: Boolean(audio),
      canEncode: canAvc,
      audioCodec: canAac ? "aac" : "opus",
    };
  } finally {
    input.dispose?.();
  }
}

async function run(file: Blob, plan: RunPlan): Promise<ArrayBuffer> {
  const input = new Input({ source: new BlobSource(file), formats: ALL_FORMATS });
  const target = new BufferTarget();
  const output = new Output({ format: new Mp4OutputFormat({ fastStart: "in-memory" }), target });
  const conversion = await Conversion.init({
    input,
    output,
    tracks: "primary",
    trim: { start: plan.start, end: plan.end },
    video: {
      codec: "avc",
      ...(plan.encode ? { quality: new Quality({ bitrate: plan.encode.videoBps }) } : {}),
      ...(plan.encode?.height ? { height: plan.encode.height } : {}),
    },
    audio: { codec: plan.audioCodec, quality: new Quality({ bitrate: 128_000 }) },
    // Re-encode everything when compressing; otherwise copy what can be copied (fast trim).
    ...(plan.encode ? { copy: false as const } : {}),
    showWarnings: false,
  });
  if (!conversion.isValid) throw new Error(`invalid:${conversion.discardedTracks.map((t) => t.reason).join(",")}`);
  conversion.onProgress = (progress) => post({ type: "progress", progress });
  current = conversion;
  try {
    await conversion.execute();
  } finally {
    current = null;
  }
  if (!target.buffer) throw new Error("empty-output");
  return target.buffer;
}

self.onmessage = async (e: MessageEvent<WorkerRequest>) => {
  const msg = e.data;
  if (msg.type === "cancel") {
    await current?.cancel();
    return;
  }
  try {
    if (msg.type === "probe") {
      post({ type: "probed", id: msg.id, result: await probe(msg.file) });
    } else {
      const buffer = await run(msg.file, msg.plan);
      post({ type: "done", id: msg.id, buffer }, [buffer]);
    }
  } catch (err) {
    const canceled = err instanceof ConversionCanceledError;
    post({ type: "error", id: msg.id, canceled, message: err instanceof Error ? err.message : String(err) });
  }
};

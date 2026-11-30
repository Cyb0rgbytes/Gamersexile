"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { MAX_CLIP_BYTES, type ClipErrorCode } from "@/lib/clips/constants";
import { formatBytes } from "@/lib/clips/format";
import { TranscodeError, planFor, type ProbeResult } from "@/lib/clips/transcode";
import { UploadError, makePoster, startUpload } from "@/lib/clips/uploadClient";
import { useLocale, useLocalePath } from "@/lib/i18n/client";
import { fill } from "@/lib/i18n/config";
import { TrimEditor, type TrimLabels } from "./TrimEditor";
import { useVideoPrep } from "./useVideoPrep";

/* Re-cut a posted clip: load its video into the browser, pick a shorter
 * section, and replace the clip's video. Title, reactions and link stay. */

export type RecutLabels = TrimLabels & {
  recutTitle: string;
  recutLead: string;
  recutLoad: string;
  recutLoading: string;
  recutSave: string;
  recutUnsupported: string;
  recutUnchanged: string;
  processing: string;
  uploading: string;
  finishing: string;
  cancel: string;
  tooLongToFit: string;
  processFailed: string;
};

type Loaded = { blob: Blob; url: string; probe: Extract<ProbeResult, { ok: true }> };
type Phase = "idle" | "loading" | "processing" | "uploading" | "finishing" | "done";

export function RecutVideo({
  clipId,
  src,
  labels,
  errors,
}: {
  clipId: string;
  src: string;
  labels: RecutLabels;
  errors: Record<ClipErrorCode, string>;
}) {
  const router = useRouter();
  const locale = useLocale();
  const toLocale = useLocalePath();
  const prep = useVideoPrep();
  const [loaded, setLoaded] = useState<Loaded | null>(null);
  const [trim, setTrim] = useState({ start: 0, end: 0 });
  const [phase, setPhase] = useState<Phase>("idle");
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const abortUpload = useRef<(() => void) | null>(null);
  const cancelled = useRef(false);
  const loadedUrl = loaded?.url;

  useEffect(() => () => {
    if (loadedUrl) URL.revokeObjectURL(loadedUrl);
  }, [loadedUrl]);

  if (!prep.supported) return <p className="text-sm text-bone-dim">{labels.recutUnsupported}</p>;

  const busy = phase !== "idle";
  const plan = loaded ? planFor(loaded.probe, loaded.blob.size, trim.start, trim.end) : null;
  const tooLong = fill(labels.tooLongToFit, { max: formatBytes(MAX_CLIP_BYTES, locale) });

  async function load() {
    setError(null);
    setPhase("loading");
    try {
      const res = await fetch(src, { cache: "no-store" });
      if (!res.ok) throw new Error(String(res.status));
      const blob = await res.blob();
      const probe = await prep.probe(blob);
      if (!probe.ok || !probe.canEncode) throw new TranscodeError("failed");
      setLoaded({ blob, url: URL.createObjectURL(blob), probe });
      setTrim({ start: 0, end: Math.round(probe.duration * 10) / 10 });
    } catch {
      setError(labels.processFailed);
    } finally {
      setPhase("idle");
    }
  }

  async function save() {
    if (!loaded || !plan || plan === "as-is" || plan === "too-long-to-fit") return;
    setError(null);
    cancelled.current = false;
    try {
      setPhase("processing");
      setProgress(0);
      const file = await prep.run(loaded.blob, plan, (p) => setProgress(Math.min(99, Math.floor(p * 100))));
      setPhase("uploading");
      setProgress(0);
      const { blob: poster } = await makePoster(file);
      if (cancelled.current) throw new TranscodeError("canceled");
      const upload = startUpload({
        file,
        fileName: "clip.mp4",
        mime: "video/mp4",
        durationS: plan.end - plan.start,
        poster,
        meta: { replaces: clipId },
        onProgress: (p, ph) => {
          setProgress(p);
          setPhase(ph);
        },
      });
      abortUpload.current = upload.abort;
      await upload.done;
      abortUpload.current = null;
      setPhase("done");
      router.push(toLocale(`/clips/${clipId}`));
      router.refresh();
    } catch (err) {
      abortUpload.current = null;
      setPhase("idle");
      if (cancelled.current || (err instanceof TranscodeError && err.code === "canceled")) return;
      if (err instanceof TranscodeError) setError(err.code === "too-long-to-fit" ? tooLong : labels.processFailed);
      else setError(errors[err instanceof UploadError ? err.code : "network"]);
    }
  }

  function cancel() {
    cancelled.current = true;
    if (phase === "processing") prep.cancel();
    else abortUpload.current?.();
  }

  const button =
    "clip-notch-sm bg-crimson px-6 py-3 font-display text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-crimson-hot disabled:cursor-not-allowed disabled:opacity-60";

  return (
    <div className="grid gap-5">
      {!loaded ? (
        <button type="button" onClick={load} disabled={busy} className={`${button} justify-self-start`}>
          {phase === "loading" ? labels.recutLoading : labels.recutLoad}
        </button>
      ) : (
        <>
          <TrimEditor
            src={loaded.url}
            duration={loaded.probe.duration}
            start={trim.start}
            end={trim.end}
            onChange={(start, end) => setTrim({ start, end })}
            labels={labels}
            disabled={busy}
          />
          {plan === "too-long-to-fit" && (
            <p role="status" className="text-sm text-rose">
              {tooLong}
            </p>
          )}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={save}
              disabled={busy || plan === "as-is" || plan === "too-long-to-fit"}
              className={button}
            >
              {labels.recutSave}
            </button>
            {(phase === "processing" || phase === "uploading") && (
              <button
                type="button"
                onClick={cancel}
                className="clip-notch-sm border border-steel-hi px-6 py-3 font-display text-xs font-semibold tracking-[0.14em] text-bone-dim uppercase hover:text-bone"
              >
                {labels.cancel}
              </button>
            )}
            {plan === "as-is" && !busy && <span className="text-xs text-bone-faint">{labels.recutUnchanged}</span>}
          </div>
        </>
      )}

      {(phase === "processing" || phase === "uploading" || phase === "finishing") && (
        <div className="grid gap-2" role="status" aria-live="polite">
          <div className="h-2 w-full overflow-hidden bg-steel-line" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
            <div className="h-full bg-crimson transition-[width] duration-200 motion-reduce:transition-none" style={{ width: `${progress}%` }} />
          </div>
          <span className="text-sm text-bone-dim">
            {phase === "processing"
              ? fill(labels.processing, { percent: progress })
              : phase === "uploading"
                ? fill(labels.uploading, { percent: progress })
                : labels.finishing}
          </span>
        </div>
      )}

      {error && (
        <p role="alert" className="text-sm text-rose">
          {error}
        </p>
      )}
    </div>
  );
}

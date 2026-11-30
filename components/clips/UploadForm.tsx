"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { fill } from "@/lib/i18n/config";
import { useLocale, useLocalePath } from "@/lib/i18n/client";
import {
  MAX_CLIP_BYTES,
  TITLE_MAX,
  DESCRIPTION_MAX,
  TITLE_MIN,
  VIDEO_ACCEPT,
  normaliseTitle,
  resolveVideoMime,
  type ClipErrorCode,
  type VideoMime,
} from "@/lib/clips/constants";
import { formatBytes, formatDuration } from "@/lib/clips/format";
import { MAX_SOURCE_BYTES, TranscodeError, planFor, type ProbeResult } from "@/lib/clips/transcode";
import { UploadError, makePoster, startUpload } from "@/lib/clips/uploadClient";
import { TrimEditor, type TrimLabels } from "./TrimEditor";
import { useVideoPrep } from "./useVideoPrep";

/* ═══════════════════════════════════════════════════════════════════════════
 *  UPLOAD FORM
 *  1. Validate the type, then (where WebCodecs exist) read the file on the
 *     device and offer a trim. Big, 4K or non-H.264 sources are compressed to
 *     an MP4 under the cap before upload; the source never leaves the device.
 *     Browsers without WebCodecs upload the file as is (≤ 45 MiB).
 *  2. Cut a poster frame from the final file.
 *  3. Upload in 8 MiB parts (lib/clips/uploadClient). The server re-checks all.
 * ═══════════════════════════════════════════════════════════════════════════ */

export type UploadLabels = TrimLabels & {
  titleLabel: string;
  titleHint: string;
  titlePlaceholder: string;
  gameLabel: string;
  gamePlaceholder: string;
  descriptionLabel: string;
  descriptionHint: string;
  descriptionPlaceholder: string;
  fileLabel: string;
  fileHint: string;
  fileHintEditable: string;
  choose: string;
  change: string;
  fileInfo: string;
  analysing: string;
  compressNote: string;
  unsupportedNote: string;
  tooLongToFit: string;
  processFailed: string;
  processing: string;
  submit: string;
  uploading: string;
  finishing: string;
  cancel: string;
  guidelines: string;
};

interface UploadFormProps {
  games: { key: string; name: string }[];
  labels: UploadLabels;
  errors: Record<ClipErrorCode, string>;
}

type Picked = { file: File; mime: VideoMime; url: string };
type Info = { status: "analysing" } | { status: "editable"; probe: Extract<ProbeResult, { ok: true }> } | { status: "as-is"; duration: number | null };
type Phase = "idle" | "processing" | "uploading" | "finishing" | "done";

const field = "clip-notch-sm w-full border border-field-line bg-void px-3 py-2.5 text-bone placeholder:text-bone-faint focus:border-crimson";
const labelCls = "font-display text-xs tracking-[0.14em] text-bone-faint uppercase";

export function UploadForm({ games, labels, errors }: UploadFormProps) {
  const router = useRouter();
  const locale = useLocale();
  const toLocale = useLocalePath();
  const prep = useVideoPrep();

  const [picked, setPicked] = useState<Picked | null>(null);
  const [info, setInfo] = useState<Info | null>(null);
  const [trim, setTrim] = useState({ start: 0, end: 0 });
  const [fileError, setFileError] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [progress, setProgress] = useState(0);

  const busy = phase !== "idle";
  const abortUpload = useRef<(() => void) | null>(null);
  const cancelled = useRef(false);
  const pickToken = useRef(0);
  const pickedUrl = picked?.url;
  const maxBytes = prep.supported ? MAX_SOURCE_BYTES : MAX_CLIP_BYTES;

  useEffect(() => () => {
    if (pickedUrl) URL.revokeObjectURL(pickedUrl);
  }, [pickedUrl]);

  async function onFile(file: File | undefined) {
    const token = ++pickToken.current;
    setFileError(null);
    setError(null);
    setPicked(null);
    setInfo(null);
    if (!file) return;

    const mime = resolveVideoMime(file.type, file.name);
    if (!mime) return setFileError(errors["invalid-type"]);
    if (file.size === 0) return setFileError(errors["invalid-upload"]);
    if (file.size > maxBytes) return setFileError(errors["too-large"]);

    setPicked({ file, mime, url: URL.createObjectURL(file) });
    setInfo({ status: "analysing" });

    const probe = prep.supported ? await prep.probe(file).catch((): ProbeResult => ({ ok: false })) : null;
    if (token !== pickToken.current) return; // another file was picked meanwhile
    if (probe?.ok && probe.canEncode) {
      setInfo({ status: "editable", probe });
      setTrim({ start: 0, end: Math.round(probe.duration * 10) / 10 });
      return;
    }
    // Can't process here: only files already under the cap can go up as they are.
    if (file.size > MAX_CLIP_BYTES) {
      setPicked(null);
      setInfo(null);
      return setFileError(errors["too-large"]);
    }
    const { duration } = await makePoster(file);
    if (token === pickToken.current) setInfo({ status: "as-is", duration });
  }

  const plan = info?.status === "editable" && picked ? planFor(info.probe, picked.file.size, trim.start, trim.end) : null;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy || !picked || !info || info.status === "analysing") return;
    const data = new FormData(e.currentTarget);
    const title = normaliseTitle(data.get("title"));
    const game = String(data.get("game") ?? "");
    const description = String(data.get("description") ?? "");
    if (!title) return setError(errors["invalid-title"]);
    if (!games.some((g) => g.key === game)) return setError(errors["invalid-game"]);
    if ([...description.trim()].length > DESCRIPTION_MAX) return setError(errors["invalid-description"]);
    if (plan === "too-long-to-fit") return setError(fill(labels.tooLongToFit, { max: formatBytes(MAX_CLIP_BYTES, locale) }));

    setError(null);
    setProgress(0);
    cancelled.current = false;

    try {
      let file: Blob = picked.file;
      let fileName = picked.file.name;
      let mime = picked.mime;
      let durationS = info.status === "as-is" ? info.duration : info.probe.duration;

      if (plan && plan !== "as-is") {
        setPhase("processing");
        file = await prep.run(picked.file, plan, (p) => setProgress(Math.min(99, Math.floor(p * 100))));
        fileName = picked.file.name.replace(/\.[^.]+$/, "") + ".mp4";
        mime = "video/mp4";
        durationS = plan.end - plan.start;
        if (cancelled.current) throw new TranscodeError("canceled");
      }

      setPhase("uploading");
      setProgress(0);
      const { blob: poster } = await makePoster(file);
      if (cancelled.current) throw new TranscodeError("canceled");
      const upload = startUpload({
        file,
        fileName,
        mime,
        durationS,
        poster,
        meta: { title, game, description },
        onProgress: (p, ph) => {
          setProgress(p);
          setPhase(ph);
        },
      });
      abortUpload.current = upload.abort;
      const id = await upload.done;
      abortUpload.current = null;
      setPhase("done");
      router.push(toLocale(`/clips/${id}`));
    } catch (err) {
      abortUpload.current = null;
      setPhase("idle");
      setProgress(0);
      if (cancelled.current || (err instanceof TranscodeError && err.code === "canceled")) return;
      if (err instanceof TranscodeError) {
        setError(
          err.code === "too-long-to-fit"
            ? fill(labels.tooLongToFit, { max: formatBytes(MAX_CLIP_BYTES, locale) })
            : labels.processFailed,
        );
      } else {
        setError(errors[err instanceof UploadError ? err.code : "network"]);
      }
    }
  }

  function cancel() {
    cancelled.current = true;
    if (phase === "processing") prep.cancel();
    else abortUpload.current?.();
  }

  const duration = info?.status === "editable" ? info.probe.duration : info?.status === "as-is" ? info.duration : null;
  const fileInfo = picked
    ? fill(labels.fileInfo, { size: formatBytes(picked.file.size, locale), duration: duration ? formatDuration(duration) : "–" })
    : null;
  const hint = prep.supported ? labels.fileHintEditable : labels.fileHint;

  return (
    <form onSubmit={onSubmit} noValidate={false} className="grid gap-6" aria-busy={busy}>
      <label className="grid gap-2">
        <span className={labelCls}>{labels.titleLabel}</span>
        <input
          name="title"
          required
          minLength={TITLE_MIN}
          maxLength={TITLE_MAX}
          placeholder={labels.titlePlaceholder}
          disabled={busy}
          className={field}
          aria-describedby="clip-title-hint"
        />
        <span id="clip-title-hint" className="text-xs text-bone-faint">
          {fill(labels.titleHint, { min: TITLE_MIN, max: TITLE_MAX })}
        </span>
      </label>

      <label className="grid gap-2">
        <span className={labelCls}>{labels.gameLabel}</span>
        <select name="game" required defaultValue="" disabled={busy} className={field}>
          <option value="" disabled>
            {labels.gamePlaceholder}
          </option>
          {games.map((g) => (
            <option key={g.key} value={g.key}>
              {g.name}
            </option>
          ))}
        </select>
      </label>

      <label className="grid gap-2">
        <span className={labelCls}>{labels.descriptionLabel}</span>
        <textarea
          name="description"
          rows={3}
          maxLength={DESCRIPTION_MAX}
          placeholder={labels.descriptionPlaceholder}
          disabled={busy}
          className={`${field} resize-y`}
          aria-describedby="clip-desc-hint"
        />
        <span id="clip-desc-hint" className="text-xs text-bone-faint">
          {fill(labels.descriptionHint, { max: DESCRIPTION_MAX })}
        </span>
      </label>

      <div className="grid gap-2">
        <span className={labelCls} id="clip-file-label">
          {labels.fileLabel}
        </span>
        <label className="clip-notch flex cursor-pointer flex-col items-center justify-center gap-2 border border-dashed border-steel-hi bg-void/50 px-4 py-8 text-center transition-colors hover:border-crimson/60 has-focus-visible:border-crimson has-disabled:cursor-not-allowed">
          <input
            type="file"
            accept={VIDEO_ACCEPT}
            disabled={busy}
            aria-labelledby="clip-file-label"
            aria-describedby="clip-file-hint clip-file-error"
            className="sr-only"
            onChange={(e) => void onFile(e.currentTarget.files?.[0])}
          />
          <span className="font-display text-sm tracking-[0.14em] text-bone uppercase">{picked ? labels.change : labels.choose}</span>
          {picked ? (
            <span className="max-w-full truncate text-sm text-bone-dim" dir="auto">
              {picked.file.name}
            </span>
          ) : null}
          <span id="clip-file-hint" className="text-xs text-bone-faint">
            {fileInfo ?? fill(hint, { max: formatBytes(MAX_CLIP_BYTES, locale) })}
          </span>
        </label>
        <p id="clip-file-error" role="alert" className="text-sm text-rose empty:hidden">
          {fileError}
        </p>
      </div>

      {info?.status === "analysing" && (
        <p role="status" className="text-sm text-bone-dim">
          {labels.analysing}
        </p>
      )}

      {info?.status === "editable" && picked && (
        <>
          <TrimEditor
            src={picked.url}
            duration={info.probe.duration}
            start={trim.start}
            end={trim.end}
            onChange={(start, end) => setTrim({ start, end })}
            labels={labels}
            disabled={busy}
          />
          {plan === "too-long-to-fit" ? (
            <p role="status" className="text-sm text-rose">
              {fill(labels.tooLongToFit, { max: formatBytes(MAX_CLIP_BYTES, locale) })}
            </p>
          ) : plan && plan !== "as-is" && plan.encode ? (
            <p role="status" className="text-sm text-bone-dim">
              {fill(labels.compressNote, { max: formatBytes(MAX_CLIP_BYTES, locale) })}
            </p>
          ) : null}
        </>
      )}

      {info?.status === "as-is" && !prep.supported && (
        <p className="text-sm text-bone-dim">{fill(labels.unsupportedNote, { max: formatBytes(MAX_CLIP_BYTES, locale) })}</p>
      )}

      <p className="text-xs text-bone-faint">{labels.guidelines}</p>

      {busy && (
        <div className="grid gap-2" role="status" aria-live="polite">
          <div
            className="h-2 w-full overflow-hidden bg-steel-line"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
          >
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

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={busy || !picked || !info || info.status === "analysing" || plan === "too-long-to-fit"}
          className="clip-notch-sm inline-flex items-center justify-center gap-2.5 bg-crimson px-6 py-3 font-display text-sm font-semibold tracking-[0.14em] text-white uppercase shadow-crimson-soft transition-all duration-300 hover:bg-crimson-hot hover:shadow-crimson disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
        >
          {labels.submit}
        </button>
        {(phase === "processing" || phase === "uploading") && (
          <button
            type="button"
            onClick={cancel}
            className="clip-notch-sm border border-steel-line px-6 py-3 font-display text-sm tracking-[0.14em] text-bone-dim uppercase hover:text-bone"
          >
            {labels.cancel}
          </button>
        )}
      </div>
    </form>
  );
}

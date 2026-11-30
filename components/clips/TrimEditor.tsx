"use client";

import { useEffect, useId, useRef } from "react";
import { fill } from "@/lib/i18n/config";
import { MIN_CLIP_S } from "@/lib/clips/transcode";

/* Pick the part of a video to keep. Two keyboard-operable sliders (arrow keys
 * move 0.1 s, Page Up/Down 1 s), "set to current frame" buttons, and a preview
 * that starts at the cut-in and stops at the cut-out. */

export type TrimLabels = {
  trimTitle: string;
  trimHint: string;
  start: string;
  end: string;
  setStart: string;
  setEnd: string;
  length: string;
  previewLabel: string;
};

interface Props {
  src: string;
  duration: number;
  start: number;
  end: number;
  onChange: (start: number, end: number) => void;
  labels: TrimLabels;
  disabled?: boolean;
}

/** m:ss.t — tenths, truncated so 12.96 s never reads as 0:13.9. */
const fmt = (s: number) => {
  const tenths = Math.floor(Math.max(0, s) * 10 + 1e-6);
  const whole = Math.floor(tenths / 10);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}.${tenths % 10}`;
};
const round = (s: number) => Math.round(s * 10) / 10;

export function TrimEditor({ src, duration, start, end, onChange, labels, disabled = false }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const uid = useId();
  const max = round(duration);

  // Keep the preview inside the kept section.
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const onTime = () => {
      if (v.currentTime >= end) {
        v.pause();
        v.currentTime = end;
      } else if (v.currentTime < start - 0.05) {
        v.currentTime = start;
      }
    };
    v.addEventListener("timeupdate", onTime);
    return () => v.removeEventListener("timeupdate", onTime);
  }, [start, end]);

  const setStart = (s: number) => {
    const next = Math.max(0, Math.min(round(s), end - MIN_CLIP_S));
    onChange(next, end);
    if (video.current) video.current.currentTime = next;
  };
  const setEnd = (e: number) => {
    const next = Math.min(max, Math.max(round(e), start + MIN_CLIP_S));
    onChange(start, next);
    if (video.current) video.current.currentTime = Math.max(start, next - 1);
  };

  const pct = (s: number) => `${(s / max) * 100}%`;
  const slider =
    "pointer-events-auto h-6 w-full cursor-pointer appearance-none bg-transparent accent-crimson disabled:cursor-not-allowed";

  return (
    <fieldset className="grid gap-3" disabled={disabled}>
      <legend className="font-display text-xs tracking-[0.14em] text-bone-faint uppercase">{labels.trimTitle}</legend>
      <p id={`${uid}-hint`} className="text-xs text-bone-faint">
        {labels.trimHint}
      </p>

      <video
        ref={video}
        src={src}
        controls
        playsInline
        preload="metadata"
        aria-label={labels.previewLabel}
        className="clip-notch-sm aspect-video w-full max-w-2xl bg-black"
      />

      <div className="relative h-2 max-w-2xl bg-steel-line" aria-hidden="true">
        <div className="absolute inset-y-0 bg-crimson" style={{ insetInlineStart: pct(start), width: `calc(${pct(end)} - ${pct(start)})` }} />
      </div>

      <div className="grid max-w-2xl gap-4 sm:grid-cols-2">
        <div className="grid gap-1.5">
          <label htmlFor={`${uid}-start`} className="flex justify-between text-sm text-bone">
            <span>{labels.start}</span>
            <span className="font-mono text-bone-dim" dir="ltr">
              {fmt(start)}
            </span>
          </label>
          <input
            id={`${uid}-start`}
            type="range"
            min={0}
            max={max}
            step={0.1}
            value={start}
            aria-valuetext={fmt(start)}
            aria-describedby={`${uid}-hint`}
            onChange={(e) => setStart(Number(e.currentTarget.value))}
            className={slider}
          />
          <button
            type="button"
            onClick={() => video.current && setStart(video.current.currentTime)}
            className="justify-self-start text-xs text-crimson-hot underline underline-offset-2 hover:text-bone"
          >
            {labels.setStart}
          </button>
        </div>

        <div className="grid gap-1.5">
          <label htmlFor={`${uid}-end`} className="flex justify-between text-sm text-bone">
            <span>{labels.end}</span>
            <span className="font-mono text-bone-dim" dir="ltr">
              {fmt(end)}
            </span>
          </label>
          <input
            id={`${uid}-end`}
            type="range"
            min={0}
            max={max}
            step={0.1}
            value={end}
            aria-valuetext={fmt(end)}
            aria-describedby={`${uid}-hint`}
            onChange={(e) => setEnd(Number(e.currentTarget.value))}
            className={slider}
          />
          <button
            type="button"
            onClick={() => video.current && setEnd(video.current.currentTime)}
            className="justify-self-start text-xs text-crimson-hot underline underline-offset-2 hover:text-bone"
          >
            {labels.setEnd}
          </button>
        </div>
      </div>

      <p className="text-sm text-bone-dim" aria-live="polite">
        {fill(labels.length, { length: fmt(end - start) })}
      </p>
    </fieldset>
  );
}

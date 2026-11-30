"use client";

import { useState } from "react";

/* ═══════════════════════════════════════════════════════════════════════════
 *  MARQUEE
 *  Infinite bilingual band. The track renders its items TWICE and translates
 *  exactly -50%, so the loop point lands on an identical frame and the seam is
 *  invisible. Changing either half without the other breaks the illusion.
 *
 *  The motion is a CSS keyframe; the global prefers-reduced-motion rule in
 *  globals.css freezes it. It also has a pause button (WCAG 2.2.2: anything
 *  that moves for more than 5 seconds needs a way to stop it), and it pauses
 *  while hovered.
 * ═══════════════════════════════════════════════════════════════════════════ */

export interface MarqueeItem {
  text: string;
  /** Japanese accent entry: JP face, accent colour, lang="ja". Flagged
   *  explicitly, because sniffing for CJK would also catch Chinese and
   *  Japanese translations of the phrases. */
  jp?: boolean;
}

interface MarqueeProps {
  items: MarqueeItem[];
  labels: { pause: string; play: string };
  className?: string;
}

export function Marquee({ items, labels, className = "" }: MarqueeProps) {
  const [paused, setPaused] = useState(false);

  return (
    <div className={`group relative border-y border-steel-line bg-steel/40 ${className}`}>
      <div
        className="relative flex overflow-hidden py-3.5"
        // The strings are decorative brand texture and repeat twice in the DOM.
        aria-hidden="true"
        // The loop translates -50% on X, which only seams cleanly in LTR flow.
        // Each item still shapes in its own script direction inside.
        dir="ltr"
      >
        {/* Edge fades so the band dissolves rather than being cut off. */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-void to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-void to-transparent" />

        <div
          className={`animate-marquee flex shrink-0 items-center gap-8 pe-8 whitespace-nowrap group-hover:[animation-play-state:paused] ${
            paused ? "[animation-play-state:paused]" : ""
          }`}
        >
          {[...items, ...items].map((item, i) => (
            <span key={i} className="flex items-center gap-8">
              <span
                lang={item.jp ? "ja" : undefined}
                className={`text-sm tracking-[0.2em] uppercase ${
                  item.jp ? "font-jp text-crimson-hot" : "font-display text-bone-faint"
                }`}
              >
                {item.text}
              </span>
              <span className="size-1 rotate-45 bg-crimson/50" />
            </span>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        aria-label={paused ? labels.play : labels.pause}
        title={paused ? labels.play : labels.pause}
        className="absolute end-2 top-1/2 z-20 grid size-8 -translate-y-1/2 place-items-center bg-void/80 text-bone-faint transition-colors hover:text-bone"
      >
        {paused ? (
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-3.5" fill="currentColor">
            <path d="M8 5v14l11-7z" />
          </svg>
        ) : (
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-3.5" fill="currentColor">
            <path d="M7 5h4v14H7zM13 5h4v14h-4z" />
          </svg>
        )}
      </button>
    </div>
  );
}

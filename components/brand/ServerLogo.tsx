"use client";

import { useEffect, useRef } from "react";

/* ═══════════════════════════════════════════════════════════════════════════
 *  SERVER LOGO — the community's real emblem, animated.
 *
 *  Source: the server's animated GIF (246 frames, 4.8 MB, opaque grey
 *  background). It was first shipped as animated WebP (282 KB / 764 KB), the
 *  heaviest files on every page; it is now a looping H.264 MP4 at two sizes
 *  (≈70 KB / 170 KB) built from the browser-decoded frames with their real
 *  timings, plus a still WebP poster of the first frame (~2 KB / 4 KB).
 *  The grey corners are cropped away by a circular mask with the video scaled
 *  so the emblem's dark disc fills the circle; an inset ring hides the last
 *  antialiased pixel of the edge.
 *
 *  Playback starts from an effect, not the autoplay attribute: React doesn't
 *  reliably render `muted` into server HTML, and browsers only autoplay muted
 *  video. Visitors who prefer reduced motion see the still poster.
 * ═══════════════════════════════════════════════════════════════════════════ */

interface ServerLogoProps {
  /** Rendered diameter in px. ≤ 48 uses the 96px file, larger the 192px. */
  size?: number;
  /** Ember glow around the disc (matches the logo's own orange arcs). */
  glow?: boolean;
  /** Above-the-fold instances (the header) should load the video eagerly. */
  priority?: boolean;
  /** Pass the translated alt (common.brand.emblemAlt). The site name is a
   *  proper noun, so the English default reads acceptably everywhere. */
  alt?: string;
  className?: string;
}

export function ServerLogo({
  size = 40,
  glow = false,
  priority = false,
  alt = "Gamer's Exile emblem",
  className = "",
}: ServerLogoProps) {
  const base = size <= 48 ? "/brand/logo-anim-96" : "/brand/logo-anim-192";
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (reduce.matches) {
        v.pause();
        v.currentTime = 0;
      } else {
        v.muted = true;
        v.play().catch(() => {});
      }
    };
    sync();
    reduce.addEventListener("change", sync);
    return () => reduce.removeEventListener("change", sync);
  }, []);

  return (
    <span
      className={`relative inline-block shrink-0 overflow-hidden rounded-full bg-void ${className}`}
      style={{
        width: size,
        height: size,
        boxShadow: glow
          ? "0 0 18px rgb(255 122 40 / 0.45), 0 0 48px rgb(255 122 40 / 0.2)"
          : undefined,
      }}
    >
      <video
        ref={ref}
        src={`${base}.mp4`}
        poster={`${base}-poster.webp`}
        width={size}
        height={size}
        muted
        loop
        playsInline
        disablePictureInPicture
        disableRemotePlayback
        preload={priority ? "auto" : "metadata"}
        role="img"
        aria-label={alt}
        className="pointer-events-none size-full scale-[1.16] object-cover object-[50%_48%]"
      />
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_0_2px_#07060b]" />
    </span>
  );
}

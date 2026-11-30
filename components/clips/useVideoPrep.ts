"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { canProcessVideo, createTranscoder, type Transcoder } from "@/lib/clips/transcode";

const noSubscribe = () => () => {};

/** The page's transcoder: created on first use, terminated on unmount.
 *  `supported` is false during SSR and in browsers without WebCodecs. */
export function useVideoPrep() {
  const supported = useSyncExternalStore(noSubscribe, canProcessVideo, () => false);
  const tx = useRef<Transcoder | null>(null);
  useEffect(() => () => tx.current?.dispose(), []);
  const get = () => (tx.current ??= createTranscoder());
  return {
    supported,
    probe: (file: Blob) => get().probe(file),
    run: (...args: Parameters<Transcoder["run"]>) => get().run(...args),
    cancel: () => tx.current?.cancel(),
  };
}

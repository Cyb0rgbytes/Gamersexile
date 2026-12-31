"use client";

import { useSyncExternalStore } from "react";

/* The visitor's yes or no to page counts and browser error reports
 * (lib/observe, docs/INTEGRATIONS.md). Kept in localStorage under
 * ge_analytics (listed in lib/legal/cookies.ts), never sent to us. Nothing
 * optional loads until it says "yes"; no choice yet counts as no. */

export type AnalyticsChoice = "yes" | "no";
const KEY = "ge_analytics";
const listeners = new Set<() => void>();
/* For this page only, when storage is blocked. */
let unsaved: AnalyticsChoice | null = null;

function read(): AnalyticsChoice | null {
  try {
    const v = localStorage.getItem(KEY);
    if (v === "yes" || v === "no") return v;
  } catch {
    // Storage blocked: fall through to this page's choice.
  }
  return unsaved;
}

export function saveAnalyticsChoice(choice: AnalyticsChoice): void {
  const before = read();
  unsaved = choice;
  try {
    localStorage.setItem(KEY, choice);
    localStorage.removeItem("ge_cookie_notice"); // the earlier notice's key
  } catch {
    // Asked again next visit.
  }
  listeners.forEach((l) => l());
  // Code that already ran can't be unloaded: start the page again without it.
  if (before === "yes" && choice === "no") location.reload();
}

const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};

/** null = not asked yet; undefined during server render and hydration. */
export function useAnalyticsChoice(): AnalyticsChoice | null | undefined {
  return useSyncExternalStore(subscribe, read, () => undefined);
}

const OPEN = "ge:analytics-choice";
export const askAgain = () => window.dispatchEvent(new Event(OPEN));
export function onAskAgain(cb: () => void) {
  window.addEventListener(OPEN, cb);
  return () => window.removeEventListener(OPEN, cb);
}

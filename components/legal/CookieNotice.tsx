"use client";

import { useState, useSyncExternalStore } from "react";
import { LocaleLink as Link } from "@/components/i18n/LocaleLink";
import type { Dictionary } from "@/lib/i18n/dictionaries";

/* Information notice, not a consent banner: every cookie the site sets is
 * strictly necessary (see /cookies). Dismissal is kept in localStorage, not a
 * cookie. If optional cookies are ever added, replace this with a consent
 * banner offering equal Accept / Reject before anything optional loads. */
const KEY = "ge_cookie_notice";

const readSeen = () => {
  try {
    return localStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
};
const noSubscribe = () => () => {};

export function CookieNotice({ t }: { t: Dictionary["common"]["cookieNotice"] }) {
  // Server render and hydration assume "seen", so the notice never flashes
  // into static HTML; the real value is read on the client.
  const seen = useSyncExternalStore(noSubscribe, readSeen, () => true);
  const [dismissed, setDismissed] = useState(false);
  const show = !seen && !dismissed;

  if (!show) return null;

  const dismiss = () => {
    try {
      localStorage.setItem(KEY, "1");
    } catch {
      // Storage blocked: the notice simply shows again next visit.
    }
    setDismissed(true);
  };

  return (
    <section
      aria-label={t.label}
      className="fixed inset-x-3 bottom-3 z-90 mx-auto flex max-w-3xl flex-col gap-3 border border-steel-hi bg-steel/95 p-4 shadow-2xl backdrop-blur sm:flex-row sm:items-center sm:gap-5"
    >
      <p className="flex-1 text-sm text-bone-dim">
        {t.text}{" "}
        <Link href="/cookies" className="text-crimson-hot underline underline-offset-2 hover:text-bone">
          {t.policy}
        </Link>
      </p>
      <button
        type="button"
        onClick={dismiss}
        className="clip-notch-sm shrink-0 bg-crimson px-5 py-2 font-display text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-crimson-hot"
      >
        {t.ok}
      </button>
    </section>
  );
}

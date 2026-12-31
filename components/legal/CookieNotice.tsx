"use client";

import { useEffect, useRef, useState } from "react";
import { LocaleLink as Link } from "@/components/i18n/LocaleLink";
import { askAgain, onAskAgain, saveAnalyticsChoice, useAnalyticsChoice } from "@/lib/analytics-choice";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { startWhenIdle } from "@/lib/observe/idle";

/* Consent banner for the one optional thing on the site: cookieless page
 * counts and browser error reports. Allow and No thanks are the same size and
 * weight, and nothing optional loads before a yes. "Analytics choice" in the
 * footer opens it again. */
const BTN =
  "clip-notch-sm flex-1 bg-crimson px-5 py-2 font-display text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-crimson-hot sm:flex-none";

export function CookieNotice({ t }: { t: Dictionary["common"]["cookieNotice"] }) {
  const choice = useAnalyticsChoice();
  const [reopened, setReopened] = useState(false);
  const first = useRef<HTMLButtonElement>(null);

  useEffect(() => onAskAgain(() => setReopened(true)), []);
  useEffect(() => {
    if (reopened) first.current?.focus();
  }, [reopened]);
  useEffect(() => {
    if (choice === "yes") startWhenIdle();
  }, [choice]);

  if (choice !== null && !reopened) return null;

  const choose = (value: "yes" | "no") => {
    saveAnalyticsChoice(value);
    setReopened(false);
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
      <div className="flex shrink-0 gap-2.5">
        <button ref={first} type="button" onClick={() => choose("no")} className={BTN}>
          {t.decline}
        </button>
        <button type="button" onClick={() => choose("yes")} className={BTN}>
          {t.allow}
        </button>
      </div>
    </section>
  );
}

/** The footer's way back to the choice. */
export function AnalyticsChoiceButton({ label, className }: { label: string; className?: string }) {
  return (
    <button type="button" onClick={askAgain} className={className}>
      {label}
    </button>
  );
}

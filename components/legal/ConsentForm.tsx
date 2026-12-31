"use client";

import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useId } from "react";
import { LocaleLink as Link } from "@/components/i18n/LocaleLink";
import { buttonClass } from "@/components/teams/fields";
import { richFill } from "@/components/ui/RichText";
import { acceptTerms } from "@/lib/account/actions";
import type { ConsentState } from "@/lib/account/config";
import { useLocale, useLocalePath } from "@/lib/i18n/client";
import type { Dictionary } from "@/lib/i18n/dictionaries";

/* The acceptance step every member passes once per Terms version. Two
 * required boxes (Terms + Privacy, 18+) and one optional, unticked box for
 * news emails. After saving, Clerk's cached user is reloaded so the
 * client-side gate (ConsentRedirect) sees the new version at once. */

type Props = {
  t: Dictionary["auth"]["consent"];
  tTeams: Dictionary["teams"];
  next: string | null;
  marketing: boolean;
};

const boxCls = "mt-0.5 size-5 shrink-0 accent-crimson";
const rowCls = "flex items-start gap-3 text-sm text-bone-dim";
const linkCls = "text-crimson-hot underline underline-offset-2 hover:text-bone";

export function ConsentForm({ t, tTeams, next, marketing }: Props) {
  const [state, action, pending] = useActionState<ConsentState, FormData>(acceptTerms, null);
  const { user } = useUser();
  const router = useRouter();
  const toLocale = useLocalePath();
  const locale = useLocale();
  const uid = useId();

  useEffect(() => {
    if (!state?.ok) return;
    const target = state.next ?? toLocale("/");
    void (user?.reload() ?? Promise.resolve()).finally(() => router.replace(target));
  }, [state, user, router, toLocale]);

  const missing = state && !state.ok ? (state.missing ?? []) : [];
  const error = state && !state.ok && state.error ? tTeams.errors[state.error] : null;

  return (
    <form action={action} noValidate className="space-y-5">
      <input type="hidden" name="locale" value={locale} />
      {next && <input type="hidden" name="next" value={next} />}

      <fieldset className="space-y-4">
        <legend className="sr-only">{t.title}</legend>
        <label className={rowCls}>
          <input
            type="checkbox"
            name="terms"
            required
            aria-invalid={missing.includes("terms")}
            aria-describedby={missing.includes("terms") ? `${uid}-terms-err` : undefined}
            className={boxCls}
          />
          <span>
            {richFill(t.termsLabel, {
              terms: (
                <Link href="/terms" target="_blank" className={linkCls}>
                  {t.termsLink}
                </Link>
              ),
              privacy: (
                <Link href="/privacy" target="_blank" className={linkCls}>
                  {t.privacyLink}
                </Link>
              ),
            })}{" "}
            <span className="text-rose">*</span>
            {missing.includes("terms") && (
              <span id={`${uid}-terms-err`} role="alert" className="mt-1 block text-xs font-medium text-rose">
                {t.termsRequired}
              </span>
            )}
          </span>
        </label>

        <label className={rowCls}>
          <input
            type="checkbox"
            name="age"
            required
            aria-invalid={missing.includes("age")}
            aria-describedby={missing.includes("age") ? `${uid}-age-err` : undefined}
            className={boxCls}
          />
          <span>
            {t.ageLabel} <span className="text-rose">*</span>
            {missing.includes("age") && (
              <span id={`${uid}-age-err`} role="alert" className="mt-1 block text-xs font-medium text-rose">
                {t.ageRequired}
              </span>
            )}
          </span>
        </label>

        <label className={`${rowCls} border-t border-steel-line pt-4`}>
          <input type="checkbox" name="marketing" defaultChecked={marketing} className={boxCls} />
          <span>
            {t.marketingLabel}
            <span className="mt-1 block text-xs text-bone-faint">{t.marketingHint}</span>
          </span>
        </label>
      </fieldset>

      <p className="text-xs text-bone-faint">{t.requiredNote}</p>

      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={pending || state?.ok === true} className={buttonClass.primary}>
          {pending || state?.ok ? t.saving : t.submit}
        </button>
        <Link href="/account" className="text-xs text-bone-dim underline underline-offset-2 hover:text-bone">
          {t.decline}
        </Link>
      </div>
      <p aria-live="polite" className="text-sm font-medium text-rose empty:hidden">
        {error ?? ""}
      </p>
    </form>
  );
}

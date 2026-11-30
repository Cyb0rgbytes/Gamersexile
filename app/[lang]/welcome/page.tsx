import type { Metadata } from "next";
import { AuthUnavailable, SignInPrompt } from "@/components/auth/AuthPanels";
import { PageHeader } from "@/components/layout/PageHeader";
import { ConsentForm } from "@/components/legal/ConsentForm";
import { AUTH_ENABLED, getUserId, syncProfile } from "@/lib/auth";
import { localePath } from "@/lib/i18n/config";
import { getDictionary, getLocale } from "@/lib/i18n/dictionaries";
import { safeNextPath } from "@/lib/teams/config";
import { pageMeta } from "@/lib/teams/meta";

export async function generateMetadata(): Promise<Metadata> {
  const [locale, t] = await Promise.all([getLocale(), getDictionary()]);
  return pageMeta(locale, "/welcome", t.auth.consent.title, t.auth.consent.lead, { noindex: true });
}

export default async function WelcomePage({ searchParams }: PageProps<"/[lang]/welcome">) {
  const [locale, t, sp, userId] = await Promise.all([getLocale(), getDictionary(), searchParams, getUserId()]);
  const tc = t.auth.consent;
  const next = safeNextPath(Array.isArray(sp.next) ? sp.next[0] : sp.next);

  let body: React.ReactNode;
  if (!AUTH_ENABLED) {
    body = <AuthUnavailable t={t.auth} />;
  } else if (!userId) {
    body = <SignInPrompt t={t.auth} redirectTo={localePath(locale, "/welcome")} />;
  } else {
    const profile = await syncProfile();
    body = (
      <div className="clip-notch mx-auto max-w-2xl border border-steel-line bg-steel p-6 sm:p-9">
        <h2 className="font-display text-sm font-bold tracking-[0.16em] text-bone uppercase">{tc.formTitle}</h2>
        <p className="mt-2 mb-6 text-sm text-bone-dim">{tc.formLead}</p>
        <ConsentForm t={tc} tTeams={t.teams} next={next} marketing={profile.marketingOptIn} />
      </div>
    );
  }

  return (
    <>
      <PageHeader eyebrow={{ en: tc.eyebrow, jp: "誓約" }} title={tc.title} lead={tc.lead} watermark="誓" />
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[110rem] px-gutter">{body}</div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SignInPrompt } from "@/components/auth/AuthPanels";
import { EditClipForm } from "@/components/clips/EditClipForm";
import { PageHeader } from "@/components/layout/PageHeader";
import { getUserId } from "@/lib/auth";
import { getClip } from "@/lib/clips/queries";
import { GAMES } from "@/lib/games";
import { localePath } from "@/lib/i18n/config";
import { getDictionary, getLocale } from "@/lib/i18n/dictionaries";
import { pageMeta } from "@/lib/teams/meta";

type Params = Promise<{ lang: string; id: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { id } = await params;
  const [locale, t] = await Promise.all([getLocale(), getDictionary()]);
  return pageMeta(locale, `/clips/${id}/edit`, t.clips.edit.title, t.clips.edit.lead, { noindex: true });
}

export default async function EditClipPage({ params }: { params: Params }) {
  const { id } = await params;
  const [locale, t, userId, clip] = await Promise.all([getLocale(), getDictionary(), getUserId(), getClip(id)]);
  const c = t.clips;
  if (!clip) notFound();

  let body: React.ReactNode;
  if (!userId) {
    body = <SignInPrompt t={t.auth} redirectTo={localePath(locale, `/clips/${id}/edit`)} />;
  } else if (userId !== clip.userId) {
    notFound();
  } else {
    body = (
      <div className="clip-notch mx-auto max-w-2xl border border-steel-line bg-steel p-6 sm:p-9">
        <EditClipForm
          clipId={clip.id}
          initial={{ title: clip.title, game: clip.game, description: clip.description ?? "" }}
          games={GAMES.map((g) => ({ key: g.key, name: g.name }))}
          labels={{ ...c.upload, ...c.edit }}
          errors={c.errors}
        />
      </div>
    );
  }

  return (
    <>
      <PageHeader eyebrow={{ en: c.edit.eyebrow, jp: "編集" }} title={c.edit.title} lead={c.edit.lead} watermark="編" />
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[110rem] px-gutter">{body}</div>
      </section>
    </>
  );
}

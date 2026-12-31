import "server-only";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import type { Locale } from "@/lib/i18n/config";
import { getDictionaryFor } from "@/lib/i18n/dictionaries";
import { SITE } from "@/lib/site";
import { letter, sendEmail } from "./send";

/** Welcomes a new member in the language they joined in, after the response. */
export async function sendWelcome(to: string, userId: string, locale: Locale): Promise<void> {
  const t = (await getDictionaryFor(locale)).email.welcome;
  const { env, ctx } = await getCloudflareContext({ async: true });
  ctx.waitUntil(
    sendEmail(env, {
      to,
      subject: t.subject,
      ...letter({ lang: locale, title: t.title, paragraphs: [t.body, t.invite], button: { label: t.button, url: SITE.discord }, note: t.note }),
      idempotencyKey: `welcome/${userId}`,
    }),
  );
}

import type { Locale } from "@/lib/i18n/config";
import { SITE } from "@/lib/site";

/* Social card (og:image / twitter:image).
 *
 * Static PNGs in public/og/, 1200×630, rendered once from the former
 * next/og route. They are files rather than a route so the Worker no longer
 * bundles next/og (resvg + yoga + a font, ~1.5 MB), which slowed cold starts.
 * Arabic, Chinese and Japanese use the English card: the card's font has no
 * glyphs for those scripts. To change the card, edit the PNGs (keep 1200×630).
 *
 * Pages that set their own `openGraph` replace the layout's whole object, so
 * they must include `images: ogImages(locale)` too. */

const CARD_LOCALES: readonly Locale[] = ["en", "de", "ru", "es", "fr"];

export function ogImages(locale: Locale) {
  const file = CARD_LOCALES.includes(locale) ? locale : "en";
  return [{ url: `/og/${file}.png`, width: 1200, height: 630, alt: `${SITE.name} — ${SITE.tagline}` }];
}

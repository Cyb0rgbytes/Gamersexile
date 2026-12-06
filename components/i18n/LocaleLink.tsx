"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useLocalePath } from "@/lib/i18n/client";

/* Drop-in for next/link. Internal absolute paths ("/teams", "/community#faq")
 * get the current locale prefixed; external URLs, "#hash" and "mailto:" pass
 * through untouched. Use this for every internal link so no component has to
 * know which language it is rendering in.
 *
 * Links to pages rendered on every request (teams, clips, account…) are not
 * prefetched by default: each prefetch is a full server render, and a page
 * view was triggering several of them in the background, slowing the page
 * the visitor is actually on. Static pages keep Next's default prefetch.
 * Pass `prefetch` explicitly to override. */

type Props = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

const DYNAMIC = /^\/(teams|clips|account|admin|welcome|sign-in|sign-up)(\/|$|\?|#)/;

export function LocaleLink({ href, prefetch, ...rest }: Props) {
  const toLocale = useLocalePath();
  return <Link href={toLocale(href)} prefetch={prefetch ?? (DYNAMIC.test(href) ? false : undefined)} {...rest} />;
}

"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useClerkUi } from "@/components/auth/ClerkShell";
import { isAuthPath } from "@/lib/auth/clerk-ui";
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
 * Pass `prefetch` explicitly to override.
 *
 * Sign-in and sign-up get a full page load when Clerk's UI isn't on the page
 * yet (components/auth/ClerkShell). */

type Props = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

const DYNAMIC = /^\/(teams|clips|account|admin|welcome|sign-in|sign-up)(\/|$|\?|#)/;

export function LocaleLink({ href, prefetch, ...rest }: Props) {
  const toLocale = useLocalePath();
  const to = toLocale(href);
  const fullLoad = !useClerkUi() && isAuthPath(href);
  return (
    <Link
      href={to}
      prefetch={prefetch ?? (DYNAMIC.test(href) ? false : undefined)}
      onNavigate={
        fullLoad
          ? (e) => {
              e.preventDefault();
              window.location.assign(to);
            }
          : undefined
      }
      {...rest}
    />
  );
}

import { stripLocale } from "@/lib/i18n/config";

/* Clerk's sign-in forms and user menu are a separate ~300 KB download. Only
 * members and people on the sign-in / sign-up pages ever see them. */

/** A page that renders Clerk's own form. Takes a path with or without a locale. */
export function isAuthPath(path: string): boolean {
  return /^\/(sign-in|sign-up)(\/|$|\?|#)/.test(stripLocale(path));
}

/** Clerk's readable marker cookie: "0" or missing means signed out. It may
 *  carry a per-instance suffix (__client_uat_AbC123). */
export function hasSessionCookie(cookie: string): boolean {
  return /(?:^|;\s*)__client_uat(?:_[\w-]+)?=(?!0(?:;|$))[^;\s]/.test(cookie);
}

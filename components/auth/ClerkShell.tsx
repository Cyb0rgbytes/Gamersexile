"use client";

import { ClerkProvider } from "@clerk/nextjs";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useState, type ComponentProps, type ReactNode } from "react";
import { hasSessionCookie, isAuthPath } from "@/lib/auth/clerk-ui";

/* <ClerkProvider> that downloads Clerk's UI only for members and on the
 * sign-in / sign-up pages. Pages are static and shared by everyone, so the
 * choice is made in the browser, from the session cookie.
 *
 * Clerk reads the option once per page load and throws if one of its
 * components mounts without the UI. So the choice is kept for the whole page
 * load (switching language remounts this provider, but not Clerk itself), and
 * every Clerk component goes through useClerkUi() or <NeedsClerkUi>. */

const ClerkUi = createContext(false);

let chosen: boolean | undefined;

function chooseOnce(pathname: string): boolean {
  if (typeof window === "undefined") return isAuthPath(pathname);
  return (chosen ??= isAuthPath(pathname) || hasSessionCookie(document.cookie));
}

export function ClerkShell({ children, ...props }: ComponentProps<typeof ClerkProvider>) {
  const pathname = usePathname() ?? "/";
  const [ui] = useState(() => chooseOnce(pathname));
  return (
    <ClerkProvider {...props} prefetchUI={ui ? undefined : false}>
      <ClerkUi value={ui}>{children}</ClerkUi>
    </ClerkProvider>
  );
}

/** Whether Clerk's own components can render in this page load. */
export const useClerkUi = () => useContext(ClerkUi);

/** Wraps a sign-in / sign-up form. Reached without the UI (a client-side
 *  navigation), it reloads the page, which then loads it. */
export function NeedsClerkUi({ children }: { children: ReactNode }) {
  const ui = useClerkUi();
  useEffect(() => {
    if (!ui) window.location.reload();
  }, [ui]);
  return ui ? children : null;
}

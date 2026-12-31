"use client";

import { Show, UserButton } from "@clerk/nextjs";
import { useClerkUi } from "@/components/auth/ClerkShell";
import { LocaleLink as Link } from "@/components/i18n/LocaleLink";

/* Header account slot. Rendered only when Clerk is configured (the parent
 * checks AUTH_ENABLED), so it always sits inside <ClerkProvider>. Clerk
 * Core 3 replaced <SignedIn>/<SignedOut> with <Show when="…">. The client
 * <Show> keeps pages static; the server one would read auth per request.
 * Signing in from another tab can reach a page that loaded without Clerk's UI;
 * that page links to the account until its next load. */

const LINK =
  "font-display text-xs font-semibold tracking-[0.16em] whitespace-nowrap text-bone-dim uppercase transition-colors hover:text-crimson-hot";

export function HeaderAuth({ signInLabel, accountLabel }: { signInLabel: string; accountLabel: string }) {
  const clerkUi = useClerkUi();
  return (
    <>
      <Show when="signed-out">
        <Link href="/sign-in" className={LINK}>
          {signInLabel}
        </Link>
      </Show>
      <Show when="signed-in">
        {clerkUi ? (
          <UserButton />
        ) : (
          <Link href="/account" className={LINK}>
            {accountLabel}
          </Link>
        )}
      </Show>
    </>
  );
}

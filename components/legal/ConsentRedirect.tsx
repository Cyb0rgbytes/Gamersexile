"use client";

import { useUser } from "@clerk/nextjs";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useLocalePath } from "@/lib/i18n/client";
import { stripLocale } from "@/lib/i18n/config";
import { LEGAL_UPDATED } from "@/lib/legal/types";

/* Sends a signed-in member who hasn't accepted the current Terms to /welcome.
 * Convenience only: the server refuses every mutation until they accept
 * (lib/consent). Pages that must stay reachable without accepting: the
 * documents themselves, sign-in, and the account page (export / delete). */
const OPEN = ["/welcome", "/privacy", "/terms", "/cookies", "/refunds", "/account", "/sign-in", "/sign-up"];

export function ConsentRedirect() {
  const { isLoaded, isSignedIn, user } = useUser();
  const pathname = usePathname();
  const router = useRouter();
  const toLocale = useLocalePath();

  const accepted = (user?.publicMetadata as { termsVersion?: string } | undefined)?.termsVersion === LEGAL_UPDATED;
  const path = stripLocale(pathname);
  const open = OPEN.some((p) => path === p || path.startsWith(`${p}/`));

  useEffect(() => {
    if (!isLoaded || !isSignedIn || accepted || open) return;
    router.replace(`${toLocale("/welcome")}?next=${encodeURIComponent(pathname)}`);
  }, [isLoaded, isSignedIn, accepted, open, pathname, router, toLocale]);

  return null;
}

"use server";

import { clerkClient } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { syncProfile } from "@/lib/auth";
import { TERMS_VERSION } from "@/lib/consent";
import { getDb, schema } from "@/lib/db";
import { sendWelcome } from "@/lib/email/welcome";
import { DEFAULT_LOCALE, isLocale, localePath } from "@/lib/i18n/config";
import { TeamError, requireSignedIn } from "@/lib/teams/guard";
import { safeNextPath, type ActionState } from "@/lib/teams/config";
import { DELETE_CONFIRM_WORD, type ConsentState } from "./config";
import { deleteUserData } from "./data";

/* Account self-service. Results use the teams ActionState so the shared form
 * components (ConfirmAction, FormStatus) can render them. These never require
 * the current Terms to be accepted: members must always be able to accept,
 * withdraw consent, remove data and leave. */

const nowS = () => Math.floor(Date.now() / 1000);

function fail(e: unknown): ActionState {
  if (e instanceof TeamError) return { ok: false, error: e.code };
  console.error("[account] action failed", e);
  return { ok: false, error: "unknown" };
}

/** Record acceptance of the current Terms and Privacy Policy, the 18+
 *  confirmation and the (optional, separate) news-email choice. */
export async function acceptTerms(_prev: ConsentState, fd: FormData): Promise<ConsentState> {
  const missing = (["terms", "age"] as const).filter((k) => fd.get(k) !== "on");
  if (missing.length) return { ok: false, missing: [...missing] };
  try {
    const userId = await requireSignedIn({ consent: false });
    await syncProfile();
    const marketing = fd.get("marketing") === "on";
    const now = nowS();
    const db = await getDb();
    const before = await db.query.profiles.findFirst({
      where: eq(schema.profiles.userId, userId),
      columns: { marketingOptIn: true, termsAcceptedAt: true },
    });
    await db
      .update(schema.profiles)
      .set({
        termsVersion: TERMS_VERSION,
        termsAcceptedAt: now,
        ageConfirmedAt: now,
        marketingOptIn: marketing,
        ...(before?.marketingOptIn !== marketing ? { marketingChangedAt: now } : {}),
        updatedAt: now,
      })
      .where(eq(schema.profiles.userId, userId));
    // Mirror for the client-side redirect; merges with other public metadata (role).
    const clerk = await clerkClient();
    await clerk.users.updateUserMetadata(userId, { publicMetadata: { termsVersion: TERMS_VERSION } });
    // First acceptance only: this is the moment someone has joined.
    if (!before?.termsAcceptedAt) {
      const locale = String(fd.get("locale") ?? "");
      const to = (await clerk.users.getUser(userId)).primaryEmailAddress?.emailAddress;
      if (to) await sendWelcome(to, userId, isLocale(locale) ? locale : DEFAULT_LOCALE).catch(() => console.error("Welcome email skipped"));
    }
  } catch (e) {
    const r = fail(e);
    return { ok: false, error: r && !r.ok ? r.error : "unknown" };
  }
  revalidatePath("/[lang]/account", "page");
  return { ok: true, next: safeNextPath(fd.get("next")) ?? null };
}

/** Opt in to or out of news emails (the "unsubscribe" switch). */
export async function setMarketingConsent(_prev: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const userId = await requireSignedIn({ consent: false });
    const now = nowS();
    const db = await getDb();
    await db
      .update(schema.profiles)
      .set({ marketingOptIn: fd.get("optIn") === "on", marketingChangedAt: now, updatedAt: now })
      .where(eq(schema.profiles.userId, userId));
  } catch (e) {
    return fail(e);
  }
  revalidatePath("/[lang]/account", "page");
  return { ok: true, notice: "saved" };
}

export async function clearDiscordUsername(): Promise<ActionState> {
  try {
    const userId = await requireSignedIn({ consent: false });
    const db = await getDb();
    await db
      .update(schema.profiles)
      .set({ discordUsername: null, updatedAt: nowS() })
      .where(eq(schema.profiles.userId, userId));
  } catch (e) {
    return fail(e);
  }
  revalidatePath("/[lang]/account", "page");
  revalidatePath("/[lang]/teams", "layout");
  return { ok: true, notice: "saved" };
}

/** Erase the member's data here, then their Clerk account (which signs them
 *  out everywhere). Clerk's user.deleted webhook re-runs the erasure. */
export async function deleteAccount(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const raw = fd.get("locale");
  const locale = typeof raw === "string" && isLocale(raw) ? raw : DEFAULT_LOCALE;
  try {
    const userId = await requireSignedIn({ consent: false });
    if (fd.get("confirmWord") !== DELETE_CONFIRM_WORD) throw new TeamError("confirm-mismatch");
    await deleteUserData(userId, "account");
    const clerk = await clerkClient();
    await clerk.users.deleteUser(userId);
  } catch (e) {
    return fail(e);
  }
  revalidatePath("/[lang]", "layout");
  redirect(localePath(locale, "/"));
}

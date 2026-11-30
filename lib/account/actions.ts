"use server";

import { clerkClient } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { getDb, schema } from "@/lib/db";
import { DEFAULT_LOCALE, isLocale, localePath } from "@/lib/i18n/config";
import { TeamError, requireSignedIn } from "@/lib/teams/guard";
import type { ActionState } from "@/lib/teams/config";
import { DELETE_CONFIRM_WORD } from "./config";
import { deleteUserData } from "./data";

/* Account self-service. Results use the teams ActionState so the shared form
 * components (ConfirmAction, FormStatus) can render them. */

function fail(e: unknown): ActionState {
  if (e instanceof TeamError) return { ok: false, error: e.code };
  console.error("[account] action failed", e);
  return { ok: false, error: "unknown" };
}

export async function clearDiscordUsername(): Promise<ActionState> {
  try {
    const userId = await requireSignedIn();
    const db = await getDb();
    await db
      .update(schema.profiles)
      .set({ discordUsername: null, updatedAt: Math.floor(Date.now() / 1000) })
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
    const userId = await requireSignedIn();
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

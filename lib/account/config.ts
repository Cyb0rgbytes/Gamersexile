import type { TeamErrorCode } from "@/lib/teams/config";

/** Typed to confirm account deletion. Kept in English in every language so
 *  the server can compare it exactly. */
export const DELETE_CONFIRM_WORD = "DELETE";

export type ConsentState =
  | null
  | { ok: true; next: string | null }
  | { ok: false; missing?: ("terms" | "age")[]; error?: TeamErrorCode };

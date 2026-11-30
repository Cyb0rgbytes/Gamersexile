import "server-only";
import { eq } from "drizzle-orm";
import { getDb, schema } from "@/lib/db";
import { LEGAL_UPDATED } from "@/lib/legal/types";

/* ═══════════════════════════════════════════════════════════════════════════
 *  CONSENT — every member must have accepted the current Terms and Privacy
 *  Policy and confirmed they are 18+ before they can post, react, report or
 *  use teams. The record lives in D1 (profiles.*); Clerk publicMetadata
 *  .termsVersion mirrors the version so the browser can send members to
 *  /welcome without a server round trip (components/legal/ConsentRedirect).
 *  Bumping LEGAL_UPDATED asks everyone to accept again.
 * ═══════════════════════════════════════════════════════════════════════════ */

export const TERMS_VERSION = LEGAL_UPDATED;

export async function hasAcceptedTerms(userId: string): Promise<boolean> {
  const db = await getDb();
  const p = await db.query.profiles.findFirst({
    where: eq(schema.profiles.userId, userId),
    columns: { termsVersion: true, ageConfirmedAt: true },
  });
  return p?.termsVersion === TERMS_VERSION && p.ageConfirmedAt !== null;
}

import "server-only";
import { and, asc, eq, inArray, ne, sql } from "drizzle-orm";
import { deleteClipEverywhere } from "@/lib/clips/server";
import { getClipsBucket, getDb, schema } from "@/lib/db";
import { securityEvent } from "@/lib/security/log";

/* ═══════════════════════════════════════════════════════════════════════════
 *  A MEMBER'S DATA — export (right of access / portability) and erasure.
 *  Erasure runs when a member deletes their account here, and again from the
 *  Clerk user.deleted webhook, so it must be safe to run twice.
 * ═══════════════════════════════════════════════════════════════════════════ */

const { profiles, clips, clipReactions, clipReports, teams, teamMembers, teamInvites } = schema;

const iso = (s: number | null | undefined) => (s ? new Date(s * 1000).toISOString() : null);

export async function exportUserData(userId: string) {
  const db = await getDb();
  const [profile, myClips, reactions, reports, memberships, invites] = await Promise.all([
    db.query.profiles.findFirst({ where: eq(profiles.userId, userId) }),
    db.select().from(clips).where(eq(clips.userId, userId)),
    db.select().from(clipReactions).where(eq(clipReactions.userId, userId)),
    db.select().from(clipReports).where(eq(clipReports.userId, userId)),
    db
      .select({ team: teams.name, slug: teams.slug, game: teamMembers.game, role: teamMembers.role, joinedAt: teamMembers.joinedAt, captainId: teams.captainId })
      .from(teamMembers)
      .innerJoin(teams, eq(teams.id, teamMembers.teamId))
      .where(eq(teamMembers.userId, userId)),
    db.select().from(teamInvites).where(eq(teamInvites.createdBy, userId)),
  ]);

  return {
    exportedAt: new Date().toISOString(),
    note: "Sign-in details (email, connected accounts, sessions) are held by our sign-in provider Clerk and are shown in Account > Manage account.",
    userId,
    profile: profile && {
      ...profile,
      createdAt: iso(profile.createdAt),
      updatedAt: iso(profile.updatedAt),
    },
    clips: myClips.map((c) => ({
      id: c.id,
      title: c.title,
      game: c.game,
      description: c.description,
      editedAt: iso(c.editedAt),
      status: c.status,
      sizeBytes: c.sizeBytes,
      durationS: c.durationS,
      reactionsReceived: { respect: c.respectCount, gg: c.ggCount, hype: c.hypeCount, clutch: c.clutchCount, lol: c.lolCount },
      reportsReceived: c.reportCount,
      createdAt: iso(c.createdAt),
    })),
    reactionsGiven: reactions.map((r) => ({ clipId: r.clipId, kind: r.kind, createdAt: iso(r.createdAt) })),
    reportsMade: reports.map((r) => ({ clipId: r.clipId, reason: r.reason, createdAt: iso(r.createdAt) })),
    teams: memberships.map(({ captainId, ...m }) => ({ ...m, captain: captainId === userId, joinedAt: iso(m.joinedAt) })),
    invitesCreated: invites.map((i) => ({ teamId: i.teamId, maxUses: i.maxUses, uses: i.uses, revoked: i.revoked, expiresAt: iso(i.expiresAt), createdAt: iso(i.createdAt) })),
  };
}

const reactionCount = (kind: (typeof schema.REACTIONS)[number]) =>
  sql<number>`(select count(*) from ${clipReactions} where ${clipReactions.clipId} = ${clips.id} and ${clipReactions.kind} = ${kind})`;

/** Remove everything stored about a member. Captaincy of a team passes to
 *  its longest-standing member; a team with no one else is disbanded. */
export async function deleteUserData(userId: string, source: "account" | "webhook") {
  const db = await getDb();

  for (const clip of await db.select().from(clips).where(eq(clips.userId, userId))) {
    await deleteClipEverywhere(clip);
  }

  // Abandoned uploads still waiting under uploads/<userId>/.
  const bucket = await getClipsBucket();
  const pending = await bucket.list({ prefix: `uploads/${userId}/`, limit: 1000 });
  if (pending.objects.length) await bucket.delete(pending.objects.map((o) => o.key));

  // Reactions and reports on other people's clips, then fix their counters.
  const touched = [
    ...new Set([
      ...(await db.select({ id: clipReactions.clipId }).from(clipReactions).where(eq(clipReactions.userId, userId))).map((r) => r.id),
      ...(await db.select({ id: clipReports.clipId }).from(clipReports).where(eq(clipReports.userId, userId))).map((r) => r.id),
    ]),
  ];
  await db.batch([
    db.delete(clipReactions).where(eq(clipReactions.userId, userId)),
    db.delete(clipReports).where(eq(clipReports.userId, userId)),
  ]);
  // D1 allows 100 values per statement.
  for (let i = 0; i < touched.length; i += 90) {
    await db
      .update(clips)
      .set({
        respectCount: reactionCount("respect"),
        ggCount: reactionCount("gg"),
        hypeCount: reactionCount("hype"),
        clutchCount: reactionCount("clutch"),
        lolCount: reactionCount("lol"),
        reportCount: sql`(select count(*) from ${clipReports} where ${clipReports.clipId} = ${clips.id})`,
      })
      .where(inArray(clips.id, touched.slice(i, i + 90)));
  }

  // Teams this member captains.
  for (const team of await db.select().from(teams).where(eq(teams.captainId, userId))) {
    const [heir] = await db
      .select({ userId: teamMembers.userId })
      .from(teamMembers)
      .where(and(eq(teamMembers.teamId, team.id), ne(teamMembers.userId, userId)))
      .orderBy(asc(teamMembers.joinedAt))
      .limit(1);
    if (heir) {
      await db.update(teams).set({ captainId: heir.userId, updatedAt: Math.floor(Date.now() / 1000) }).where(eq(teams.id, team.id));
    } else {
      await db.batch([
        db.delete(teamInvites).where(eq(teamInvites.teamId, team.id)),
        db.delete(teamMembers).where(eq(teamMembers.teamId, team.id)),
        db.delete(teams).where(eq(teams.id, team.id)),
      ]);
    }
  }

  await db.batch([
    db.delete(teamInvites).where(eq(teamInvites.createdBy, userId)),
    db.delete(teamMembers).where(eq(teamMembers.userId, userId)),
    db.delete(profiles).where(eq(profiles.userId, userId)),
  ]);

  securityEvent("account-deleted", { userId, source });
}

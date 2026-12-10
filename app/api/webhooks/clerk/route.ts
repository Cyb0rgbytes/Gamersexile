import { verifyWebhook } from "@clerk/nextjs/webhooks";
import type { NextRequest } from "next/server";
import { deleteUserData } from "@/lib/account/data";
import { securityEvent } from "@/lib/security/log";

/* POST /api/webhooks/clerk — Clerk (via Svix) calls this when an account is
 * created, and when one is deleted anywhere: by the member in Clerk's account
 * page, by an admin in the Clerk dashboard, or by deleteAccount. Both are
 * logged, because Clerk keeps its own event log for one day only. The
 * signature is checked with CLERK_WEBHOOK_SIGNING_SECRET; unsigned or
 * tampered requests are rejected. */
export async function POST(req: NextRequest) {
  let evt: Awaited<ReturnType<typeof verifyWebhook>>;
  try {
    evt = await verifyWebhook(req);
  } catch {
    securityEvent("webhook-rejected", { source: "clerk" });
    return new Response("Invalid signature", { status: 400 });
  }

  if (evt.type === "user.created") {
    securityEvent("account-created", { userId: evt.data.id });
  } else if (evt.type === "user.deleted" && evt.data.id) {
    await deleteUserData(evt.data.id, "webhook");
  }
  return new Response(null, { status: 204 });
}

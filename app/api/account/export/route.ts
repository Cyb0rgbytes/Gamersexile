import { exportUserData } from "@/lib/account/data";
import { requireUserId } from "@/lib/auth";
import { ClipError, errorResponse } from "@/lib/clips/server";
import { isRateLimited } from "@/lib/security/ratelimit";

/* GET /api/account/export — everything the site stores about the signed-in
 * member, as a JSON download (GDPR Art. 15 access / Art. 20 portability). */
export async function GET() {
  try {
    const userId = await requireUserId();
    if (await isRateLimited("actions", userId)) throw new ClipError("too-fast");
    const data = await exportUserData(userId);
    const day = new Date().toISOString().slice(0, 10);
    return new Response(JSON.stringify(data, null, 2), {
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Content-Disposition": `attachment; filename="gamers-exile-data-${day}.json"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    return errorResponse(err);
  }
}

import { createHash, timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { PROFESSIONALS_TAG } from "@/lib/professionals/api";

// Called by the Medivue backend after a professional is added, edited, unpublished or removed, so
// the website shows the change on the next visit instead of waiting for the hourly refresh:
//
//   POST /api/revalidate/professionals
//   Authorization: Bearer <MEDIVUE_REVALIDATE_SECRET>
//
// The whole directory is refreshed (list and every profile), since a change to one profile also
// changes its card in the list. See docs/PROFESSIONALS_API.md.

function secretsMatch(given: string, expected: string): boolean {
  // Hash both so the comparison takes the same time whatever their lengths.
  const a = createHash("sha256").update(given).digest();
  const b = createHash("sha256").update(expected).digest();
  return timingSafeEqual(a, b);
}

export async function POST(request: Request) {
  const secret = process.env.MEDIVUE_REVALIDATE_SECRET?.trim();
  if (!secret) {
    return Response.json({ revalidated: false, message: "Revalidation is not configured on this website." }, { status: 503 });
  }

  const header = request.headers.get("authorization") ?? "";
  const token = header.toLowerCase().startsWith("bearer ") ? header.slice(7).trim() : "";
  if (!token || !secretsMatch(token, secret)) {
    return Response.json({ revalidated: false, message: "Unauthorized." }, { status: 401 });
  }

  // Expire at once rather than serving the old directory while it refreshes: a removed or
  // corrected profile should not be shown again.
  revalidateTag(PROFESSIONALS_TAG, { expire: 0 });

  return Response.json({ revalidated: true, tag: PROFESSIONALS_TAG });
}

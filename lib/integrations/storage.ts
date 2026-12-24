import type { Submission } from ".";

/**
 * Storage. Posts each submission as JSON to SUBMISSIONS_WEBHOOK_URL.
 * To write straight to a database, replace the body of this function with an
 * insert (Prisma, Drizzle, Supabase) and keep the same return values.
 */
export async function storeSubmission(s: Submission): Promise<"sent" | "off"> {
  const url = process.env.SUBMISSIONS_WEBHOOK_URL;
  if (!url) return "off";
  const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(s) });
  if (!res.ok) throw new Error(`Storage answered ${res.status}`);
  return "sent";
}

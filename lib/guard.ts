import { NextResponse } from "next/server";

const WINDOW = 10 * 60_000, LIMIT = 5;
const recent = new Map<string, number[]>();

/**
 * First line of defence for the form routes: requests must come from this
 * website, and one visitor may send five in ten minutes. The count lives in
 * the server's memory, so add a rate limit at the host for firmer protection.
 */
export function refuse(request: Request) {
  const origin = request.headers.get("origin"), host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== host) return NextResponse.json({ error: "Requests must come from the website." }, { status: 403 });
  const now = Date.now(), who = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  for (const [k, times] of recent) if (now - times[times.length - 1] > WINDOW) recent.delete(k);
  const times = (recent.get(who) ?? []).filter((t) => now - t < WINDOW);
  if (times.length >= LIMIT) return NextResponse.json({ error: "Too many requests. Try again later." }, { status: 429 });
  recent.set(who, [...times, now]);
  return null;
}

import type { Email } from "@/lib/emails";
import { sendEmail, sendReceipt } from "./email";
import { storeSubmission } from "./storage";

export type Submission = { kind: "quote" | "contact"; receivedAt: string; replyTo: string; email: Email; receipt: Email; data: unknown };

/**
 * Runs every configured channel. A submission counts as delivered only when at
 * least one channel confirms it, so the site can never claim a message was
 * sent when nobody received it.
 */
export async function deliver(s: Submission): Promise<"delivered" | "not_connected" | "failed"> {
  const results = await Promise.all([sendEmail, storeSubmission].map(async (channel) => {
    try { return await channel(s); }
    catch (error) { console.error(`[${s.kind}] ${channel.name} failed`, error); return "failed" as const; }
  }));
  if (results.includes("sent")) { await sendReceipt(s); return "delivered"; }
  return results.every((r) => r === "off") ? "not_connected" : "failed";
}
export const statusFor = { delivered: 200, not_connected: 501, failed: 502 } as const;

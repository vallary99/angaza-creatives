import type { Submission } from ".";

/** Email notification through Resend's HTTP API. Off until all three variables are set. */
export async function sendEmail(s: Submission): Promise<"sent" | "off"> {
  const { RESEND_API_KEY: key, ENQUIRY_FROM_EMAIL: from, ENQUIRY_TO_EMAIL: to } = process.env;
  if (!key || !from || !to) return "off";
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [to], reply_to: s.replyTo, subject: s.subject, text: s.text }),
  });
  if (!res.ok) throw new Error(`Resend answered ${res.status}`);
  return "sent";
}

import { site } from "@/content/site";
import type { Email } from "@/lib/emails";
import type { Submission } from ".";

const domain = site.email.split("@")[1];

/** Sends through Resend's HTTP API. */
async function send(key: string, mail: Email & { from: string; to: string; replyTo: string }) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: mail.from, to: [mail.to], reply_to: mail.replyTo, subject: mail.subject, html: mail.html, text: mail.text }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Resend answered ${res.status}: ${(await res.text()).slice(0, 300)}`);
}

/** The enquiry, sent to the team. Off until RESEND_API_KEY is set. */
export async function sendEmail(s: Submission): Promise<"sent" | "off"> {
  const { RESEND_API_KEY: key, ENQUIRY_FROM_EMAIL: from, ENQUIRY_TO_EMAIL: to } = process.env;
  if (!key) return "off";
  await send(key, { ...s.email, from: from || `${site.name} Website <website@${domain}>`, to: to || site.email, replyTo: s.replyTo });
  return "sent";
}

/** The confirmation, sent to the visitor. A failure is logged and never undoes a delivered enquiry. */
export async function sendReceipt(s: Submission) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return;
  try { await send(key, { ...s.receipt, from: `${site.name} <${site.email}>`, to: s.replyTo, replyTo: site.email }); }
  catch (error) { console.error(`[${s.kind}] receipt failed`, error); }
}

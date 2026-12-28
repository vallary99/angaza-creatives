import { activeQuoteServices, pricing } from "@/content/pricing";
import { site } from "@/content/site";
import { describeAnswer, describePrice, estimate, money, visibleQuestions } from "@/lib/quote-engine";
import type { ContactRequest, QuoteRequest } from "@/lib/schemas";
import { budgetLabel, contactSubject, contactText, quoteSubject, quoteText, timelineLabel } from "@/lib/summary";

export type Email = { subject: string; html: string; text: string };

/**
 * Email apps ignore style sheets and most web fonts, so the layout is tables
 * with inline styles, and Georgia and Arial stand in for the website's fonts.
 * Everything a visitor typed goes through `esc` before it reaches the HTML.
 */
const wine = "#5a0f1f", cream = "#f8f4ef", dusty = "#c8a49f";
const sans = "font-family:Arial,Helvetica,sans-serif", serif = "font-family:Georgia,'Times New Roman',serif";
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const lines = (s: string) => esc(s).replace(/\r?\n/g, "<br>");
const firstName = (name: string) => name.trim().split(/\s+/)[0];
/** The confirmation goes to an address anyone could type, so only an ordinary name is repeated in it. */
const greetingName = (name: string) => (/^[\p{L}\p{M}'’-]{2,30}$/u.test(firstName(name)) ? firstName(name) : "");
/** 0712 345 678 becomes 254712345678, the form WhatsApp links need. */
const whatsappDigits = (phone: string) => { const d = phone.replace(/\D/g, ""); return d.startsWith("0") && d.length === 10 ? `254${d.slice(1)}` : d; };

const link = (href: string, text: string) => `<a href="${esc(href)}" style="color:${wine};text-decoration:underline">${esc(text)}</a>`;
const label = (t: string) => `<p style="margin:0;${sans};font-size:12px;line-height:1.5;letter-spacing:1px;text-transform:uppercase;color:${wine}">${esc(t)}</p>`;
const heading = (t: string) => `<h1 style="margin:10px 0 0;${serif};font-size:36px;line-height:1.2;font-weight:400;color:${wine};word-break:break-word">${esc(t)}</h1>`;
const para = (html: string) => `<p style="margin:18px 0 0;${sans};font-size:16px;line-height:1.6;color:${wine}">${html}</p>`;
const row = (pad: string, html: string, bg = "#ffffff") => `<tr><td bgcolor="${bg}" style="padding:${pad};background:${bg}">${html}</td></tr>`;
const button = (href: string, text: string, solid: boolean) =>
  `<a href="${esc(href)}" style="display:inline-block;margin:0 8px 12px 0;padding:13px 26px;border:1px solid ${wine};border-radius:99px;${solid ? `background:${wine};color:${cream}` : `color:${wine}`};${sans};font-size:15px;font-weight:700;line-height:1.3;text-decoration:none">${esc(text)}</a>`;
type Row = [label: string, html: string];
const table = (rows: Row[], labelWidth = "36%") => {
  const cell = (last: boolean) => `padding:14px 0;border-top:1px solid ${dusty};${last ? `border-bottom:1px solid ${dusty};` : ""}${sans};font-size:16px;line-height:1.55;color:${wine};vertical-align:top`;
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">${rows.map(([k, v], i) =>
    `<tr><td width="${labelWidth}" style="${cell(i === rows.length - 1)};padding-right:14px">${esc(k)}</td><td style="${cell(i === rows.length - 1)};word-break:break-word">${v}</td></tr>`).join("")}</table>`;
};
const strong = (items: string[]) => `<strong>${items.map(esc).join("<br>")}</strong>`;
const budgetRow = (v: string): Row => { const [, kes, usd] = budgetLabel(v).match(/^(.*?)(?: \((.*)\))?$/)!; return ["Budget", `<strong>${esc(kes)}</strong>${usd ? `<br>${esc(usd)}` : ""}`]; };
const quoteBox = (title: string, text: string) =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td bgcolor="${cream}" style="padding:24px 26px;background:${cream};border-radius:8px">${label(title)}<p style="margin:10px 0 0;${serif};font-size:20px;line-height:1.45;color:${wine};word-break:break-word">${lines(text)}</p></td></tr></table>`;

const page = (preview: string, rows: string, footer: string) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${esc(site.name)}</title></head>
<body style="margin:0;padding:0;background:${cream}">
<div style="display:none;max-height:0;overflow:hidden">${esc(preview)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${cream}" style="background:${cream}"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px">
<tr><td align="center" bgcolor="${wine}" style="padding:34px 24px;background:${wine}"><img src="${esc(site.url)}/images/angaza-email-logo.png" width="190" alt="${esc(site.name)}" style="display:block;border:0;width:190px;height:auto;${serif};font-size:24px;color:${cream}"></td></tr>
${rows}
<tr><td align="center" style="padding:26px 28px 36px;${sans};font-size:13px;line-height:1.7;color:${wine}">${footer}</td></tr>
</table></td></tr></table></body></html>`;

/** Buttons for the team, with the way the visitor asked to be reached first. */
function replyButtons(p: { name: string; email: string; phone: string }, subject: string, method = "Email") {
  const mail = { is: "Email", href: `mailto:${encodeURIComponent(p.email).replace("%40", "@")}?subject=${encodeURIComponent(`Re: ${subject}`)}`, text: `Reply to ${firstName(p.name)}` };
  const chat = { is: "WhatsApp", href: `https://wa.me/${whatsappDigits(p.phone)}`, text: "Open WhatsApp" };
  const call = { is: "Phone", href: `tel:${p.phone.replace(/[^\d+]/g, "")}`, text: `Call ${firstName(p.name)}` };
  return [mail, chat, ...(method === "Phone" ? [call] : [])]
    .sort((a, b) => Number(b.is === method) - Number(a.is === method)).map((b, i) => button(b.href, b.text, i === 0)).join("");
}
const received = (from: string, at: Date) =>
  `Sent from the ${from} at ${esc(site.url.replace(/^https?:\/\/(www\.)?/, ""))}<br>${new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeStyle: "short", timeZone: "Africa/Nairobi" }).format(at)}, Nairobi time`;

/** What the team receives when someone sends the contact form. */
export function contactEmail(c: ContactRequest, at: Date): Email {
  const subject = contactSubject(c);
  return { subject, text: contactText(c), html: page(`${c.company}: ${c.message.slice(0, 120)}`, [
    row("42px 28px 0", label("New website enquiry") + heading(c.name)),
    row("30px 28px 0", quoteBox("Message", c.message)),
    row("30px 28px 0", table([
      ["Company", strong([c.company])], ["Industry", strong([c.industry])], ["Interested in", strong(c.interests)], budgetRow(c.budget),
      ["Reply by", strong([c.method])], ["Email", link(`mailto:${c.email}`, c.email)], ["Phone", link(`tel:${c.phone.replace(/[^\d+]/g, "")}`, c.phone)],
    ])),
    row("30px 28px 32px", replyButtons(c, subject, c.method)),
  ].join("\n"), received("contact form", at)) };
}

/** What the team receives when someone requests a quotation. */
export function quoteEmail(q: QuoteRequest, at: Date): Email {
  const subject = quoteSubject(q), e = estimate({ services: q.services, answers: q.answers, timeline: q.project.timeline }), p = q.person;
  const services = e.services.map((s) => {
    const def = activeQuoteServices.find((x) => x.id === s.id)!, a = q.answers[s.id] ?? {};
    return row("34px 28px 0", `<h2 style="margin:0 0 14px;${serif};font-size:23px;line-height:1.3;font-weight:400;color:${wine}">${esc(s.name)}</h2>` + table([
      ...(pricing.showPrices ? [["Price", strong([s.custom ? "On consultation" : describePrice(s)])] as Row] : []),
      ...visibleQuestions(def, a).map((x): Row => [x.label, `<strong>${lines(describeAnswer(x, a))}</strong>`]),
    ], "58%"));
  });
  return { subject, text: quoteText(q), html: page(`${q.project.business}: ${q.project.description.slice(0, 120)}`, [
    row("42px 28px 0", label("New quotation request") + heading(p.name)),
    row("30px 28px 0", quoteBox("Project description", q.project.description)),
    row("30px 28px 0", table([
      ["Company", strong([q.project.business])], ["Industry", strong([q.project.industry])], ["Timeline", strong([timelineLabel(q.project.timeline)])], budgetRow(q.project.budget),
      ["Email", link(`mailto:${p.email}`, p.email)], ["Phone", link(`tel:${p.phone.replace(/[^\d+]/g, "")}`, p.phone)], ...(p.website ? [["Website", strong([p.website])] as Row] : []),
    ])),
    ...services,
    ...(pricing.showPrices ? [row("34px 28px 0", table([["One-time total", strong([money(e.once)])], ["Monthly total", strong([money(e.monthly)])]]))] : []),
    row("30px 28px 32px", replyButtons(p, subject)),
  ].join("\n"), received("quotation form", at)) };
}

/**
 * The confirmation sent to the visitor. It repeats nothing they typed except an
 * ordinary first name, so nobody can use the form to send their words to
 * someone else from our address.
 */
function receipt(o: { name: string; subject: string; request: string }): Email {
  const name = greetingName(o.name), hello = name ? `Hello ${name},` : "Hello,";
  const paragraphs = [
    "Thank you for getting in touch with us!",
    `We've received your ${o.request} and will be reaching out shortly to arrange a suitable day and time for a discovery call.`,
    "The call will give us an opportunity to learn more about your business, understand your needs and goals, and explore how we can support you.",
    "We look forward to connecting with you!",
  ];
  const team = `The ${site.name} Team`, wa = site.whatsappNumber ? `https://wa.me/${site.whatsappNumber}` : "";
  const mistake = "If you did not contact us, please reply and we will delete your details.";
  return {
    subject: o.subject,
    text: [hello, ...paragraphs, `Best Regards,\n${team}`, ...(wa ? [`Message us on WhatsApp: ${wa}`] : []), [site.tagline, site.email, site.phone].join("\n"), mistake, `Privacy Policy: ${site.url}/privacy`].join("\n\n"),
    html: page(paragraphs[1], row(`42px 28px ${wa ? 0 : 44}px`, heading(hello) + paragraphs.map((x) => para(esc(x))).join("") + para(`Best Regards,<br><strong>${esc(team)}</strong>`))
      + (wa ? row("30px 28px 32px", button(wa, "Message us on WhatsApp", true)) : ""),
      `<span style="${serif};font-size:18px">${esc(site.tagline)}</span><br><br>${link(`mailto:${site.email}`, site.email)}<br>${esc(site.phone)}<br>${esc(site.location)}<br><br>${esc(mistake)}<br>${link(`${site.url}/privacy`, "Privacy Policy")}`),
  };
}
export const contactReceipt = (c: ContactRequest) => receipt({ name: c.name, subject: "We have received your enquiry", request: "enquiry" });
export const quoteReceipt = (q: QuoteRequest) => receipt({ name: q.person.name, subject: "We have received your quotation request", request: "quotation request" });

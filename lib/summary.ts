import { activeQuoteServices, pricing } from "@/content/pricing";
import { budgetRanges } from "@/content/site";
import type { ContactRequest, QuoteRequest } from "@/lib/schemas";
import { describeAnswer, describePrice, estimate, money, visibleQuestions } from "@/lib/quote-engine";

export const budgetLabel = (v: string) => { const b = budgetRanges.find((x) => x.value === v); return b ? (b.usd ? `${b.kes} (${b.usd})` : b.kes) : v; };
export const timelineLabel = (v: string) => pricing.timelines.find((t) => t.value === v)?.label ?? v;

/** Subject lines for the emails, whether the visitor sends them or the site does. */
export const contactSubject = (c: ContactRequest) => `Website Enquiry: ${c.name}`;
export const quoteSubject = (q: QuoteRequest) => `Quotation Request: ${q.person.name}`;

/**
 * Email links and WhatsApp carry plain text only, so capitals, spacing and
 * bullets do the layout. Groups are separated by one blank line.
 */
const group = (title: string, lines: string[]) => [title.toUpperCase(), ...lines].join("\n");
const bullets = (items: string[]) => items.map((x) => `• ${x}`);

/** Plain-text version of a quote, used for email, WhatsApp and copy. */
export function quoteText(q: QuoteRequest) {
  const e = estimate({ services: q.services, answers: q.answers, timeline: q.project.timeline });
  const out = [
    group("Contact details", [`Name: ${q.person.name}`, `Company: ${q.project.business}`, `Email: ${q.person.email}`, `Phone: ${q.person.phone}`, ...(q.person.website ? [`Website: ${q.person.website}`] : [])]),
    group("Project details", [`Industry: ${q.project.industry}`, `Timeline: ${timelineLabel(q.project.timeline)}`, `Budget: ${budgetLabel(q.project.budget)}`]),
    group("Project description", [q.project.description]),
  ];
  for (const s of e.services) {
    const def = activeQuoteServices.find((x) => x.id === s.id)!, a = q.answers[s.id] ?? {};
    out.push(group(s.name, [
      ...(pricing.showPrices ? [`Price: ${s.custom ? "on consultation" : describePrice(s)}`] : []),
      ...bullets(visibleQuestions(def, a).map((x) => `${x.label} ${describeAnswer(x, a)}`)),
    ]));
  }
  if (pricing.showPrices) out.push(group("Estimate", [
    ...(e.surcharge ? [`Urgent timeline: ${money(e.surcharge)}`] : []),
    `One-time total: ${money(e.once)}`, `Monthly total: ${money(e.monthly)}`, "", pricing.disclaimer,
  ]));
  return out.join("\n\n");
}

/** Plain-text version of an enquiry, used for email, WhatsApp and copy. */
export const contactText = (c: ContactRequest) => [
  group("Contact details", [`Name: ${c.name}`, `Company: ${c.company}`, `Email: ${c.email}`, `Phone: ${c.phone}`, `Preferred contact: ${c.method}`]),
  group("Project details", [`Industry: ${c.industry}`, `Budget: ${budgetLabel(c.budget)}`]),
  group("Services of interest", bullets(c.interests)),
  group("Message", [c.message]),
].join("\n\n");

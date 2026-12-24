import { activeQuoteServices, pricing } from "@/content/pricing";
import { budgetRanges } from "@/content/site";
import type { ContactRequest, QuoteRequest } from "@/lib/schemas";
import { describeAnswer, describePrice, estimate, money, visibleQuestions } from "@/lib/quote-engine";

export const budgetLabel = (v: string) => { const b = budgetRanges.find((x) => x.value === v); return b ? (b.usd ? `${b.kes} (${b.usd})` : b.kes) : v; };
export const timelineLabel = (v: string) => pricing.timelines.find((t) => t.value === v)?.label ?? v;

/** Plain-text version of a quote, used for email, WhatsApp and copy. */
export function quoteText(q: QuoteRequest) {
  const e = estimate({ services: q.services, answers: q.answers, timeline: q.project.timeline });
  const out = [`Quotation request: ${q.project.business}`, "",
    `${q.person.name}, ${q.person.company}`, q.person.email, q.person.phone, ...(q.person.website ? [q.person.website] : []), "",
    `Industry: ${q.project.industry}`, `Timeline: ${timelineLabel(q.project.timeline)}`, `Budget: ${budgetLabel(q.project.budget)}`, "", q.project.description, ""];
  for (const s of e.services) {
    const def = activeQuoteServices.find((x) => x.id === s.id)!, a = q.answers[s.id] ?? {};
    out.push(pricing.showPrices ? `${s.name}: ${s.custom ? "priced on consultation" : describePrice(s)}` : s.name);
    for (const x of visibleQuestions(def, a)) out.push(`  - ${x.label} ${describeAnswer(x, a)}`);
    out.push("");
  }
  if (!pricing.showPrices) return out.join("\n").trim();
  if (e.surcharge) out.push(`Urgent timeline: ${money(e.surcharge)}`);
  out.push(`Estimated one-time total: ${money(e.once)}`, `Estimated monthly total: ${money(e.monthly)}`, "", pricing.disclaimer);
  return out.join("\n");
}

export const contactText = (c: ContactRequest) => [`Enquiry from ${c.name}, ${c.company}`, c.email, c.phone, "",
  `Industry: ${c.industry}`, `Interested in: ${c.interests.join(", ")}`, `Budget: ${budgetLabel(c.budget)}`, `Reply by: ${c.method}`, "", c.message].join("\n");

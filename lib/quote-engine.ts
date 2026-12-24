import { activeQuoteServices, pricing, type Match, type Money, type Question, type QuoteService } from "@/content/pricing";

export type Answer = string | string[] | number;
export type Answers = Record<string, Answer>;
export type QuoteInput = { services: string[]; answers: Record<string, Answers>; timeline?: string };

export type Line = { label: string; once: number; monthly: number };
export type ServiceEstimate = {
  id: string; name: string; lines: Line[]; once: number; monthly: number;
  custom: boolean; missing: string[]; note?: string;
};
export type Estimate = {
  services: ServiceEstimate[]; once: number; monthly: number;
  surcharge: number; surchargeRate: number; complete: boolean; hasCustom: boolean;
};
export type Currency = "KES" | "USD";

const matches = (m: Match | undefined, a: Answers) => !m || m.in.includes(String(a[m.question] ?? ""));

/** Count questions always have a value: until it is touched, it is their starting number. */
export function valueOf(q: Question, a: Answers): Answer | undefined {
  const v = a[q.id];
  if (q.type !== "count") return v;
  const n = typeof v === "number" && Number.isFinite(v) ? v : q.start;
  return Math.min(q.max, Math.max(q.min, Math.round(n)));
}

export const visibleQuestions = (s: QuoteService, a: Answers): Question[] =>
  s.questions.filter((q) => matches(q.showIf, a));

function isAnswered(q: Question, a: Answers) {
  const v = a[q.id];
  if (q.optional || q.type === "count") return true;
  if (q.type === "multi") return Array.isArray(v) && v.length > 0;
  if (q.type === "single") return q.options.some((o) => o.value === v);
  return typeof v === "string" && v.trim().length > 2;
}

const plural = (n: number, noun: string) =>
  n === 1 ? `1 ${noun}` : noun.includes(" of ") ? `${n} ${noun.replace(" of ", "s of ")}` : `${n} ${noun}s`;

export function estimateService(s: QuoteService, a: Answers): ServiceEstimate {
  const lines: Line[] = [];
  const add = (label: string, m: Money | undefined, times = 1) => {
    const once = (m?.once ?? 0) * times, monthly = (m?.monthly ?? 0) * times;
    if (once || monthly) lines.push({ label, once, monthly });
  };
  const shown = visibleQuestions(s, a);
  for (const q of shown) {
    if (q.type === "single") {
      const o = q.options.find((x) => x.value === a[q.id]);
      if (!o || !matches(o.when, a)) continue;
      const per = o.per ? shown.find((x) => x.id === o.per) : undefined;
      const n = o.per ? (per ? Number(valueOf(per, a)) : 1) : 1;
      const name = q.line ?? o.label;
      add(o.per ? `${name}, ${plural(n, "page")}` : name, o.price, n);
    } else if (q.type === "multi") {
      const picked = Array.isArray(a[q.id]) ? (a[q.id] as string[]).filter((v) => q.options.some((o) => o.value === v)) : [];
      for (const v of picked) { const o = q.options.find((x) => x.value === v)!; add(o.label, o.price); }
      const extra = picked.length - (q.included ?? 0);
      const rate = q.extraBy ? q.extraBy.rates[String(a[q.extraBy.question])] : q.extra;
      if (extra > 0) add(`${q.line ?? q.label} (${extra})`, rate, extra);
    } else if (q.type === "count") {
      const n = Number(valueOf(q, a)), extra = n - (q.included ?? 0);
      const rate = q.unitBy ? q.unitBy.rates[String(a[q.unitBy.question])] : q.unit;
      if (extra > 0) add(q.included ? `${plural(extra, `extra ${q.noun}`)}` : plural(n, q.noun), rate, extra);
    }
  }
  const missing = shown.filter((q) => !isAnswered(q, a)).map((q) => q.id);
  const once = lines.reduce((t, l) => t + l.once, 0), monthly = lines.reduce((t, l) => t + l.monthly, 0);
  // Everything set to zero is an unfinished configuration, not a free service.
  if (!missing.length && !s.custom && !once && !monthly) missing.push(shown[0].id);
  return { id: s.id, name: s.name, lines, once, monthly, custom: !!s.custom, missing, note: s.note };
}

export function estimate(input: QuoteInput): Estimate {
  const services = activeQuoteServices
    .filter((s) => input.services.includes(s.id))
    .map((s) => estimateService(s, input.answers[s.id] ?? {}));
  const base = services.reduce((t, s) => t + s.once, 0);
  const surchargeRate = pricing.timelines.find((t) => t.value === input.timeline)?.onceSurcharge ?? 0;
  const surcharge = Math.round(base * surchargeRate);
  return {
    services, once: base + surcharge, monthly: services.reduce((t, s) => t + s.monthly, 0),
    surcharge, surchargeRate,
    complete: services.length > 0 && services.every((s) => s.missing.length === 0),
    hasCustom: services.some((s) => s.custom),
  };
}

/** The lowest price a service can come to, found from its own rules so it never goes stale. */
export function startingPrice(s: QuoteService): { once: number; monthly: number } | null {
  if (s.custom) return null;
  let best: { once: number; monthly: number } | null = null;
  const singles = s.questions.filter((q) => q.type === "single");
  const walk = (i: number, a: Answers) => {
    if (i === singles.length) {
      const e = estimateService(s, a);
      const total = e.once + e.monthly;
      if (total > 0 && (!best || total < best.once + best.monthly)) best = { once: e.once, monthly: e.monthly };
      return;
    }
    const q = singles[i];
    if (q.type === "single") for (const o of q.options) walk(i + 1, { ...a, [q.id]: o.value });
  };
  const base: Answers = {};
  for (const q of s.questions) {
    if (q.type === "count") base[q.id] = Math.max(q.min, q.included ?? 0, q.included === undefined && q.min === 0 && !Object.values(base).includes(1) ? 1 : 0);
    if (q.type === "multi" && !q.optional) base[q.id] = [q.options[0].value];
  }
  walk(0, base);
  return best;
}

export function money(kes: number, currency: Currency = "KES") {
  const n = currency === "USD" ? Math.round(kes / pricing.usdRate) : Math.round(kes);
  return currency === "USD" ? `$${n.toLocaleString("en-US")}` : `KES ${n.toLocaleString("en-US")}`;
}

export function describePrice(p: { once: number; monthly: number }, c: Currency = "KES") {
  const parts = [];
  if (p.once) parts.push(money(p.once, c));
  if (p.monthly) parts.push(`${money(p.monthly, c)} a month`);
  return parts.join(" plus ") || money(0, c);
}

export function describeAnswer(q: Question, a: Answers): string {
  const v = valueOf(q, a);
  if (q.type === "single") return q.options.find((o) => o.value === v)?.label ?? "Not answered";
  if (q.type === "multi") {
    const picked = Array.isArray(v) ? v : [];
    return picked.map((x) => q.options.find((o) => o.value === x)?.label).filter(Boolean).join(", ") || "None";
  }
  return String(v ?? "Not answered");
}

"use client";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { Check, Plus } from "lucide-react";
import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { SelectField, TextArea, TextField } from "@/components/ui/Fields";
import { SubmitOutcome } from "@/components/ui/NotConnected";
import { activeQuoteServices, pricing } from "@/content/pricing";
import { budgetRanges, industries } from "@/content/site";
import { countLead } from "@/lib/analytics";
import { clearDraft, useDraft } from "@/lib/drafts";
import { describePrice, estimate, startingPrice, visibleQuestions, type Answer } from "@/lib/quote-engine";
import { personSchema, projectSchema } from "@/lib/schemas";
import { submitQuote, type SubmitResult } from "@/lib/submit";
import { budgetLabel, quoteSubject, quoteText } from "@/lib/summary";
import { emptyQuote, toRequest, type QuoteDraft, type QuoteFields } from "./draft";
import { QuestionField } from "./QuestionField";
import { Quotation } from "./Quotation";
import { Totals } from "./Summary";

const fieldsSchema = projectSchema.extend(personSchema.omit({ company: true }).shape);
const timelines = pricing.timelines.map((t) => ({ value: t.value, label: pricing.showPrices && t.onceSurcharge ? `${t.label} (adds ${t.onceSurcharge * 100}% to one-time work)` : t.label }));
const heading = "text-[clamp(1.9rem,1.5rem+1.6vw,2.9rem)]";
const plural = (n: number) => `${n} ${n === 1 ? "question" : "questions"} to answer`;

/** Waits for the saved draft, so the fields start with what the visitor already typed. */
export function QuoteBuilder() {
  const draft = useDraft<QuoteDraft>("quote", emptyQuote);
  return <MotionConfig reducedMotion="user"><QuoteForm key={draft.ready ? "ready" : "loading"} {...draft} /></MotionConfig>;
}

function QuoteForm({ value: d, patch, set, ready }: ReturnType<typeof useDraft<QuoteDraft>>) {
  const { register, trigger, subscribe, formState: { errors } } = useForm<QuoteFields>({ resolver: zodResolver(fieldsSchema), defaultValues: { ...emptyQuote.fields, ...d.fields }, mode: "onSubmit", reValidateMode: "onChange" });
  const [tried, setTried] = useState(false);
  const [opened, setOpened] = useState<string | null>();
  const [sending, setSending] = useState(false);
  const [outcome, setOutcome] = useState<SubmitResult | null>(null);
  const onFields = useCallback((fields: QuoteFields) => patch({ fields }), [patch]);
  useEffect(() => subscribe({ formState: { values: true }, callback: (s) => onFields(s.values) }), [subscribe, onFields]);

  const chosen = activeQuoteServices.filter((s) => d.services.includes(s.id));
  const services = chosen.map((s) => s.id);
  const e = useMemo(() => estimate({ services: d.services.filter((id) => activeQuoteServices.some((s) => s.id === id)), answers: d.answers, timeline: d.fields.timeline }), [d.services, d.answers, d.fields.timeline]);
  const missing = (id: string) => e.services.find((s) => s.id === id)?.missing ?? [];
  /** Until the visitor opens a service themselves, the first one is open. */
  const open = opened === undefined || (opened && !services.includes(opened)) ? services[0] : opened;
  const projectDone = projectSchema.safeParse(d.fields).success, personDone = personSchema.omit({ company: true }).safeParse(d.fields).success;
  const complete = e.complete && projectDone && personDone;
  const request = toRequest({ ...d, services });

  const toggle = (id: string) => set((q) => ({ ...q, services: q.services.includes(id) ? q.services.filter((x) => x !== id) : [...q.services, id] }));
  const answer = (service: string, id: string, v: Answer) => set((q) => ({ ...q, answers: { ...q.answers, [service]: { ...q.answers[service], [id]: v } } }));
  const focus = (id: string) => setTimeout(() => {
    const el = document.getElementById(id); el?.scrollIntoView({ block: "center" });
    (el?.querySelector<HTMLElement>("input, textarea") ?? el)?.focus({ preventScroll: true });
  }, 60);
  const submit = async (ev: FormEvent) => {
    ev.preventDefault(); setTried(true);
    const gap = chosen.find((s) => missing(s.id).length);
    if (!services.length || gap) {
      void trigger();
      if (gap) setOpened(gap.id);
      return focus(gap ? `q-${gap.id}-${missing(gap.id)[0]}` : "service-choices");
    }
    if (!(await trigger(undefined, { shouldFocus: true }))) return;
    setSending(true);
    const result = await submitQuote(request);
    if (result === "delivered") countLead("quotation");
    setOutcome(result); setSending(false);
  };
  const f = (n: keyof QuoteFields) => ({ id: `quote-${n}`, error: errors[n]?.message, ...register(n) });

  if (outcome) {
    const restart = () => { clearDraft("quote"); set(emptyQuote); setOutcome(null); setTried(false); };
    return (
      <div className="wrap max-w-4xl! py-20 sm:py-32">
        <SubmitOutcome result={outcome} name={request.person.name} subject={quoteSubject(request)} text={quoteText(request)} sent={`Your request has been sent. We will review your requirements and reply with a detailed quotation at ${request.person.email}.`}>
          <button type="button" className="link mt-7 block" onClick={outcome === "delivered" ? restart : () => setOutcome(null)}>{outcome === "delivered" ? "Start a new request" : "Return to my request"}</button>
        </SubmitOutcome>
      </div>
    );
  }

  const progress = [
    ...chosen.map((s) => ({ id: `configure-${s.id}`, label: s.name, done: !missing(s.id).length, todo: plural(missing(s.id).length), show: () => setOpened(s.id) })),
    { id: "project", label: "Your project", done: projectDone, todo: "To complete", show: undefined },
    { id: "details", label: "Your details", done: personDone, todo: "To complete", show: undefined },
  ];

  return (
    <form noValidate onSubmit={submit} aria-label="Quotation request" aria-busy={!ready} className="wrap grid gap-16 py-20 sm:py-28 lg:grid-cols-[1fr_21rem] lg:gap-20 xl:gap-28">
      <div className="grid min-w-0 gap-20 sm:gap-28">
        <fieldset id="service-choices" data-missing={tried && !services.length ? "" : undefined} className="relative" aria-describedby={tried && !services.length ? "service-error" : "service-intro"}>
          <legend className={`font-display ${heading}`}>Select your services</legend>
          <p id="service-intro" className="mt-3 mb-9 text-lead">Choose as many as you require.</p>
          {tried && !services.length && <p id="service-error" className="sr-only">Choose at least one service.</p>}
          <div className="grid gap-3 sm:grid-cols-2">
            {activeQuoteServices.map((s) => {
              const from = pricing.showPrices && startingPrice(s);
              return (
                <label key={s.id} className="group flex items-start justify-between gap-5 rounded-lg border border-dusty p-6 transition-colors duration-300 hover:border-wine has-checked:border-wine has-checked:bg-wine has-checked:text-cream has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-wine">
                  <span><span className="block text-[1.3rem] leading-tight font-medium tracking-[-0.015em]">{s.name}</span><span className="mt-2 block leading-snug">{s.summary}</span>
                    {from && <span className="mt-3 block font-medium">From {describePrice(from, d.currency)}</span>}</span>
                  <input id={`service-${s.id}`} type="checkbox" className="sr-only" checked={services.includes(s.id)} onChange={() => toggle(s.id)} />
                  <span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-full border border-current text-wine group-has-checked:border-cream group-has-checked:bg-cream"><Check size={16} strokeWidth={2.5} className="opacity-0 group-has-checked:opacity-100" /></span>
                </label>
              );
            })}
          </div>
        </fieldset>

        {chosen.length > 0 && (
          <section aria-labelledby="requirements">
            <h2 id="requirements" className={heading}>Define your requirements</h2>
            <p className="mt-3 mb-9 text-lead">A few considered questions for each service you selected.</p>
            <div className="border-b border-dusty">
              {chosen.map((s) => {
                const a = d.answers[s.id] ?? {}, gaps = missing(s.id), on = open === s.id;
                return (
                  <section key={s.id} id={`configure-${s.id}`} aria-label={s.name} className="scroll-mt-24 border-t border-dusty">
                    <h3><button type="button" aria-expanded={on} aria-controls={on ? `panel-${s.id}` : undefined} onClick={() => setOpened(on ? null : s.id)} className="flex w-full items-center justify-between gap-5 py-6 text-left">
                      <span className="text-head">{s.name}</span>
                      <span className="flex shrink-0 items-center gap-4 text-base font-normal tracking-normal"><span className="max-sm:sr-only">{gaps.length ? plural(gaps.length) : "Complete"}</span>
                        <span aria-hidden className={`grid size-11 place-items-center rounded-full border border-wine transition-colors ${on ? "bg-wine text-cream" : ""}`}><Plus size={18} strokeWidth={1.5} className={`transition-transform duration-300 ${on ? "rotate-45" : ""}`} /></span></span>
                    </button></h3>
                    <AnimatePresence initial={false}>
                      {on && (
                        <motion.div id={`panel-${s.id}`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }} className="-mx-1 overflow-hidden px-1">
                          <div className="grid gap-10 pt-4 pb-14">
                            {s.note && <p className="max-w-xl">{s.note}</p>}
                            {visibleQuestions(s, a).map((q) => (
                              <QuestionField key={q.id} service={s.id} question={q} answers={a} onChange={(v) => answer(s.id, q.id, v)}
                                error={tried && gaps.includes(q.id) ? (q.type === "multi" ? "Choose at least one." : q.type === "text" ? "Describe what you need." : q.type === "count" ? "Everything here is set to zero. Add at least one item, or remove this service." : "Choose an answer.") : undefined} />
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </section>
                );
              })}
            </div>
          </section>
        )}

        <section id="project" aria-labelledby="project-title" className="scroll-mt-28">
          <h2 id="project-title" className={heading}>About your project</h2>
          <div className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2">
            <TextField label="Business name" autoComplete="organization" {...f("business")} />
            <SelectField label="Industry" options={industries.map((x) => ({ value: x, label: x }))} {...f("industry")} />
            <SelectField label="Preferred timeline" options={timelines} {...f("timeline")} />
            <SelectField label="Estimated budget" options={budgetRanges.map((b) => ({ value: b.value, label: budgetLabel(b.value) }))} {...f("budget")} />
            <div className="sm:col-span-2"><TextArea label="Project description" placeholder="What would you like to achieve, and for whom?" {...f("description")} /></div>
          </div>
        </section>

        <section id="details" aria-labelledby="details-title" className="scroll-mt-28">
          <h2 id="details-title" className={heading}>Your details</h2>
          <div className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2">
            <TextField label="Full name" autoComplete="name" {...f("name")} />
            <TextField label="Business email" type="email" autoComplete="email" {...f("email")} />
            <TextField label="Phone number" type="tel" autoComplete="tel" placeholder="+254 712 345 678" {...f("phone")} />
            <TextField label="Website" optional inputMode="url" autoComplete="url" placeholder="company.co.ke" {...f("website")} />
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-5"><Button type="submit" disabled={sending} className="px-9">{sending ? "Sending" : "Send my request"}</Button><p className="max-w-xs text-[0.95rem]">We use your details to prepare your quotation. Read our <Link className="link" href="/privacy">Privacy Policy</Link>.</p></div>
        </section>
        {pricing.showPrices && complete && <Quotation draft={{ ...d, services }} estimate={e} onCurrency={(currency) => patch({ currency })} />}
      </div>

      <aside aria-label="Your request" className="hidden rounded-lg bg-wine p-9 text-cream lg:sticky lg:top-28 lg:block lg:max-h-[calc(100svh-8.5rem)] lg:self-start lg:overflow-y-auto">
        <h2 className="text-[1.9rem]">Your request</h2>
        {!chosen.length && <p className="mt-3">Your selected services will appear here.</p>}
        <ul className="mt-7">
          {progress.map((x) => (
            <li key={x.id} className="border-t border-dusty/50"><a href={`#${x.id}`} onClick={(ev) => { ev.preventDefault(); x.show?.(); setTimeout(() => document.getElementById(x.id)?.scrollIntoView(), x.show ? 340 : 0); }} className="group flex items-center justify-between gap-4 py-4">
              <span><span className="block font-medium group-hover:underline">{x.label}</span><span className="block text-[0.95rem]">{x.done ? "Complete" : x.todo}</span></span>
              <span aria-hidden className={`grid size-6 shrink-0 place-items-center rounded-full border border-cream ${x.done ? "bg-cream text-wine" : ""}`}>{x.done && <Check size={14} strokeWidth={2.5} />}</span>
            </a></li>
          ))}
        </ul>
        {pricing.showPrices && <div className="border-t border-dusty/50 pt-7"><Totals e={e} c={d.currency} /></div>}
      </aside>
    </form>
  );
}

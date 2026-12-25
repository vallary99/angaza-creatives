"use client";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { ChoiceTile, FieldError, SelectField, TextArea, TextField } from "@/components/ui/Fields";
import { SubmitOutcome } from "@/components/ui/NotConnected";
import { quoteServices } from "@/content/pricing";
import { budgetRanges, contactMethods, industries } from "@/content/site";
import { countLead } from "@/lib/analytics";
import { clearDraft, readDraft, saveDraft } from "@/lib/drafts";
import { contactSchema, type ContactRequest } from "@/lib/schemas";
import { submitContact, type SubmitResult } from "@/lib/submit";
import { budgetLabel, contactSubject, contactText } from "@/lib/summary";

const empty: ContactRequest = { name: "", email: "", phone: "", company: "", industry: "", interests: [], budget: "", method: "", message: "" };

export function ContactForm() {
  const form = useForm<ContactRequest>({ resolver: zodResolver(contactSchema), defaultValues: empty, mode: "onSubmit" });
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset, subscribe } = form;
  const [outcome, setOutcome] = useState<{ result: SubmitResult; data: ContactRequest } | null>(null);
  useEffect(() => {
    const saved = readDraft<ContactRequest>("contact"); if (saved) reset({ ...empty, ...saved });
    return subscribe({ formState: { values: true }, callback: ({ values }) => saveDraft("contact", values) });
  }, [reset, subscribe]);

  const onSubmit = async (data: ContactRequest) => {
    const result = await submitContact(data);
    setOutcome({ result, data });
    if (result === "delivered") { countLead("enquiry"); reset(empty); clearDraft("contact"); }
  };
  if (outcome) {
    return (
      <SubmitOutcome result={outcome.result} name={outcome.data.name} subject={contactSubject(outcome.data)} text={contactText(outcome.data)} sent={`Your enquiry has been sent. We will reply ${outcome.data.method === "Email" ? `by email at ${outcome.data.email}` : `${outcome.data.method === "Phone" ? "by phone" : "on WhatsApp"} at ${outcome.data.phone}`}.`}>
        <button type="button" className="link mt-7 block text-wine" onClick={() => setOutcome(null)}>{outcome.result === "delivered" ? "Send another enquiry" : "Back to my details"}</button>
      </SubmitOutcome>
    );
  }
  const f = (n: keyof ContactRequest) => ({ id: `contact-${n}`, error: errors[n]?.message as string | undefined, ...register(n) });
  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} aria-label="Enquiry form" className="grid gap-x-8 gap-y-9 sm:grid-cols-2">
      <TextField label="Full name" autoComplete="name" {...f("name")} />
      <TextField label="Business email" type="email" autoComplete="email" {...f("email")} />
      <TextField label="Phone number" type="tel" autoComplete="tel" placeholder="+254 712 345 678" {...f("phone")} />
      <TextField label="Company or business name" autoComplete="organization" {...f("company")} />
      <SelectField label="Industry" options={industries.map((x) => ({ value: x, label: x }))} {...f("industry")} />
      <SelectField label="Estimated project budget" options={budgetRanges.map((b) => ({ value: b.value, label: budgetLabel(b.value) }))} {...f("budget")} />
      <fieldset data-missing={errors.interests ? "" : undefined} className="relative sm:col-span-2" aria-describedby={errors.interests ? "contact-interests-error" : undefined}><legend className="label mb-3">Areas of interest</legend>
        <div className="grid gap-2.5 sm:grid-cols-2">{quoteServices.filter((s) => s.active).map((s) => <ChoiceTile key={s.id} id={`contact-interest-${s.id}`} type="checkbox" value={s.name} {...register("interests")}>{s.name}</ChoiceTile>)}</div>
        <FieldError id="contact-interests-error">{errors.interests?.message}</FieldError>
      </fieldset>
      <fieldset data-missing={errors.method ? "" : undefined} className="relative sm:col-span-2" aria-describedby={errors.method ? "contact-method-error" : undefined}><legend className="label mb-3">Preferred contact method</legend>
        <div className="grid gap-2.5 sm:grid-cols-3">{contactMethods.map((m) => <ChoiceTile key={m} id={`contact-method-${m}`} type="radio" value={m} {...register("method")}>{m}</ChoiceTile>)}</div>
        <FieldError id="contact-method-error">{errors.method?.message}</FieldError>
      </fieldset>
      <div className="sm:col-span-2"><TextArea label="Your message" placeholder="Tell us about your business and your objectives" {...f("message")} /></div>
      <div className="flex flex-wrap items-center gap-5 sm:col-span-2">
        <Button type="submit" disabled={isSubmitting}>{isSubmitting ? "Sending" : "Send enquiry"}</Button>
        <p className="max-w-xs text-[0.95rem] text-wine">We use your details to respond to your enquiry. Read our <Link className="link" href="/privacy">Privacy Policy</Link>.</p>
      </div>
    </form>
  );
}

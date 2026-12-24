"use client";
import { Logo } from "@/components/layout/Logo";
import { Download, Printer } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { activeQuoteServices, pricing } from "@/content/pricing";
import { describeAnswer, money, visibleQuestions, type Estimate } from "@/lib/quote-engine";
import { canPrint, saveFile } from "@/lib/save-file";
import { budgetLabel, timelineLabel } from "@/lib/summary";
import { toRequest, type QuoteDraft } from "./draft";
import { CurrencySwitch } from "./Summary";

type Props = { draft: QuoteDraft; estimate: Estimate; onCurrency: (c: QuoteDraft["currency"]) => void };

export function Quotation({ draft, estimate: e, onCurrency }: Props) {
  const [fileError, setFileError] = useState("");
  const d = toRequest(draft), c = draft.currency, today = new Date();

  const download = async () => {
    setFileError("");
    try { const { quotePdf } = await import("@/lib/pdf"); await saveFile(`Angaza quotation - ${d.project.business.replace(/[^\p{L}\d _-]/gu, "")}.pdf`, await quotePdf({ ...d, currency: c }, e)); }
    catch { setFileError("The PDF was not saved. Try again, or copy your request instead."); }
  };
  const price = (n: number) => (n ? money(n, c) : "");

  return (
    <div className="grid gap-8">
      <article aria-label="Estimated quotation" className="print-plain rounded-lg border border-dusty bg-white p-5 sm:p-10 lg:p-14">
        <div className="flex flex-wrap items-start justify-between gap-6 border-b border-wine pb-8">
          <div><Logo className="h-10 w-auto sm:h-12" /><p className="mt-4 text-wine">Estimated quotation, {today.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</p></div>
          <CurrencySwitch value={c} onChange={onCurrency} />
        </div>
        <div className="grid gap-8 py-8 sm:grid-cols-2">
          <div><div className="flex justify-between gap-4 sm:justify-start"><h3 className="text-head">Prepared for</h3></div>
            <p className="mt-2 break-words"><strong>{d.person.name}</strong><br />{d.person.company}<br />{d.person.email}<br />{d.person.phone}{d.person.website && <><br />{d.person.website}</>}</p></div>
          <div><div className="flex justify-between gap-4 sm:justify-start"><h3 className="text-head">Project</h3></div>
            <p className="mt-2 break-words"><strong>{d.project.business}</strong>, {d.project.industry}<br />{timelineLabel(d.project.timeline)}<br />Budget: {budgetLabel(d.project.budget)}</p></div>
          <p className="max-w-3xl break-words sm:col-span-2">{d.project.description}</p>
        </div>
        {e.services.map((s) => {
          const def = activeQuoteServices.find((x) => x.id === s.id)!, a = d.answers[s.id] ?? {};
          return (
            <section key={s.id} className="break-inside-avoid border-t border-wine py-7">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1"><h3 className="text-head">{s.name}</h3></div>
              {s.custom ? <p className="mt-3"><strong>Priced on consultation.</strong> {describeAnswer(def.questions[0], a)}</p> : (
                <table className="mt-4 w-full border-collapse text-left">
                  <thead><tr className="label border-b border-dusty"><th scope="col" className="py-2 font-medium">Item</th><th scope="col" className="w-[26%] py-2 text-right font-medium">One-time</th><th scope="col" className="w-[26%] py-2 text-right font-medium">Monthly</th></tr></thead>
                  <tbody>{s.lines.map((l) => <tr key={l.label} className="border-b border-dusty align-top"><td className="py-2.5 pr-3">{l.label}</td><td className="py-2.5 text-right tabular-nums">{price(l.once)}</td><td className="py-2.5 text-right tabular-nums">{price(l.monthly)}</td></tr>)}</tbody>
                  <tfoot><tr className="font-medium"><th scope="row" className="py-3 pr-3">{s.name} estimate</th><td className="py-3 text-right tabular-nums">{price(s.once)}</td><td className="py-3 text-right tabular-nums">{price(s.monthly)}</td></tr></tfoot>
                </table>
              )}
              {s.note && <p className="mt-1 text-wine">{s.note}</p>}
              <details className="mt-3"><summary className="link inline-block">Your selections</summary>
                <dl className="mt-3 grid gap-x-8 gap-y-2 sm:grid-cols-2">{visibleQuestions(def, a).map((q) => <div key={q.id}><dt className="font-normal tracking-normal">{q.label}</dt><dd className="font-medium">{describeAnswer(q, a)}</dd></div>)}</dl></details>
            </section>
          );
        })}
        {e.surcharge > 0 && <div className="flex justify-between gap-6 border-t border-wine py-5"><span>Urgent timeline, {e.surchargeRate * 100}% on one-time work</span><span className="font-medium tabular-nums">{money(e.surcharge, c)}</span></div>}
        <div className="print-plain grid gap-6 rounded-lg bg-wine p-7 text-cream sm:grid-cols-2 sm:p-9">
          <p><span className="label">Estimated one-time total</span><span className="mt-2 block font-sans font-medium tracking-[-0.01em] text-[clamp(2rem,3.6vw,3rem)] leading-none">{money(e.once, c)}</span></p>
          <p><span className="label">Estimated monthly total</span><span className="mt-2 block font-sans font-medium tracking-[-0.01em] text-[clamp(2rem,3.6vw,3rem)] leading-none">{money(e.monthly, c)}</span></p>
          {e.hasCustom && <p className="text-dusty sm:col-span-2">Your &ldquo;Other&rdquo; request is not in these totals. We will price it separately, on consultation.</p>}
        </div>
        <p className="mt-6 max-w-3xl">{pricing.disclaimer}{c === "USD" && ` US dollar amounts are converted at KES ${pricing.usdRate}.`}{pricing.isSample && " Prices shown are indicative samples until our rates are confirmed."}</p>
      </article>
      <div className="no-print flex flex-wrap items-center gap-3">
        <Button look="line" onClick={download}><Download size={20} aria-hidden />Download PDF</Button>
        {canPrint && <Button look="line" onClick={() => window.print()}><Printer size={20} aria-hidden />Print</Button>}
        {fileError && <p role="alert" className="font-medium text-wine">{fileError}</p>}
      </div>
    </div>
  );
}

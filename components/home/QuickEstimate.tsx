"use client";
import { Check, Plus } from "lucide-react";
import { useState } from "react";
import { QuoteLink } from "@/components/ui/QuoteLink";
import { activeQuoteServices, pricing } from "@/content/pricing";
import { describePrice, money, startingPrice } from "@/lib/quote-engine";

const priced = activeQuoteServices.filter((s) => !s.custom).map((s) => ({ ...s, from: startingPrice(s)! }));

const figure = "mt-2 block text-[clamp(1.9rem,1.3rem+1.8vw,3rem)] leading-none font-medium tracking-[-0.01em] tabular-nums";

export function QuickEstimate() {
  const [picked, setPicked] = useState<string[]>(["branding", "website", "seo"].filter((id) => priced.some((s) => s.id === id)));
  const chosen = priced.filter((s) => picked.includes(s.id));
  const once = chosen.reduce((t, s) => t + s.from.once, 0), monthly = chosen.reduce((t, s) => t + s.from.monthly, 0);
  return (
    <section aria-labelledby="estimate" className="wrap py-10">
      <div className="grid gap-10 rounded-lg bg-cream p-7 sm:p-12 lg:grid-cols-[1.6fr_1fr] lg:gap-16 lg:p-20">
        <div>
          <h2 id="estimate" className="max-w-[11em] text-title">Clarity on investment, from the outset</h2>
          <fieldset className="mt-9"><legend className="label mb-4">Select your services</legend>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {priced.map((s) => {
                const on = picked.includes(s.id);
                return (
                  <label key={s.id} className="flex items-center justify-between gap-3 rounded-md border border-white bg-white px-5 py-4 transition-colors hover:border-dusty has-checked:border-wine has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-wine">
                    <input id={`quick-${s.id}`} type="checkbox" className="sr-only" checked={on} onChange={() => setPicked((p) => (on ? p.filter((x) => x !== s.id) : [...p, s.id]))} />
                    <span className="min-w-0"><span className="block font-medium">{s.name}</span><span className="block text-[0.95rem]">from {describePrice(s.from)}</span></span>
                    <span aria-hidden className={`grid size-7 shrink-0 place-items-center rounded-full ${on ? "bg-wine text-white" : "bg-cream text-wine"}`}>{on ? <Check size={16} strokeWidth={2.5} /> : <Plus size={16} strokeWidth={2.5} />}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        </div>
        <div className="flex flex-col justify-between gap-12 lg:border-l lg:border-dusty lg:pl-16">
          <div className="grid gap-8"><p><span className="label">One-time, from</span><span className={figure}>{money(once)}</span></p><p><span className="label">Monthly, from</span><span className={figure}>{money(monthly)}</span></p>
            <p className="sr-only" aria-live="polite">One-time from {money(once)}. Monthly from {money(monthly)}.</p></div>
          <div><QuoteLink services={picked} className="btn btn-wine">{chosen.length ? "Continue to your quotation" : "Open the quotation tool"}</QuoteLink>
            <p className="mt-5 text-[0.95rem]">{pricing.isSample && "Indicative sample prices. "}Excludes VAT and advertising spend.</p></div>
        </div>
      </div>
    </section>
  );
}

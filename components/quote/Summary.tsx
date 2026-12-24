"use client";
import { money, type Currency, type Estimate } from "@/lib/quote-engine";

export function CurrencySwitch({ value, onChange }: { value: Currency; onChange: (c: Currency) => void }) {
  return (
    <div role="group" aria-label="Currency" className="no-print flex shrink-0 overflow-hidden rounded-full border border-current">
      {(["KES", "USD"] as const).map((c) => <button key={c} type="button" aria-pressed={value === c} onClick={() => onChange(c)} className="min-h-11 px-4 font-medium aria-pressed:bg-wine aria-pressed:text-cream">{c}</button>)}
    </div>
  );
}

export function Totals({ e, c }: { e: Estimate; c: Currency }) {
  return (
    <div aria-live="polite" className="grid gap-4">
      <p><span className="label">One-time</span><span className="mt-1.5 block font-sans font-medium tracking-[-0.01em] text-[2.2rem] leading-none tabular-nums">{money(e.once, c)}</span></p>
      <p><span className="label">Monthly</span><span className="mt-1.5 block font-sans font-medium tracking-[-0.01em] text-[2.2rem] leading-none tabular-nums">{money(e.monthly, c)}</span></p>
    </div>
  );
}

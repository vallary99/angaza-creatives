"use client";
import type { ComponentProps, ReactNode } from "react";

type Shell = { id: string; label: string; error?: string; help?: string; optional?: boolean };

const describedBy = ({ id, error, help }: Shell) => [help && `${id}-help`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;

/** Nothing is shown on screen: an incomplete field gets a stronger line instead. The reason is kept for screen readers. */
export function FieldError({ id, children }: { id: string; children?: ReactNode }) {
  return children ? <p id={id} className="sr-only">{children}</p> : null;
}
function FieldShell({ id, label, error, help, optional, children }: Shell & { children: ReactNode }) {
  return (
    <div className="relative min-w-0">
      <label htmlFor={id} className="label mb-2.5 block">{label}{optional && <span> (optional)</span>}</label>
      {help && <p id={`${id}-help`} className="-mt-1 mb-2 text-base text-wine">{help}</p>}
      {children}
      <FieldError id={`${id}-error`}>{error}</FieldError>
    </div>
  );
}
export function TextField({ label, error, help, optional, ...p }: Shell & ComponentProps<"input">) {
  const s = { id: p.id, label, error, help, optional };
  return <FieldShell {...s}><input className="field" aria-invalid={!!error} aria-describedby={describedBy(s)} aria-required={!optional} {...p} /></FieldShell>;
}
export function TextArea({ label, error, help, optional, ...p }: Shell & ComponentProps<"textarea">) {
  const s = { id: p.id, label, error, help, optional };
  return <FieldShell {...s}><textarea rows={5} maxLength={2000} className="field" aria-invalid={!!error} aria-describedby={describedBy(s)} aria-required={!optional} {...p} /></FieldShell>;
}
export function SelectField({ label, error, help, optional, options, ...p }: Shell & ComponentProps<"select"> & { options: { value: string; label: string }[] }) {
  const s = { id: p.id, label, error, help, optional };
  return (
    <FieldShell {...s}>
      <select className="field" aria-invalid={!!error} aria-describedby={describedBy(s)} aria-required={!optional} {...p}>
        <option value="">Choose one</option>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </FieldShell>
  );
}
/** Radio or checkbox drawn as a full-size tile. The native input stays in place for keyboards and screen readers. */
export function ChoiceTile({ children, hint, className = "", ...p }: ComponentProps<"input"> & { hint?: string }) {
  return (
    <label className={`group relative flex min-h-13 rounded-md items-start gap-3 border border-dusty bg-white px-4 py-3 transition-colors hover:border-wine has-checked:border-wine has-checked:bg-cream has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-wine ${className}`}>
      <input className={`mt-1 size-4.5 shrink-0 appearance-none border border-wine bg-white checked:bg-wine checked:shadow-[inset_0_0_0_3px_#fff] focus-visible:shadow-none focus-visible:outline-none checked:focus-visible:shadow-[inset_0_0_0_3px_#fff] ${p.type === "radio" ? "rounded-full" : ""}`} {...p} />
      <span className="min-w-0"><span className="block font-medium leading-snug">{children}</span>{hint && <span className="mt-0.5 block text-[0.95rem] leading-snug text-wine">{hint}</span>}</span>
    </label>
  );
}

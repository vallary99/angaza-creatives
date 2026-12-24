"use client";
import { Minus, Plus } from "lucide-react";
import { ChoiceTile, FieldError } from "@/components/ui/Fields";
import { publicNote, type Question } from "@/content/pricing";
import { valueOf, type Answer, type Answers } from "@/lib/quote-engine";

type Props = { service: string; question: Question; answers: Answers; error?: string; onChange: (value: Answer) => void };

export function QuestionField({ service, question: q, answers, error, onChange }: Props) {
  const id = `q-${service}-${q.id}`, value = valueOf(q, answers);
  const note = publicNote(q.help);
  const described = [note && `${id}-help`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  const help = note && <p id={`${id}-help`} className="-mt-2 mb-3 text-wine">{note}</p>;

  if (q.type === "text") {
    return <div id={id} className="relative"><label htmlFor={`${id}-input`} className="mb-2 block text-lead font-medium">{q.label}</label>{help}
      <textarea id={`${id}-input`} rows={4} maxLength={2000} className="field" placeholder={q.placeholder} value={(value as string) ?? ""} aria-invalid={!!error} aria-describedby={described} onChange={(e) => onChange(e.target.value)} />
      <FieldError id={`${id}-error`}>{error}</FieldError></div>;
  }
  if (q.type === "count") {
    const n = value as number, step = q.step ?? 1;
    const go = (d: number) => onChange(Math.min(q.max, Math.max(q.min, n + d)));
    return <div id={id} className="relative"><label htmlFor={`${id}-input`} className="mb-3 block text-lead font-medium">{q.label}</label>{help}
      <div className="flex items-center gap-3">
        <button type="button" className="btn btn-wine size-13 min-h-0 p-0" aria-label={`Fewer: ${q.label}`} disabled={n <= q.min} onClick={() => go(-step)}><Minus size={20} aria-hidden /></button>
        <input key={n} id={`${id}-input`} type="number" inputMode="numeric" min={q.min} max={q.max} step={step} defaultValue={n} aria-invalid={!!error} aria-describedby={described} className="field w-20 [appearance:textfield] border-x-0! text-center font-medium [&::-webkit-inner-spin-button]:appearance-none" onBlur={(e) => onChange(e.target.value === "" ? q.start : Math.min(q.max, Math.max(q.min, Math.round(Number(e.target.value)))))} onKeyDown={(e) => { if (e.key === "ArrowUp") { e.preventDefault(); go(step); } if (e.key === "ArrowDown") { e.preventDefault(); go(-step); } if (e.key === "Enter") { e.preventDefault(); e.currentTarget.blur(); } }} />
        <button type="button" className="btn btn-wine size-13 min-h-0 p-0" aria-label={`More: ${q.label}`} disabled={n >= q.max} onClick={() => go(step)}><Plus size={20} aria-hidden /></button>
      </div>
      <FieldError id={`${id}-error`}>{error}</FieldError></div>;
  }
  const multi = q.type === "multi", picked = multi && Array.isArray(value) ? value : [];
  const cols = q.options.length > 3 || q.options.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3";
  return (
    <fieldset id={id} data-missing={error ? "" : undefined} className="relative" aria-describedby={described}>
      <legend className="mb-4 text-lead font-medium">{q.label}</legend>{help}
      <div className={`grid gap-2.5 ${cols}`}>
        {q.options.map((o) => (
          <ChoiceTile key={o.value} id={`${id}-${o.value}`} type={multi ? "checkbox" : "radio"} name={id} value={o.value} hint={publicNote(o.hint)}
            checked={multi ? picked.includes(o.value) : value === o.value}
            onChange={() => onChange(multi ? (picked.includes(o.value) ? picked.filter((x) => x !== o.value) : [...picked, o.value]) : o.value)}>{o.label}</ChoiceTile>
        ))}
      </div>
      <FieldError id={`${id}-error`}>{error}</FieldError>
    </fieldset>
  );
}

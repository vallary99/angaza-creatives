"use client";
import Link from "next/link";
import type { ReactNode } from "react";
import { emptyQuote, type QuoteDraft } from "@/components/quote/draft";
import { readDraft, saveDraft } from "@/lib/drafts";

/** Opens the quotation page with services already chosen, keeping anything the visitor had started. */
export function QuoteLink({ services, className, children }: { services: string[]; className?: string; children: ReactNode }) {
  const prepare = () => {
    const d = { ...emptyQuote, ...readDraft<QuoteDraft>("quote") };
    saveDraft("quote", { ...d, services: [...new Set([...d.services, ...services])] });
  };
  return <Link href="/quote" onClick={prepare} className={className}>{children}</Link>;
}

import type { ReactNode } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { mailLink, site } from "@/content/site";

export type LegalSection = { id: string; title: string; body: ReactNode };
type Props = { title: string; intro: string; updated: string; summary: readonly (readonly [string, string])[]; sections: LegalSection[]; closing: { title: string; text: string; subject: string } };

/** Shared layout for the Privacy Policy and the Website Terms: the short version first, then the detail. */
export function LegalPage({ title, intro, updated, summary, sections, closing }: Props) {
  return (
    <>
      <PageHeader title={title} extra={<p className="label">Last updated {updated}</p>}><p>{intro}</p></PageHeader>
      <section aria-labelledby="in-short" className="bg-wine text-cream">
        <div className="wrap py-20 sm:py-28">
          <h2 id="in-short" className="text-title">In short</h2>
          <dl className="mt-12 grid gap-x-16 gap-y-10 sm:grid-cols-2 lg:gap-x-24">
            {summary.map(([t, d]) => <div key={t} className="border-t border-dusty/50 pt-6"><dt className="font-display text-[clamp(1.4rem,1.2rem+0.7vw,1.8rem)]">{t}</dt><dd className="mt-3 max-w-md">{d}</dd></div>)}
          </dl>
        </div>
      </section>
      <div className="wrap py-20 sm:py-32">
        {sections.map((s) => (
          <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="grid gap-x-16 gap-y-5 border-t border-dusty py-10 sm:py-14 lg:grid-cols-[1fr_1.7fr] lg:gap-x-24">
            <h2 id={`${s.id}-title`} className="text-[clamp(1.6rem,1.3rem+1vw,2.2rem)]">{s.title}</h2>
            <div className="legal max-w-2xl">{s.body}</div>
          </section>
        ))}
      </div>
      <section aria-labelledby="legal-contact" className="bg-cream">
        <div className="wrap py-20 sm:py-28">
          <h2 id="legal-contact" className="text-title">{closing.title}</h2>
          <p className="mt-5 max-w-xl text-lead">{closing.text}</p>
          <p className="mt-8"><a className="btn btn-wine" href={mailLink(closing.subject, "")}>Email us</a></p>
          <p className="mt-6">{site.email}<br />{site.phone}<br />{site.location}</p>
        </div>
      </section>
    </>
  );
}

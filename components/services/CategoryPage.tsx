import { Check, Plus } from "lucide-react";
import Link from "next/link";
import { ClosingCall } from "@/components/home/ClosingCall";
import { ButtonLink } from "@/components/ui/Button";
import { Daylight } from "@/components/ui/Daylight";
import { Flow } from "@/components/ui/Flow";
import { QuoteLink } from "@/components/ui/QuoteLink";
import { categoryPages, categoryPath, serviceDetails } from "@/content/service-pages";
import { serviceCategories, type ServiceCategory } from "@/content/services";
import { Visual } from "./Visual";

export function CategoryPage({ category: c }: { category: ServiceCategory }) {
  const page = categoryPages[c.id];
  const quotes = [...new Set(c.services.map((s) => s.quote))];
  return (
    <>
      <section className="relative isolate overflow-hidden bg-cream">
        <Daylight />
        <div className="wrap grid items-center gap-12 pt-32 pb-16 sm:pb-24 lg:grid-cols-[1.1fr_1fr] lg:gap-20 lg:pt-36">
          <div>
            <nav aria-label="Breadcrumb"><ol className="flex flex-wrap gap-x-2 text-[0.95rem]"><li><Link href="/" className="hover:underline">Home</Link> <span aria-hidden>/</span></li><li><Link href="/services" className="hover:underline">Services</Link> <span aria-hidden>/</span></li><li aria-current="page">{c.name}</li></ol></nav>
            <h1 className="mt-7 max-w-[11em] text-[clamp(2.7rem,1.4rem+3.6vw,5rem)] leading-[1.05]!">{page.h1}</h1>
            <p className="mt-7 max-w-lg text-lead">{page.lead}</p>
            <div className="mt-9 flex flex-wrap gap-3"><QuoteLink services={quotes.length === 1 ? quotes : []} className="btn btn-wine">Request a Quotation</QuoteLink><ButtonLink href="/contact" look="line">Talk to Us</ButtonLink></div>
          </div>
          <Visual kind={c.id} priority className="aspect-[5/4] rounded-lg" />
        </div>
      </section>

      <section aria-labelledby="overview" className="wrap grid gap-14 py-24 sm:py-36 lg:grid-cols-[1.35fr_1fr] lg:gap-28">
        <div><h2 id="overview" className="max-w-[13em] text-title">{page.overview.heading}</h2>{page.overview.paragraphs.map((p) => <p key={p} className="mt-7 max-w-2xl text-lead">{p}</p>)}</div>
        <div className="self-start rounded-lg bg-cream p-8 sm:p-11"><h3 className="text-head">This is for you if</h3><ul className="mt-6 grid gap-4">{page.fit.map((f) => <li key={f} className="flex gap-3.5"><Check aria-hidden size={20} strokeWidth={1.8} className="mt-1 shrink-0" />{f}</li>)}</ul></div>
      </section>

      <section aria-labelledby="services" className="wrap pb-24 sm:pb-36">
        <h2 id="services" className="max-w-[14em] text-title">{page.servicesTitle}</h2>
        <div className="mt-14 border-b border-dusty sm:mt-20">
          {c.services.map((s) => (
            <article key={s.id} id={s.id} aria-labelledby={`${s.id}-name`} className="grid scroll-mt-20 gap-x-14 gap-y-9 border-t border-dusty py-12 sm:py-16 lg:grid-cols-[1fr_1.5fr_1fr]">
              <h3 id={`${s.id}-name`} className="max-w-[14em] text-[clamp(1.5rem,1.3rem+0.8vw,2rem)]">{s.name}</h3>
              <div className="max-w-xl"><p>{serviceDetails[s.id]}</p><QuoteLink services={[s.quote]} className="link mt-6 inline-block">Request a quotation<span className="sr-only"> for {s.name}</span></QuoteLink></div>
              <div><h4 className="label">What you receive</h4><ul className="mt-4 grid gap-2.5">{s.receive.map((r) => <li key={r} className="flex gap-3"><Check aria-hidden size={18} strokeWidth={1.8} className="mt-1 shrink-0" />{r}</li>)}</ul></div>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="how" className="bg-cream py-24 sm:py-36"><div className="wrap"><h2 id="how" className="mb-14 text-title sm:mb-20 md:text-center">How we work with you</h2><Flow steps={page.steps} /></div></section>

      <section aria-labelledby="questions" className="wrap grid gap-12 py-24 sm:py-36 lg:grid-cols-[1fr_1.7fr] lg:gap-24">
        <h2 id="questions" className="max-w-[7em] text-title">Common questions</h2>
        <div className="border-b border-dusty">
          {page.faqs.map((f) => (
            <details key={f.q} className="group border-t border-dusty">
              <summary className="flex items-center justify-between gap-6 py-6"><h3 className="text-head">{f.q}</h3><span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full border border-wine group-open:bg-wine group-open:text-cream"><Plus size={18} strokeWidth={1.5} className="transition-transform duration-300 group-open:rotate-45" /></span></summary>
              <p className="max-w-2xl pb-9">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section aria-labelledby="related" className="wrap pb-24 sm:pb-36">
        <h2 id="related" className="text-title">Works well with</h2>
        <ul className="mt-12 grid gap-8 md:grid-cols-3">
          {serviceCategories.filter((x) => x.id !== c.id).map((x) => <li key={x.id}><Link href={categoryPath(x.id)} className="group block"><Visual kind={x.id} sizes="(min-width: 48rem) 33vw, 100vw" className="aspect-[5/4] rounded-lg" /><span className="mt-6 block text-[clamp(1.5rem,1.3rem+0.7vw,1.9rem)] font-display group-hover:underline group-hover:decoration-1 group-hover:underline-offset-[6px]">{x.name}</span><span className="mt-2 block">{x.short}</span></Link></li>)}
        </ul>
      </section>
      <ClosingCall title={page.closing.title} text={page.closing.text} />
    </>
  );
}

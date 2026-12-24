import type { Metadata } from "next";
import Link from "next/link";
import { ClosingCall } from "@/components/home/ClosingCall";
import { Visual } from "@/components/services/Visual";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { categoryPath } from "@/content/service-pages";
import { serviceCategories } from "@/content/services";

export const metadata: Metadata = { title: "Branding, Marketing & Web Services", description: "Explore brand strategy, branding, digital marketing and website design services from Angaza Creatives, a creative growth partner in Nairobi, Kenya.", alternates: { canonical: "/services" } };

/** An overview only. The full descriptions live on each category page, so the pages never compete in search. */
export default function Services() {
  return (
    <>
      <PageHeader title="Expertise for every stage of growth"><p>Four disciplines, one team. Engage us for a single project or as your long-term creative and growth partner.</p></PageHeader>
      <div className="py-10 sm:py-16">
        {serviceCategories.map((c, i) => (
          <section key={c.id} aria-labelledby={`${c.id}-title`} className={`wrap grid items-center gap-10 py-14 sm:py-20 lg:gap-24 ${i % 2 ? "lg:grid-cols-[1fr_1.2fr]" : "lg:grid-cols-[1.2fr_1fr]"}`}>
            <figure className={i % 2 ? "lg:order-2" : ""}>
              <Visual kind={c.id === "branding" ? "butterfly" : c.id} className="aspect-[5/4] rounded-lg" />
              {c.id === "branding" && <figcaption className="mt-4 text-[0.95rem]">Our own calling card: a paper butterfly that tucks into a car mirror and opens to introduce us.</figcaption>}
            </figure>
            <div>
              <h2 id={`${c.id}-title`} className="text-[clamp(2.2rem,1.4rem+2.4vw,3.6rem)]">{c.name}</h2>
              <p className="mt-6 max-w-lg text-lead">{c.short}</p>
              <ul className="mt-8 border-b border-dusty">{c.services.map((s) => <li key={s.id} className="border-t border-dusty"><Link href={`${categoryPath(c.id)}#${s.id}`} className="block py-3.5 hover:underline hover:underline-offset-4">{s.name}</Link></li>)}</ul>
              <ButtonLink href={categoryPath(c.id)} className="mt-9">Explore {c.name}</ButtonLink>
            </div>
          </section>
        ))}
      </div>
      <ClosingCall title="Not certain where to begin?" text="Describe your ambition in your own words. We will recommend the most valuable first step." />
    </>
  );
}

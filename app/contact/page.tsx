import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { Daylight } from "@/components/ui/Daylight";
import { ButtonLink } from "@/components/ui/Button";
import { site, telLink } from "@/content/site";

export const metadata: Metadata = { title: "Contact Us", description: "Begin a conversation with Angaza Creatives in Nairobi. Send an enquiry or reach us by email, phone or WhatsApp.", alternates: { canonical: "/contact" } };

export default function Contact() {
  return (
    <div className="relative isolate overflow-hidden bg-cream">
      <Daylight />
      <div className="wrap grid gap-14 pt-36 pb-24 lg:grid-cols-[1fr_1.25fr] lg:gap-20 lg:pt-44 lg:pb-36">
        <section className="flex flex-col gap-12 lg:sticky lg:top-32 lg:self-start">
          <div><h1 className="text-[clamp(2.8rem,1.6rem+3.6vw,5.2rem)] leading-[1.04]!">Let&rsquo;s begin a conversation</h1>
            <p className="mt-7 max-w-md text-lead">Tell us about your business and what you would like to achieve. For a tailored proposal, request a quotation.</p><p className="mt-8"><ButtonLink href="/quote" look="line">Request a Quotation</ButtonLink></p></div>
          <div><h2 className="label">Contact</h2>
            <ul className="mt-4 grid gap-2 text-lead">
              <li className="break-words"><a className="link" href={`mailto:${site.email}`}>{site.email}</a></li><li><a className="link" href={telLink}>{site.phone}</a></li><li>{site.location}</li>
            </ul>
            <SocialLinks className="mt-7" />
          </div>
        </section>
        <div className="rounded-lg bg-white p-6 sm:p-12 lg:p-14"><ContactForm /></div>
      </div>
    </div>
  );
}

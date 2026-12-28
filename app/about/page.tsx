import type { Metadata } from "next";
import Image from "next/image";
import { ClosingCall } from "@/components/home/ClosingCall";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = { title: "About Us", description: "Angaza Creatives is a creative growth partner in Nairobi. Read our vision, our mission and the principles that guide how we build brands.", alternates: { canonical: "/about" } };

const statements = [
  ["Our vision", "To become a trusted strategic growth partner, transforming how businesses build competitive brands through connected strategy, creativity, technology and lasting customer relationships."],
  ["Our mission", "We combine strategy, creativity and technology to build brands, win audiences and generate measurable growth for our clients."],
];
const growth = [
  ["Visibility", "The right audiences discover you, through search, social, content and paid media."],
  ["Conversion", "Attention becomes enquiries and sales, through compelling offers and considered journeys."],
  ["Retention", "Customers stay, return and recommend you, through communication and service that reward their loyalty."],
];
const values = [
  ["Intentionality", "Every activity serves a defined purpose."], ["Ownership", "We take responsibility for our commitments and deliverables."],
  ["Creative thinking", "Original answers, grounded in what the client needs."], ["Results and accountability", "We measure performance and keep improving it."],
  ["Collaboration", "Different expertise, one shared objective."],
];

export default function About() {
  return (
    <>
      <PageHeader title="A creative growth partner for ambitious brands" image={{ src: "/images/studio-2.jpg", alt: "A framed print reading Illuminate Your Brand, resting against a sunlit wall beside a stack of books" }}><p>We bring strategy, creativity and technology together to help businesses build competitive brands and achieve sustainable, measurable growth.</p></PageHeader>
      <section className="wrap flex flex-col items-center py-28 text-center sm:py-44">
        <h2 className="max-w-[16em] text-[clamp(2rem,1.3rem+2.6vw,3.9rem)]">Exceptional businesses deserve to be seen by the people they serve best.</h2>
        <p className="mt-8 max-w-2xl text-lead">We founded Angaza to bring every growth discipline to one table, so businesses move beyond simply being online and build brands that stand apart, attract customers and grow.</p>
      </section>
      <section aria-label="Vision and mission" className="wrap grid gap-14 pb-24 sm:pb-40 lg:grid-cols-2 lg:gap-24">
        {statements.map(([h, t]) => <div key={h} className="border-t border-wine pt-8"><h2 className="label">{h}</h2><p className="mt-6 text-[clamp(1.3rem,1.1rem+0.9vw,1.85rem)] leading-[1.45] tracking-[-0.01em]">{t}</p></div>)}
      </section>
      <section aria-labelledby="growth">
        <div className="wrap pb-16 sm:pb-24">
          <h2 id="growth" className="max-w-[13em] text-[clamp(2rem,1.3rem+2.6vw,3.9rem)]">Your customers experience one brand. We build it as one.</h2>
          <p className="mt-7 max-w-xl text-lead">When strategy, design, technology and marketing are planned together, each one strengthens the rest.</p>
        </div>
        <div className="relative aspect-[4/3] sm:aspect-[12/5]"><Image src="/images/table-2.jpg" alt="A brand strategy, positioning map, website, growth report, phone and business cards laid out together in window light" fill sizes="100vw" className="object-cover" /></div>
        <dl className="wrap grid gap-12 pt-16 pb-28 sm:pt-20 sm:pb-44 md:grid-cols-3 md:gap-16">{growth.map(([n, t]) => <div key={n}><dt className="font-display text-[clamp(1.7rem,1.4rem+1vw,2.3rem)]">{n}</dt><dd className="mt-3 max-w-sm">{t}</dd></div>)}</dl>
      </section>
      <section aria-labelledby="different" className="wrap grid gap-14 pb-28 sm:pb-44 lg:grid-cols-[1fr_1.5fr] lg:gap-24">
        <div><h2 id="different" className="text-title">The principles behind our work</h2><p className="mt-6 max-w-md text-lead">We understand your customers before we set out to reach them. Five values guide everything that follows.</p><p className="mt-8"><ButtonLink href="/services" look="line">Explore Our Services</ButtonLink></p></div>
        <dl className="border-b border-dusty">{values.map(([v, t]) => <div key={v} className="grid gap-x-10 gap-y-1 border-t border-dusty py-6 sm:grid-cols-[1fr_1.2fr]"><dt className="text-head">{v}</dt><dd>{t}</dd></div>)}</dl>
      </section>
      <ClosingCall />
    </>
  );
}

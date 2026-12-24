import type { Metadata } from "next";
import { ClosingCall } from "@/components/home/ClosingCall";
import { ServiceStack } from "@/components/home/ServiceStack";
import { Process } from "@/components/home/Process";
import { Hero } from "@/components/home/Hero";
import { QuickEstimate } from "@/components/home/QuickEstimate";
import { WhyAngaza } from "@/components/home/WhyAngaza";
import { pricing } from "@/content/pricing";
import { site } from "@/content/site";

export const metadata: Metadata = { title: { absolute: `${site.name} | Creative & Growth Agency in Nairobi` }, description: site.description, alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <Hero />
      <section className="wrap flex flex-col items-center py-28 text-center sm:py-44">
        <h2 className="max-w-[17em] text-[clamp(2rem,1.3rem+2.6vw,3.9rem)]">Remarkable businesses deserve to be seen. We make yours impossible to overlook.</h2>
        <p className="mt-8 max-w-2xl text-lead">We unite your strategy, identity, website and marketing, so that what you promise, how you appear and how you grow all speak with one voice.</p>
      </section>
      <ServiceStack />
      <Process />
      {pricing.showPrices && <QuickEstimate />}
      <WhyAngaza />
      <ClosingCall />
    </>
  );
}

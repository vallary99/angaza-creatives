import type { Metadata } from "next";
import { QuoteBuilder } from "@/components/quote/QuoteBuilder";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = { title: "Get a Quote", description: "Request a tailored quotation for branding, websites, SEO, social media, advertising and more from Angaza Creatives in Nairobi.", alternates: { canonical: "/quote" } };
export default function Quote() {
  return (
    <>
      <PageHeader title="Request a quotation"><p>Select your services, share your requirements and tell us about your project. We will reply with a quotation prepared for you.</p></PageHeader>
      <QuoteBuilder />
    </>
  );
}

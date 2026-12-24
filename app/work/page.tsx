import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasWork } from "@/content/projects";
import { ClosingCall } from "@/components/home/ClosingCall";
import { PageHeader } from "@/components/ui/PageHeader";
import { Portfolio } from "@/components/work/Portfolio";

export const metadata: Metadata = { title: "Our Work", description: "Branding, website and digital marketing projects by Angaza Creatives, each with the challenge, strategy, creative solution and execution.", alternates: { canonical: "/work" } };

export default function Work() {
  if (!hasWork) notFound();
  return (
    <>
      <PageHeader title="Work that starts with a business question"><p>Each project shows the problem, the thinking and what changed.</p></PageHeader>
      <Portfolio />
      <ClosingCall title="Your project could open this page" text="Tell us what you are trying to change." />
    </>
  );
}

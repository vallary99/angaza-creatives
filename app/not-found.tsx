import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";

export default function NotFound() {
  return <><PageHeader title="This page is not available"><p>It may have moved, or the address may be incorrect.</p></PageHeader><div className="wrap flex flex-wrap gap-3 py-24"><ButtonLink href="/" look="wine">Go to the homepage</ButtonLink><ButtonLink href="/services" look="line">Explore Services</ButtonLink></div></>;
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryPage } from "@/components/services/CategoryPage";
import { categoryPages, categoryPath, serviceDetails } from "@/content/service-pages";
import { serviceCategories } from "@/content/services";
import { site } from "@/content/site";

type Props = { params: Promise<{ slug: string }> };
const find = (slug: string) => serviceCategories.find((c) => categoryPages[c.id].slug === slug);

export const dynamicParams = false;
export const generateStaticParams = () => Object.values(categoryPages).map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = find((await params).slug);
  if (!c) return {};
  const { title, description } = categoryPages[c.id], url = categoryPath(c.id);
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, siteName: site.name, type: "website", locale: "en_KE", images: [{ url: `/images/${c.id}-2.jpg`, width: 1600, height: 1280 }] } };
}

export default async function ServiceCategory({ params }: Props) {
  const c = find((await params).slug);
  if (!c) notFound();
  const page = categoryPages[c.id], url = `${site.url}${categoryPath(c.id)}`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "BreadcrumbList", itemListElement: [["Home", site.url], ["Services", `${site.url}/services`], [c.name, url]].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) },
      {
        "@type": "Service", name: c.name, description: page.description, url, areaServed: { "@type": "Country", name: "Kenya" }, provider: { "@id": `${site.url}/#organisation` },
        hasOfferCatalog: { "@type": "OfferCatalog", name: page.servicesTitle, itemListElement: c.services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name, description: serviceDetails[s.id], url: `${url}#${s.id}` } })) },
      },
      { "@type": "FAQPage", mainEntity: page.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <>
      <CategoryPage category={c} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
    </>
  );
}

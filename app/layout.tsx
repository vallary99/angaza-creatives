import "./globals.css";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { AnalyticsConsent } from "@/components/layout/AnalyticsConsent";
import { BottomNav } from "@/components/layout/BottomNav";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WhatsAppChat } from "@/components/layout/WhatsAppChat";
import { fontVariables } from "./fonts";
import { site } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { siteName: site.name, type: "website", locale: "en_KE", images: [{ url: "/images/share-2.jpg", width: 1200, height: 630, alt: "Illuminate Your Brand, lit by daylight, beside a woman in a burgundy blazer" }] },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#ffffff", viewportFit: "cover" };

const website = { "@context": "https://schema.org", "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.name, inLanguage: "en-KE", publisher: { "@id": `${site.url}/#organisation` } };
const organisation = {
  "@context": "https://schema.org", "@type": "ProfessionalService",
  name: site.name, slogan: site.tagline, description: site.description, url: site.url, logo: `${site.url}/images/angaza-logo.svg`, email: site.email, telephone: site.phone, areaServed: { "@type": "Country", name: "Kenya" }, image: `${site.url}/images/share-2.jpg`, sameAs: site.social.map((s) => s.href).filter(Boolean), "@id": `${site.url}/#organisation`,
  address: { "@type": "PostalAddress", addressLocality: "Nairobi", addressCountry: "KE" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-KE" className={fontVariables}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-cream focus:text-wine focus:px-5 focus:py-3 focus:font-medium">Skip to content</a>
        <Header /><main id="main" tabIndex={-1} className="outline-none">{children}</main><Footer /><WhatsAppChat /><AnalyticsConsent /><BottomNav />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([organisation, website]) }} />
      </body>
    </html>
  );
}

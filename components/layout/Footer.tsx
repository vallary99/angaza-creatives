import Link from "next/link";
import { categoryPath } from "@/content/service-pages";
import { serviceCategories } from "@/content/services";
import { navigation, site, telLink } from "@/content/site";
import { CookieSettings } from "./AnalyticsConsent";
import { Logo } from "./Logo";
import { SocialLinks } from "./SocialLinks";

export function Footer() {
  return (
    <footer className="bg-cream text-wine">
      <div className="wrap grid gap-12 py-20 max-sm:grid-cols-2 max-sm:[&>*:first-child]:col-span-2 max-sm:[&>*:last-child]:col-span-2 sm:grid-cols-2 lg:grid-cols-[1.9fr_1fr_1.3fr_1.3fr]">
        <div className="text-wine"><Link href="/" aria-label="Angaza Creatives, home" className="inline-block"><Logo className="h-auto w-56" /></Link><p className="mt-4 w-56 text-center font-display text-[1.3rem]">{site.tagline}</p></div>
        <nav aria-label="Footer"><h2 className="label mb-4">Explore</h2><ul>
          {[{ label: "Home", href: "/" }, ...navigation, { label: "Get a Quote", href: "/quote" }].map((n) => <li key={n.href}><Link className="inline-block py-1.5 hover:text-wine hover:underline" href={n.href}>{n.label}</Link></li>)}
        </ul></nav>
        <nav aria-label="Services"><h2 className="label mb-4">Services</h2><ul>
          {serviceCategories.map((c) => <li key={c.id}><Link className="inline-block py-1.5 hover:text-wine hover:underline" href={categoryPath(c.id)}>{c.name}</Link></li>)}
        </ul></nav>
        <div><h2 className="label mb-4">Contact</h2>
          <p className="py-1.5 break-words"><a className="hover:underline" href={`mailto:${site.email}`}>{site.email}</a></p><p className="py-1.5"><a className="hover:underline" href={telLink}>{site.phone}</a></p><p className="py-1.5">{site.location}</p>
          <SocialLinks className="mt-5" />
        </div>
      </div>
      <div className="wrap"><div className="flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-dusty pt-8 pb-40 lg:pb-24 text-[0.95rem]"><p>© {new Date().getFullYear()} {site.name}</p><nav aria-label="Legal" className="flex flex-wrap gap-x-7 gap-y-2"><Link className="hover:underline" href="/privacy">Privacy Policy</Link><Link className="hover:underline" href="/terms">Website Terms</Link><CookieSettings /></nav></div></div>
    </footer>
  );
}

"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navigation } from "@/content/site";
import { Logo } from "./Logo";

/** Logo and Get a Quote on every screen. The page links sit here on computers and in BottomNav on phones and tablets. */
export function Header() {
  const path = usePathname();
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll(); addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  const current = (href: string) => (path === href || path.startsWith(`${href}/`) ? "page" : undefined);
  return (
    <header className={`fixed inset-x-0 top-0 z-40 border-b text-wine transition-colors duration-200 ${solid ? "border-dusty bg-white" : "border-transparent"}`}>
      <div className="wrap relative flex h-20 items-center justify-between gap-3 sm:gap-6">
        <Link href="/" aria-label="Angaza Creatives, home" className="shrink-0"><Logo className="h-9 w-auto min-[360px]:h-10 sm:h-12" /></Link>
        <div className="flex items-center gap-9">
          <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
            {navigation.map((n) => (
              <Link key={n.href} href={n.href} aria-current={current(n.href)} className="border-b border-transparent py-2 font-medium transition-colors hover:border-current aria-[current=page]:border-current">{n.label}</Link>
            ))}
          </nav>
          <Link href="/quote" aria-current={current("/quote")} className="btn btn-wine relative min-h-11 px-5 whitespace-nowrap max-sm:min-h-9 max-sm:px-3.5 max-sm:py-1.5 max-sm:text-[0.8125rem] max-sm:after:absolute max-sm:after:-inset-1 max-sm:after:content-['']">Get a Quote</Link>
        </div>
      </div>
    </header>
  );
}

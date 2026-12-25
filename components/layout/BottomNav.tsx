"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AboutIcon, ContactIcon, HomeIcon, ServicesIcon } from "./NavIcons";

const tabs = [
  { label: "Home", href: "/", icon: HomeIcon },
  { label: "About", href: "/about", icon: AboutIcon },
  { label: "Services", href: "/services", icon: ServicesIcon },
  { label: "Contact", href: "/contact", icon: ContactIcon },
];

/** The menu on phones and tablets. It steps aside while someone is typing (see globals.css). */
export function BottomNav() {
  const path = usePathname();
  return (
    <nav aria-label="Main" className="bottom-nav no-print fixed inset-x-0 bottom-0 z-40 border-t border-dusty bg-white pb-[env(safe-area-inset-bottom)] text-wine lg:hidden">
      <ul className="mx-auto grid h-16 max-w-xl grid-cols-4">
        {tabs.map(({ label, href, icon: Icon }) => {
          const on = path === href || (href !== "/" && path.startsWith(`${href}/`));
          return (
            <li key={href}>
              <Link href={href} aria-current={on ? "page" : undefined} className={`relative flex h-full flex-col items-center justify-center gap-1 text-[0.8125rem] leading-none -outline-offset-4! ${on ? "font-semibold" : "font-medium"}`}>
                {on && <span aria-hidden className="absolute -top-px h-[3px] w-10 rounded-b-full bg-wine" />}
                <Icon />{label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

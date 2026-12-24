"use client";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation } from "@/content/site";
import { Logo } from "./Logo";

export function Header() {
  const path = usePathname();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll(); addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    panel.current?.querySelector("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); toggle.current?.focus(); }
      if (e.key !== "Tab") return;
      const stops = [toggle.current!, ...panel.current!.querySelectorAll("a")];
      const first = stops[0], last = stops[stops.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    const wide = matchMedia("(min-width: 64rem)"), close = () => wide.matches && setOpen(false);
    addEventListener("keydown", onKey); wide.addEventListener("change", close);
    return () => { document.documentElement.style.overflow = ""; removeEventListener("keydown", onKey); wide.removeEventListener("change", close); };
  }, [open]);

  const current = (href: string) => (path === href || path.startsWith(`${href}/`) ? "page" : undefined);
  return (
    <header className={`fixed inset-x-0 top-0 z-40 border-b text-wine transition-colors duration-200 ${solid || open ? "border-dusty bg-white" : "border-transparent"}`}>
      <div className="wrap relative flex h-20 items-center justify-between gap-6">
        <Link href="/" aria-label="Angaza Creatives, home" onClick={() => setOpen(false)}><Logo className="h-10 w-auto sm:h-12" /></Link>
        <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
          {navigation.map((n) => (
            <Link key={n.href} href={n.href} aria-current={current(n.href)} className="border-b border-transparent py-2 font-medium transition-colors hover:border-current aria-[current=page]:border-current">{n.label}</Link>
          ))}
          <Link href="/quote" aria-current={current("/quote")} className="btn btn-wine min-h-11 px-5">Get a Quote</Link>
        </nav>
        <button ref={toggle} type="button" className="-mr-2 grid size-12 place-items-center lg:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X size={28} aria-hidden /> : <Menu size={28} aria-hidden />}
        </button>
      </div>
      {open && (
          <div ref={panel} id="mobile-menu" className="fixed transition-opacity duration-200 starting:opacity-0 inset-x-0 top-20 bottom-0 overflow-y-auto bg-white text-wine lg:hidden">
            <nav aria-label="Mobile" className="wrap flex min-h-full flex-col justify-between gap-10 py-8">
              <ul className="grid gap-1">
                {navigation.map((n) => <li key={n.href}><Link href={n.href} onClick={() => setOpen(false)} aria-current={current(n.href)} className="block py-3 text-[2rem] font-medium tracking-[-0.02em] aria-[current=page]:text-wine">{n.label}</Link></li>)}
              </ul>
              <Link href="/quote" onClick={() => setOpen(false)} className="btn btn-wine w-full">Get a Quote</Link>
            </nav>
          </div>
      )}
    </header>
  );
}

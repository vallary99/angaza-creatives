import Link from "next/link";
import { Visual } from "@/components/services/Visual";
import { categoryPath } from "@/content/service-pages";
import { serviceCategories } from "@/content/services";

/** Quiet cards that rest on top of each other as you scroll. */
export function ServiceStack() {
  return (
    <section aria-labelledby="what-we-do" className="wrap py-16 sm:py-24">
      <h2 id="what-we-do" className="mb-12 max-w-[13em] text-title sm:mb-20">Strategy, creativity and technology, working as one</h2>
      <ul className="grid gap-6 sm:gap-10">
        {serviceCategories.map((c, i) => (
          <li key={c.id} className="top-[calc(6rem+var(--i)*0.75rem)] sm:sticky" style={{ ["--i" as string]: i }}>
            <Link href={categoryPath(c.id)} className="group grid overflow-hidden rounded-lg bg-cream sm:min-h-[min(34rem,72svh)] sm:grid-cols-2">
              <Visual kind={c.id} className={`min-h-[19rem] ${i % 2 ? "sm:order-2" : ""}`} />
              <span className="flex flex-col justify-center p-7 py-10 sm:p-10 lg:p-20">
                <span className="block text-[clamp(1.8rem,1.2rem+1.9vw,3rem)] font-display">{c.name}</span>
                <span className="mt-6 block max-w-md text-lead">{c.meaning}</span>
                <span className="link mt-8 self-start">Explore {c.name}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

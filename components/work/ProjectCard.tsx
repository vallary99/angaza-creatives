import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";

export function ProjectCard({ project: p, large = false, priority = false }: { project: Project; large?: boolean; priority?: boolean }) {
  return (
    <article className="group relative flex h-full min-w-0 flex-col">
      <div className={`relative overflow-hidden bg-wine ${large ? "aspect-[4/3] md:aspect-[2/1]" : "aspect-[4/3]"}`}>
        <Image src={p.image} alt={p.imageAlt} fill priority={priority} sizes={large ? "(min-width: 64rem) 74rem, 100vw" : "(min-width: 48rem) 45vw, 100vw"} className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
      </div>
      <div className="pt-5">
        <p className="flex justify-between gap-4"><span className="font-medium">{p.client}</span><span className="text-wine">{p.sample ? "Sample project" : p.sector}</span></p>
        <h3 className={`mt-2 ${large ? "text-head" : "text-[1.85rem]"}`}><Link href={`/work/${p.slug}`} className="after:absolute after:inset-0 decoration-1 underline-offset-[6px] group-hover:underline">{p.title}</Link></h3>
        <p className="mt-2 max-w-xl">{p.summary}</p>
        {!large && <p className="mt-2 text-[0.95rem] text-wine">{p.services.join(", ")}</p>}
      </div>
    </article>
  );
}

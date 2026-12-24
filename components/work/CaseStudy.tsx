import Link from "next/link";
import { projects, type Project } from "@/content/projects";
import { ButtonLink } from "@/components/ui/Button";
import Image from "next/image";

export function CaseStudy({ project: p }: { project: Project }) {
  const next = projects[(projects.findIndex((x) => x.slug === p.slug) + 1) % projects.length];
  const story = [["The challenge", p.challenge], ["Our strategy", p.strategy], ["Our creative solution", p.solution]];
  return (
    <article>
      <div className="bg-wine pt-36 text-cream sm:pt-48">
        <div className="wrap">
          <Link href="/work" className="link text-dusty">All work</Link>
          <h1 className="mt-6 max-w-[13em] text-title">{p.title}</h1>
          <p className="mt-6 max-w-2xl text-lead text-dusty">{p.summary}</p>
          {p.sample && <p className="mt-8 max-w-2xl border-t border-dusty pt-5 text-dusty"><strong>Sample project.</strong> {p.client} is an invented brand, used to show how we think and how our case studies are built.</p>}
        </div>
        <div className="mt-14"><div className="relative h-[62vw] max-h-[54rem]"><Image src={p.image} alt={p.imageAlt} fill priority sizes="100vw" className="object-cover" /></div></div>
      </div>
      <div className="wrap grid gap-14 py-20 lg:grid-cols-[18rem_1fr] lg:gap-24 lg:py-28">
        <dl className="grid content-start gap-6 sm:grid-cols-3 lg:grid-cols-1">
          <div><dt className="text-wine">Client</dt><dd className="font-medium">{p.client}</dd></div>
          <div><dt className="text-wine">Sector</dt><dd className="font-medium">{p.sector}</dd></div>
          <div><dt className="text-wine">Services delivered</dt><dd><ul className="font-medium">{p.services.map((s) => <li key={s}>{s}</li>)}</ul></dd></div>
        </dl>
        <div className="grid max-w-3xl gap-14">
          {story.map(([h, t]) => <section key={h}><h2 className="text-head">{h}</h2><p className="mt-4 text-lead">{t}</p></section>)}
          <section><h2 className="text-head">The execution</h2><ol className="mt-5 border-t border-dusty">{p.execution.map((x) => <li key={x} className="border-b border-dusty py-4 text-lead font-medium">{x}</li>)}</ol></section>
          <section className="border-t border-dusty pt-7"><h2 className="text-head">The results</h2>
            {p.outcomes.length ? <dl className="mt-6 grid gap-6 sm:grid-cols-3">{p.outcomes.map((o) => <div key={o.label}><dt>{o.label}</dt><dd className="font-display text-5xl">{o.value}</dd></div>)}</dl>
              : <><p className="mt-4">{p.sample ? "A sample project has no results to report. On live work, this is what we would measure:" : "Results will be published once they are measured and approved by the client. We are tracking:"}</p><ul className="mt-4 grid gap-2 font-medium">{p.measures.map((m) => <li key={m}>{m}</li>)}</ul></>}
          </section>
          <div><ButtonLink href="/quote" look="wine">Start a Project</ButtonLink></div>
        </div>
      </div>
      <Link href={`/work/${next.slug}`} className="group block border-t border-dusty transition-colors duration-500 hover:bg-dusty">
        <span className="wrap flex flex-col gap-2 py-14 sm:py-20"><span className="font-medium">Next: {next.client}</span><span className="block max-w-[14em] font-display text-title">{next.title}</span></span>
      </Link>
    </article>
  );
}

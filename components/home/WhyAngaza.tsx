import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";

const reasons = [
  { title: "Strategic thinking", text: "Every engagement begins with clarity: the objective, the audience and the position worth owning." },
  { title: "Creativity with purpose", text: "Work that is distinctive enough to be noticed and clear enough to be acted upon." },
  { title: "Connected technology", text: "Your website, data, email and advertising work together, giving you one complete picture." },
  { title: "Measurable outcomes", text: "We agree the measures of success at the outset and report against them every month." },
];

/** The one dark moment on the homepage: a single light in a burgundy room. */
export function WhyAngaza() {
  return (
    <section aria-labelledby="why" className="relative isolate overflow-hidden bg-wine text-cream">
      <div className="wrap flex flex-col justify-center py-24 sm:py-32 lg:min-h-[max(46rem,52vw)] lg:pb-52 xl:pb-44">
        <h2 id="why" className="max-w-[11em] text-[clamp(2.3rem,1.4rem+3vw,4.4rem)]">One team, accountable for the entire journey</h2>
        <dl className="mt-14 grid max-w-2xl gap-x-14 gap-y-10 sm:grid-cols-2 lg:max-w-[34rem] lg:gap-x-10 xl:max-w-2xl xl:gap-x-14">{reasons.map((r) => <div key={r.title}><dt className="text-head">{r.title}</dt><dd className="mt-2.5">{r.text}</dd></div>)}</dl>
        <p className="mt-12"><ButtonLink href="/about" look="light">About Angaza</ButtonLink></p>
      </div>
      <div className="relative aspect-[4/3] lg:absolute lg:inset-y-0 lg:left-0 lg:-right-[8vw] lg:-z-10 xl:-right-[6vw] lg:aspect-auto"><Image src="/images/lamp.jpg" alt="A glowing globe lamp and a stack of books in a deep burgundy room" fill sizes="(min-width: 64rem) 108vw, 100vw" className="object-cover object-right" /></div>
    </section>
  );
}

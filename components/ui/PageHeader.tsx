import type { ReactNode } from "react";
import { Daylight } from "./Daylight";

type Props = { title: string; children?: ReactNode; extra?: ReactNode; image?: { src: string; alt: string } };

/** Opens every inner page in the same daylight as the homepage. With `image`, the scene fills the header on wide screens. */
export function PageHeader({ title, children, extra, image }: Props) {
  return (
    <section className={`relative isolate overflow-hidden bg-cream ${image ? "lg:min-h-[max(40rem,54vw)]" : ""}`}>
      <Daylight className={image ? "lg:hidden" : ""} />
      <div className={`wrap pt-36 pb-16 sm:pt-48 sm:pb-24 ${image ? "lg:pt-36" : ""}`}>
        <h1 className={`text-[clamp(2.8rem,1.4rem+4.6vw,6rem)] leading-[1.04]! ${image ? "max-w-[9em] lg:text-[clamp(3.2rem,4.5vw,4.5rem)]" : "max-w-[11em]"}`}>{title}</h1>
        {children && <div className={`mt-7 text-lead ${image ? "max-w-md" : "max-w-xl"}`}>{children}</div>}
        {extra && <div className="mt-10">{extra}</div>}
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element -- art-directed crop, already sized for the web */}
      {image && <img src={image.src} alt={image.alt} width={2400} height={1200} className="aspect-[4/3] w-full object-cover object-right lg:absolute lg:inset-0 lg:-z-20 lg:aspect-auto lg:h-full lg:object-[60%_100%]" />}
    </section>
  );
}

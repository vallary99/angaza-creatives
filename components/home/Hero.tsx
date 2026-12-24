import Image from "next/image";
import { Daylight } from "@/components/ui/Daylight";
import { ButtonLink } from "@/components/ui/Button";

/** Still daylight falls across a wall and onto the headline. The figure lifts her face into it. */
export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-cream">
      <Daylight />
      <div className="wrap flex flex-col pt-32 sm:pt-40 lg:min-h-[min(100svh,60rem)] lg:justify-center lg:pt-20 lg:pb-10">
        <h1 className="text-[clamp(3.4rem,1.2rem+7vw,8.4rem)] leading-[1]! tracking-[-0.025em]!"><span className="block">Illuminate</span> <span className="block">Your Brand.</span></h1>
        <p className="mt-7 max-w-[29rem] text-lead lg:mt-9">We bring strategy, creativity and technology together to help ambitious businesses build distinctive brands, connect with the right audiences and grow with purpose.</p>
        <div className="mt-9 flex flex-wrap gap-3"><ButtonLink href="/services">Explore Our Services</ButtonLink><ButtonLink href="/quote" look="line">Get a Quote</ButtonLink></div>
      </div>
      <Image src="/images/portrait.webp" alt="A woman in a burgundy blazer lifting her face into the light" width={1335} height={1308} priority sizes="(min-width: 64rem) 58vw, 110vw" className="relative -z-10 mt-6 drop-shadow-[3rem_1.5rem_3rem_rgb(90_15_31/0.28)] ml-auto w-[112%] max-w-none translate-x-[8%] sm:w-[80%] sm:translate-x-0 lg:absolute lg:right-[-3vw] lg:bottom-0 lg:mt-0 lg:h-[84%] lg:w-auto" />
    </section>
  );
}

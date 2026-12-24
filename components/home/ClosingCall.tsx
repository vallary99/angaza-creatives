import { ButtonLink } from "@/components/ui/Button";
import { Daylight } from "@/components/ui/Daylight";

export function ClosingCall({ title = "Ready to illuminate your brand?", text = "Share where your business is and where you would like it to be. We will recommend the right place to begin." }: { title?: string; text?: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-cream">
      <Daylight flip lazy />
      <div className="wrap flex flex-col items-center py-28 text-center sm:py-44">
        <h2 className="max-w-[11em] text-[clamp(2.5rem,1.4rem+3.8vw,5.4rem)] leading-[1.06]!">{title}</h2>
        <p className="mt-7 max-w-lg text-lead">{text}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3"><ButtonLink href="/contact">Begin a Conversation</ButtonLink><ButtonLink href="/quote" look="line">Get a Quote</ButtonLink></div>
      </div>
    </section>
  );
}

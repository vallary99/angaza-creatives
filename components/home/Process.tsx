import { Flow } from "@/components/ui/Flow";

const steps = [
  { name: "Discover", text: "We study your business, your audience and the opportunities before you." },
  { name: "Strategise", text: "We set a clear direction and a roadmap for growth." },
  { name: "Create", text: "We bring the strategy to life through design, content and technology." },
  { name: "Grow", text: "We measure, refine and build on what performs." },
];

export function Process() {
  return (
    <section aria-labelledby="approach" className="wrap py-24 sm:py-40">
      <h2 id="approach" className="mb-14 text-title sm:mb-20 md:text-center">A strategic creative process</h2>
      <Flow steps={steps} />
    </section>
  );
}

/** The wall of still daylight that opens and closes every page. Place inside a `relative isolate` section. */
export const Daylight = ({ flip = false, lazy = false, className = "" }: { flip?: boolean; lazy?: boolean; className?: string }) => (
  <picture aria-hidden className={`absolute inset-0 -z-20 ${flip ? "-scale-x-100" : ""} ${className}`}>
    <source media="(min-width: 64rem)" srcSet="/images/light-wide.webp" />
    <img src="/images/light-tall.webp" alt="" decoding="async" loading={lazy ? "lazy" : "eager"} fetchPriority={lazy ? "low" : "high"} className="size-full object-cover object-left-top" />
  </picture>
);

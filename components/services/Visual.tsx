import Image from "next/image";

const scenes: Record<string, string> = {
  strategy: "A bound brand strategy document beside a positioning map, in window light",
  branding: "Fold-out butterfly cards on a sunlit table, one opened to show the Angaza Creatives name, contacts and QR code",
  butterfly: "A paper butterfly card perched on the edge of a car wing mirror",
  growth: "A tablet showing a sample marketing report: visitors by month, where they come from, and how many became customers",
  technology: "A laptop on a desk showing the Angaza Creatives website",
};

/** What each discipline produces, photographed in the same daylight as the rest of the site. */
export const Visual = ({ kind, className = "", sizes = "(min-width: 64rem) 50vw, 100vw", priority }: { kind: string; className?: string; sizes?: string; priority?: boolean }) => (
  <span className={`relative block overflow-hidden ${className}`}><Image src={`/images/${kind === "butterfly" ? kind : `${kind}-2`}.jpg`} alt={scenes[kind]} fill priority={priority} sizes={sizes} className="object-cover" /></span>
);

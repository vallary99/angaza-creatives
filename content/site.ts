import { hasWork } from "./projects";

/** Everything a non-developer may need to change about the agency itself. */
export const site = {
  name: "Angaza Creatives",
  tagline: "Illuminate Your Brand.",
  description:
    "Angaza Creatives is a creative and growth agency in Nairobi. We unite brand strategy, design, digital marketing and web to help businesses grow.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.angazacreatives.com",

  /** Google Analytics Measurement ID (G-...). Empty: no analytics and no cookie question. */
  analyticsId: (process.env.NEXT_PUBLIC_GA_ID ?? "").trim(),

  email: "info@angazacreatives.com",
  /** Calls and WhatsApp. */
  phone: "+254 718 545 624",
  /** Digits only with country code. Empty hides the WhatsApp button. */
  whatsappNumber: "254718545624",
  location: "Nairobi, Kenya",

  /** Leave href empty until the profile exists: it then shows as plain text, not a dead link. */
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/angazacreatives" },
    { label: "Instagram", href: "" },
    { label: "TikTok", href: "" },
    { label: "Facebook", href: "https://www.facebook.com/share/155XUqMwrwA/" },
  ],
} as const;

const pages = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Contact", href: "/contact" },
];
export const navigation = pages.filter((p) => p.href !== "/work" || hasWork);

export const industries = [
  "Technology", "Retail & E-commerce", "Real Estate", "Healthcare", "Education", "Hospitality",
  "Professional Services", "Finance", "Manufacturing", "Non-profit", "Other",
] as const;

/** Budget ranges. `usd` is optional: remove it to show KES only. */
export const budgetRanges: { value: string; kes: string; usd?: string }[] = [
  { value: "under-50k", kes: "Under KES 50,000", usd: "under $400" },
  { value: "50k-150k", kes: "KES 50,000 to 150,000", usd: "$400 to $1,150" },
  { value: "150k-400k", kes: "KES 150,000 to 400,000", usd: "$1,150 to $3,100" },
  { value: "400k-1m", kes: "KES 400,000 to 1,000,000", usd: "$3,100 to $7,750" },
  { value: "over-1m", kes: "Over KES 1,000,000", usd: "over $7,750" },
  { value: "unsure", kes: "Not sure yet" },
];

export const contactMethods = ["Email", "Phone", "WhatsApp"] as const;

export const whatsappLink = (text: string) =>
  site.whatsappNumber ? `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}` : null;

export const mailLink = (subject: string, body: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\r?\n/g, "\r\n"))}`;

export const telLink = `tel:${site.phone.replace(/\s/g, "")}`;

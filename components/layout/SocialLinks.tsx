import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTiktok } from "react-icons/fa6";
import { site } from "@/content/site";

const icons = { LinkedIn: FaLinkedinIn, Facebook: FaFacebookF, Instagram: FaInstagram, TikTok: FaTiktok };

export function SocialLinks({ className = "" }: { className?: string }) {
  const live = site.social.filter((s) => s.href);
  if (!live.length) return null;
  return (
    <ul aria-label="Social media" className={`flex flex-wrap gap-3 ${className}`}>
      {live.map((s) => { const Icon = icons[s.label]; return <li key={s.label}><a className="grid size-11 place-items-center rounded-full border border-wine text-wine transition-colors hover:bg-wine hover:text-cream" href={s.href} target="_blank" rel="noreferrer" aria-label={`Angaza Creatives on ${s.label}`} title={s.label}><Icon size={18} aria-hidden /></a></li>; })}
    </ul>
  );
}

import { FaWhatsapp } from "react-icons/fa6";
import { whatsappLink } from "@/content/site";

/** Floating chat button on every page. Hidden when no WhatsApp number is set. */
export function WhatsAppChat() {
  const href = whatsappLink("Hello, I'd like to have a consultation with Angaza Creatives");
  return href && (
    <aside aria-label="Chat">
      <a href={href} target="_blank" rel="noreferrer" aria-label="Chat with us on WhatsApp" title="Chat with us on WhatsApp" className="fixed right-5 bottom-5 z-30 grid size-14 place-items-center rounded-full border border-cream bg-wine text-cream transition-colors hover:bg-cream hover:text-wine hover:border-wine sm:right-7 sm:bottom-7"><FaWhatsapp size={29} aria-hidden /></a>
    </aside>
  );
}

import { FaWhatsapp } from "react-icons/fa6";
import { whatsappLink } from "@/content/site";

/** Floating chat button on every page, just above the bottom navigation on phones and tablets. Hidden when no WhatsApp number is set. */
export function WhatsAppChat() {
  const href = whatsappLink("Hello, I'd like to have a consultation with Angaza Creatives");
  return href && (
    <aside aria-label="Chat" className="no-print">
      <a href={href} target="_blank" rel="noreferrer" aria-label="Chat with us on WhatsApp" title="Chat with us on WhatsApp" className="whatsapp-chat fixed right-5 bottom-[calc(5rem+env(safe-area-inset-bottom))] z-30 grid size-14 place-items-center rounded-full border border-cream bg-wine text-cream transition-colors hover:bg-cream hover:text-wine hover:border-wine sm:right-7 lg:bottom-7"><FaWhatsapp size={29} aria-hidden /></a>
    </aside>
  );
}

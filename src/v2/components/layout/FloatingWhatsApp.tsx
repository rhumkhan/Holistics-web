import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl, whatsappMessages } from "@/config/whatsapp";

export function FloatingWhatsApp() {
  return <a id="whatsapp-enquire" href={getWhatsAppUrl(whatsappMessages.general)} target="_blank" rel="noopener noreferrer" aria-label="Chat with Holistic Health Curative on WhatsApp" className="fixed bottom-5 right-5 z-[60] flex min-h-14 min-w-14 items-center justify-center rounded-full bg-[var(--v2-forest-deep)] text-[var(--v2-ivory)] shadow-[var(--v2-shadow-soft)] transition-transform duration-[var(--v2-motion-fast)] hover:-translate-y-1 hover:bg-[var(--v2-emerald)]"><MessageCircle aria-hidden="true" className="h-6 w-6"/><span className="sr-only">WhatsApp</span></a>;
}

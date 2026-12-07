import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ServiceItem } from "@/data/services";
import { getWhatsAppUrl, whatsappMessages } from "@/config/whatsapp";

export function ServiceCard({ service }: { service: ServiceItem }) {
  return <article className="group v2-card flex h-full flex-col justify-between">
    <Link href={`/services/${service.slug}`} className="block">
      <div className="relative aspect-[1.2] overflow-hidden bg-[var(--v2-sage)]"><Image src={service.image} alt={service.imageAlt} fill sizes="(max-width: 768px) 85vw, 420px" unoptimized className="v2-image transition-transform duration-[var(--v2-motion-slow)] ease-[var(--v2-motion-ease)] group-hover:scale-[1.04]"/><span className="absolute bottom-4 left-4 rounded-full bg-[var(--v2-ivory)]/92 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[.12em] text-[var(--v2-forest)] backdrop-blur-sm">{service.category}</span></div>
      <div className="p-5 sm:p-6"><h3 className="v2-display text-2xl text-[var(--v2-forest-deep)]">{service.name}</h3><p className="mt-2 line-clamp-2 text-xs leading-6 text-[var(--v2-text-body)]">{service.shortDescription}</p><span className="mt-4 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[.1em] text-[var(--v2-forest)]">Explore care <ArrowUpRight className="h-4 w-4 transition-transform duration-[var(--v2-motion-fast)] ease-[var(--v2-motion-ease)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"/></span></div>
    </Link>
    <div className="border-t border-[var(--v2-forest-08)] px-5 py-3 sm:px-6"><a href={getWhatsAppUrl(whatsappMessages.service(service.name))} target="_blank" rel="noopener noreferrer" className="text-[10px] font-semibold uppercase tracking-[.1em] text-[var(--v2-emerald)] transition-colors duration-[var(--v2-motion-fast)] hover:text-[var(--v2-sand-dark)] hover:underline">Ask about this service</a></div>
  </article>;
}

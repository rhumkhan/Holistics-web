import Image from "next/image";
import { ArrowUpRight, Leaf } from "lucide-react";
import { getWhatsAppUrl, whatsappMessages } from "@/config/whatsapp";
import type { EquipmentItem } from "@/data/equipment";

const verifiedPhotoSlugs = new Set(["jade-stone-massage-bed", "massage-chair"]);
export function EquipmentCard({ item }: { item: EquipmentItem }) {
  const hasMatchedPhoto = verifiedPhotoSlugs.has(item.slug);
  return <article className="v2-card group flex h-full flex-col justify-between">
    <div>
      <div className="relative aspect-[1.2] overflow-hidden bg-[var(--v2-sage)]">
        {hasMatchedPhoto ? <Image src={item.image} alt={item.imageAlt} fill sizes="(max-width: 768px) 85vw, 380px" unoptimized className="v2-image transition-transform duration-[var(--v2-motion-slow)] ease-[var(--v2-motion-ease)] group-hover:scale-[1.04]"/> : <div aria-hidden="true" className="flex h-full items-center justify-center bg-[radial-gradient(ellipse_at_50%_40%,var(--v2-cream),var(--v2-sage))]"><Leaf className="h-14 w-14 text-[var(--v2-emerald)]/65" strokeWidth={1}/></div>}
        <span className="absolute bottom-3 left-3 rounded-full bg-[var(--v2-ivory)]/92 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[.08em] text-[var(--v2-forest)] backdrop-blur-sm">{hasMatchedPhoto ? "Matched reference image" : "Image pending confirmation"}</span>
      </div>
      <div className="p-5 pb-0 sm:p-6 sm:pb-0"><p className="v2-eyebrow">{item.category}</p><h3 className="v2-display mt-2 text-2xl leading-tight text-[var(--v2-forest-deep)]">{item.name}</h3><p className="mt-3 line-clamp-2 text-xs leading-6 text-[var(--v2-text-body)]">{item.summary}</p></div>
    </div>
    <div className="p-5 pt-4 sm:p-6 sm:pt-4"><a className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[.1em] text-[var(--v2-forest)] transition-colors duration-[var(--v2-motion-fast)] hover:text-[var(--v2-sand-dark)]" href={getWhatsAppUrl(whatsappMessages.equipment(item.name))} target="_blank" rel="noopener noreferrer">Ask about availability <ArrowUpRight className="h-4 w-4 transition-transform duration-[var(--v2-motion-fast)] ease-[var(--v2-motion-ease)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"/></a></div>
  </article>;
}

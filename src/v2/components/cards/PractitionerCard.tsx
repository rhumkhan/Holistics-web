import { ShieldCheck } from "lucide-react";
import type { PractitionerProfile } from "@/data/doctors";
import { getWhatsAppUrl, whatsappMessages } from "@/config/whatsapp";
import { ReadMore } from "@/components/sections/ReadMore";

export function PractitionerCard({ practitioner }: { practitioner: PractitionerProfile }) {
  const initials = practitioner.roleLabel.split(/\s+/).slice(-1)[0]?.replace(/[^A-Za-z]/g, "").slice(0, 2).toUpperCase() || "HC";
  return <article className="v2-card group flex h-full flex-col justify-between p-5 sm:p-6">
    <div>
      <div className="relative mx-auto aspect-square w-full max-w-[17rem] overflow-hidden rounded-[45%_45%_42%_42%] border border-[var(--v2-antique-gold)]/50 bg-[radial-gradient(circle_at_50%_35%,var(--v2-cream),var(--v2-sage))]">
        <svg aria-hidden="true" viewBox="0 0 240 240" className="absolute inset-0 h-full w-full text-[var(--v2-emerald)]/35"><path d="M120 205V87m0 69c-31-10-46-34-48-65 32 3 50 20 48 65Zm0-33c23-8 37-27 41-55-28 2-44 17-41 55Z" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="120" cy="120" r="97" fill="none" stroke="currentColor" strokeDasharray="2 6"/></svg>
        <span className="absolute inset-0 flex items-center justify-center font-[var(--v2-font-editorial)] text-5xl text-[var(--v2-forest)]">{initials}</span>
        <span className="absolute inset-x-2 bottom-3 mx-auto w-fit rounded-full bg-[var(--v2-forest-deep)] px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[.1em] text-[var(--v2-ivory)]">Pending confirmation</span>
      </div>
      <p className="v2-eyebrow mt-5">{practitioner.roleLabel}</p><h3 className="v2-display mt-2 text-2xl text-[var(--v2-forest-deep)]">{practitioner.fullName.split(" — ")[0]}</h3><p className="mt-2 flex gap-2 text-[11px] leading-5 text-[var(--v2-warm-grey)]"><ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--v2-antique-gold)]"/>{practitioner.verificationStatus}</p><ReadMore label="Read profile details"><div className="space-y-3 pt-3 text-xs leading-6 text-[var(--v2-text-body)]"><p>{practitioner.confirmedTitle}</p><p>{practitioner.biography}</p></div></ReadMore>
    </div>
    <a className="mt-4 inline-flex w-fit items-center gap-2 text-[10px] font-semibold uppercase tracking-[.1em] text-[var(--v2-forest)] transition-colors duration-[var(--v2-motion-fast)] hover:text-[var(--v2-sand-dark)]" href={getWhatsAppUrl(whatsappMessages.practitioner(practitioner.roleLabel))} target="_blank" rel="noopener noreferrer">Enquire via WhatsApp</a>
  </article>;
}

import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { WHATSAPP_NUMBERS, whatsappMessages, getWhatsAppUrl } from "@/config/whatsapp";

const OUTLINE_PILL =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[var(--v2-antique-gold)] px-5 py-3 text-[0.7rem] font-semibold uppercase tracking-[.08em] text-[var(--v2-forest)] transition-all duration-[var(--v2-motion-fast)] ease-[var(--v2-motion-ease)] hover:-translate-y-0.5 hover:border-[var(--v2-forest)] hover:bg-[var(--v2-forest)] hover:text-[var(--v2-ivory)] hover:shadow-[0_9px_24px_var(--v2-forest-18)]";

export function PillLink({ href, children, tone = "gold", className = "", ...props }: { href: string; children: ReactNode; tone?: "gold" | "glass" | "outline"; className?: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  const toneClass = tone === "gold" ? "v2-primary-pill" : tone === "glass" ? "v2-secondary-pill" : OUTLINE_PILL;
  return <Link href={href} className={`${toneClass} ${className}`} {...props}>{children}<ArrowUpRight aria-hidden="true" className="h-4 w-4" /></Link>;
}

export function PillButton({ children, tone = "gold", className = "", ...props }: { children: ReactNode; tone?: "gold" | "outline"; className?: string } & ButtonHTMLAttributes<HTMLButtonElement>) {
  const toneClass = tone === "gold" ? "v2-primary-pill" : OUTLINE_PILL;
  return <button className={`${toneClass} ${className}`} {...props}>{children}</button>;
}

export function WhatsAppButton({ message = whatsappMessages.appointment, label = "Book on WhatsApp", className = "", number = WHATSAPP_NUMBERS[0], tone = "gold" }: { message?: string; label?: string; className?: string; number?: string; tone?: "gold" | "glass" | "outline" }) {
  return <a href={getWhatsAppUrl(message, number)} target="_blank" rel="noopener noreferrer" className={`${tone === "gold" ? "v2-primary-pill" : tone === "glass" ? "v2-secondary-pill" : OUTLINE_PILL} ${className}`}><span>{label}</span><ArrowUpRight aria-hidden="true" className="h-4 w-4"/></a>;
}

import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site-config";
import { WHATSAPP_NUMBERS, getWhatsAppUrl, whatsappMessages } from "@/config/whatsapp";
import { WhatsAppButton } from "@/v2/components/ui/Pill";

export function Footer() {
  const groups = [
    { title: "Explore", links: siteConfig.navigation.filter((item) => ["/about", "/services", "/doctors", "/equipment"].includes(item.href)) },
    { title: "Learn", links: siteConfig.navigation.filter((item) => ["/health-library", "/faqs"].includes(item.href)) },
  ];
  return <footer className="v2-dark-band relative overflow-hidden pb-6 pt-16 sm:pt-20">
    <div className="v2-shell-width">
      <div className="grid gap-10 border-b border-[var(--v2-ivory-25)] pb-12 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5"><p className="v2-script">Care, rooted in nature</p><Link href="/" className="mt-3 inline-block font-[var(--v2-font-editorial)] text-3xl leading-none text-[var(--v2-ivory)] sm:text-4xl">Holistic Health Curative</Link><p className="mt-4 max-w-sm text-xs leading-6 text-[var(--v2-ivory)]/85">Homeopathy, Nutrition, Traditional Chinese Medicine, Beauty & Therapy Centre.</p><WhatsAppButton className="mt-6" label="Contact the clinic" message={whatsappMessages.appointment}/></div>
        {groups.map((group) => <div key={group.title} className="md:col-span-2"><h2 className="v2-eyebrow">{group.title}</h2><ul className="mt-4 space-y-3">{group.links.map((link) => <li key={link.href}><Link href={link.href} className="text-xs text-[var(--v2-ivory)]/85 transition-colors hover:text-[var(--v2-champagne)]">{link.label}</Link></li>)}</ul></div>)}
        <div className="md:col-span-3"><h2 className="v2-eyebrow">Visit or message us</h2><ul className="mt-4 space-y-4 text-xs leading-5 text-[var(--v2-ivory)]/85"><li className="flex gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--v2-champagne)]"/>{siteConfig.contact.address}</li><li className="flex gap-2"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-[var(--v2-champagne)]"/><span>{siteConfig.contact.phoneLandline}<br/>{siteConfig.contact.mobileNumbers.join(" · ")}</span></li><li className="flex gap-2"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-[var(--v2-champagne)]"/><a href={`mailto:${siteConfig.contact.email}`} className="break-all hover:text-[var(--v2-champagne)]">{siteConfig.contact.email}</a></li></ul><div className="mt-4 flex flex-wrap gap-2">{WHATSAPP_NUMBERS.map((number) => <a key={number} href={getWhatsAppUrl(whatsappMessages.appointment, number)} target="_blank" rel="noopener noreferrer" className="text-[9px] text-[var(--v2-ivory)]/90 underline decoration-[var(--v2-champagne)]/60 underline-offset-4">WhatsApp {number}</a>)}</div></div>
      </div>
      <div className="flex flex-col gap-4 pt-5 text-[9px] leading-relaxed text-[var(--v2-ivory)]/80 sm:flex-row sm:items-end sm:justify-between"><p className="max-w-4xl">{siteConfig.legalNote}</p><p className="shrink-0">© {new Date().getFullYear()} Holistic Health Curative</p></div>
    </div>
  </footer>;
}

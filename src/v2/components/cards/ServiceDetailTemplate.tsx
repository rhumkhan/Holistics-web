import Link from "next/link";
import { ArrowUpRight, Check, Clock3, Info } from "lucide-react";
import type { ServiceItem } from "@/data/services";
import { practitioners } from "@/data/doctors";
import { equipmentData } from "@/data/equipment";
import { servicesData } from "@/data/services";
import { whatsappMessages } from "@/config/whatsapp";
import { PageHero } from "@/v2/components/layout/PageHero";
import { SectionHeading } from "@/v2/components/ui/SectionHeading";
import { Accordion } from "@/v2/components/ui/Accordion";
import { WhatsAppButton } from "@/v2/components/ui/Pill";
import { EquipmentCard } from "@/v2/components/cards/EquipmentCard";
import { PractitionerCard } from "@/v2/components/cards/PractitionerCard";
import { ServiceCard } from "@/v2/components/cards/ServiceCard";
import { PolaroidFrame } from "@/v2/components/graphics/PolaroidFrame";
import { Reveal } from "@/v2/motion/Reveal";
import { Stagger, StaggerItem } from "@/v2/motion/Stagger";

export function ServiceDetailTemplate({ service }: { service: ServiceItem }) {
  const people = practitioners.filter((person) => service.practitionerIds.includes(person.id));
  const equipment = equipmentData.filter((item) => service.equipmentSlugs.includes(item.slug));
  const related = servicesData.filter((item) => service.relatedSlugs.includes(item.slug));
  return <>
    <PageHero
      backgroundImage={service.image}
      headline={service.name}
      subtext={service.tagline}
      primaryCta={{ label: `Enquire about ${service.shortTitle}`, message: whatsappMessages.service(service.name) }}
      secondaryCta={{ label: "All services", href: "/services" }}
      stripText={`${service.category} · Availability confirmed by the clinic`}
    />
    <section id="page-content" className="v2-section v2-content-start"><div className="v2-shell-width grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-7"><Reveal><PolaroidFrame src={service.image} alt={service.imageAlt} caption={service.shortTitle} tilt={-1}/><div className="mt-5 flex items-center gap-2 border-b border-[var(--v2-forest-08)] pb-4 text-[10px] uppercase tracking-[.12em] text-[var(--v2-warm-grey)]"><Clock3 className="h-4 w-4 text-[var(--v2-antique-gold)]"/>Availability confirmed directly with the clinic</div></Reveal></div>
      <div className="lg:col-span-5"><Reveal><p className="v2-script">A considered approach</p><h2 className="v2-display mt-3 text-3xl leading-tight text-[var(--v2-forest-deep)] sm:text-4xl">{service.introduction}</h2><div className="mt-5 space-y-4 text-sm leading-7 text-[var(--v2-charcoal)]/75">{service.description.map((paragraph, index)=><p key={index}>{paragraph}</p>)}</div><div className="mt-7 border-y border-[var(--v2-forest-08)] py-5"><p className="v2-eyebrow">What shapes this care</p><ul className="mt-4 space-y-3">{service.approachHighlights.map((point)=><li key={point} className="flex gap-3 text-xs leading-relaxed"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--v2-emerald)]"/>{point}</li>)}</ul></div><div className="mt-5 flex gap-3 text-xs leading-6 text-[var(--v2-warm-grey)]"><Info className="mt-1 h-4 w-4 shrink-0 text-[var(--v2-antique-gold)]"/><p>{service.availabilityStatus}. Ask about scheduling, suitability and preparation before booking.</p></div><WhatsAppButton className="mt-6" message={whatsappMessages.service(service.name)} label={`Enquire: ${service.shortTitle}`}/></Reveal></div>
    </div></section>
    {service.faqs.length>0 && <section className="v2-section v2-tint-band"><div className="v2-shell-width grid gap-10 lg:grid-cols-2"><SectionHeading eyebrow="Before your visit" title="A few useful" accent="answers."/><Accordion items={service.faqs}/></div></section>}
    {(people.length>0||equipment.length>0)&&<section className="v2-section"><div className="v2-shell-width"><SectionHeading eyebrow="People & practice" title="Care, in good" accent="company."/><div className="mt-8 grid gap-6 md:grid-cols-2">{people.map(person=><PractitionerCard key={person.id} practitioner={person}/>)}{equipment.map(item=><EquipmentCard key={item.slug} item={item}/>)}</div></div></section>}
    {related.length>0&&<section className="v2-section v2-tint-band"><div className="v2-shell-width"><div className="mb-7 flex items-end justify-between gap-4"><SectionHeading eyebrow="Continue exploring" title="Related" accent="disciplines."/><Link href="/services" className="mb-2 inline-flex items-center gap-2 text-xs text-[var(--v2-forest)]">All services <ArrowUpRight className="h-4 w-4"/></Link></div><Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{related.map(item=><StaggerItem key={item.slug}><ServiceCard service={item}/></StaggerItem>)}</Stagger></div></section>}
  </>;
}

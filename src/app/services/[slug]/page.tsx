import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, Clock3, Info } from "lucide-react";
import { servicesData } from "@/data/services";
import { practitioners } from "@/data/doctors";
import { equipmentData } from "@/data/equipment";
import { whatsappMessages } from "@/config/whatsapp";
import { PageHero } from "@/v2/components/layout/PageHero";
import { FinalCTA } from "@/v2/components/layout/FinalCTA";
import { OrganicDivider } from "@/v2/components/graphics/OrganicDivider";
import { SectionHeading } from "@/v2/components/ui/SectionHeading";
import { Accordion } from "@/v2/components/ui/Accordion";
import { WhatsAppButton } from "@/v2/components/ui/Pill";
import { SiteImage } from "@/components/images/SiteImage";
import { ReadMore } from "@/components/sections/ReadMore";
import { Reveal } from "@/v2/motion/Reveal";
import { Stagger, StaggerItem } from "@/v2/motion/Stagger";
import { V2_STAGGER } from "@/v2/motion/tokens";

export function generateStaticParams() {
  return servicesData.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData.find((item) => item.slug === slug);
  return service
    ? {
        title: service.name,
        description: `${service.shortDescription} Enquire via WhatsApp with Holistic Health Curative in Abbottabad.`,
      }
    : { title: "Service Not Found" };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = servicesData.find((item) => item.slug === slug);
  if (!service) notFound();

  const people = practitioners.filter((person) => service.practitionerIds.includes(person.id));
  const equipment = equipmentData.filter((item) => service.equipmentSlugs.includes(item.slug));
  const related = servicesData.filter((item) => service.relatedSlugs.includes(item.slug));
  const introductionWords = service.introduction.trim().split(/\s+/);
  const introductionPreview = introductionWords.slice(0, 14).join(" ");
  const introductionContinuation = introductionWords.slice(14).join(" ");

  const hasPeopleOrEquip = people.length > 0 || equipment.length > 0;
  const hasFaqs = service.faqs.length > 0;
  const hasRelated = related.length > 0;

  let lastTone: "ivory" | "sage" = "ivory";
  if (hasFaqs) lastTone = "sage";
  if (hasPeopleOrEquip) lastTone = hasFaqs ? "ivory" : "sage";
  if (hasRelated) lastTone = lastTone === "ivory" ? "sage" : "ivory";

  const peopleEquipSage = !hasFaqs;
  const relatedSage = (hasFaqs ? 1 : 0) + (hasPeopleOrEquip ? 1 : 0);
  const isRelatedSage = relatedSage % 2 === 0;

  return (
    <>
      <PageHero
        backgroundImage={service.image}
        headline={service.name}
        subtext={service.tagline}
        primaryCta={{
          label: `Enquire about ${service.shortTitle}`,
          message: whatsappMessages.service(service.name),
        }}
        secondaryCta={{ label: "All services", href: "/services" }}
        stripText={`${service.category} · Availability confirmed by the clinic`}
      />

      <section id="page-content" className="v2-section v2-content-start">
        <div className="v2-shell-width">
          <Link
            href="/services"
            className="mb-8 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-[var(--v2-warm-grey)] transition-colors duration-[var(--v2-motion-fast)] hover:text-[var(--v2-forest-deep)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> All disciplines
          </Link>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Reveal>
                <div className="relative overflow-hidden rounded-[var(--v2-radius-image)] bg-[var(--v2-sage-light)]">
                  <SiteImage
                    src={service.image}
                    alt={service.imageAlt}
                    aspect="landscape"
                    priority
                    sizes="(max-width: 1024px) 100vw, 62vw"
                  />
                  <div className="photo-card-overlay absolute inset-x-0 bottom-0 px-5 pb-5 pt-16 text-[var(--v2-ivory)] sm:px-8 sm:pb-8">
                    <span className="v2-eyebrow text-[var(--v2-champagne)]">{service.category}</span>
                    <p className="v2-display mt-2 max-w-lg text-2xl leading-tight text-[var(--v2-ivory)] sm:text-3xl">
                      {service.tagline}
                    </p>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={V2_STAGGER} className="mt-5 flex items-center gap-3 border-b border-[var(--v2-forest)]/15 pb-4 text-[10px] uppercase tracking-[0.13em] text-[var(--v2-warm-grey)]">
                <Clock3 className="h-3.5 w-3.5 text-[var(--v2-antique-gold)]" />
                Availability confirmed directly with the clinic
              </Reveal>
            </div>

            <Reveal delay={V2_STAGGER} className="lg:col-span-5">
              <p className="v2-script">A considered approach</p>
              <h2 className="v2-display mt-2 text-3xl leading-[1.06] text-[var(--v2-forest-deep)] sm:text-4xl">
                {introductionPreview}
                {introductionContinuation && "…"}
              </h2>
              <ReadMore label="Read about this approach">
                <div className="pt-4">
                  {introductionContinuation && (
                    <p className="mb-4 text-sm leading-7 text-[var(--v2-text-body)]">{introductionContinuation}</p>
                  )}
                  <div className="space-y-4 text-sm leading-7 text-[var(--v2-text-body)]">
                    {service.description.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                  <div className="mt-7 border-y border-[var(--v2-forest)]/15 py-5">
                    <p className="v2-eyebrow">What shapes this care</p>
                    <ul className="mt-3 space-y-3">
                      {service.approachHighlights.map((point) => (
                        <li key={point} className="flex gap-3 text-xs leading-relaxed text-[var(--v2-text-body)]">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--v2-emerald)]" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </ReadMore>
              <div className="mt-6 flex items-start gap-3 text-xs leading-relaxed text-[var(--v2-warm-grey)]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--v2-antique-gold)]" />
                <p>{service.availabilityStatus}. Ask about scheduling, suitability and preparation before booking.</p>
              </div>
              <div className="mt-6">
                <WhatsAppButton
                  message={whatsappMessages.service(service.name)}
                  label={`Enquire about ${service.shortTitle}`}
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {hasFaqs && (
        <>
          <OrganicDivider from="ivory" tone="sage" />
          <section className="v2-section v2-tint-band">
            <div className="v2-shell-width grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
              <Reveal>
                <SectionHeading eyebrow="Before your visit" title="A few useful" accent="answers." />
              </Reveal>
              <Reveal delay={V2_STAGGER}>
                <Accordion items={service.faqs} label={`${service.name} frequently asked questions`} />
              </Reveal>
            </div>
          </section>
        </>
      )}

      {hasPeopleOrEquip && (
        <>
          <OrganicDivider from={peopleEquipSage ? "ivory" : "sage"} tone={peopleEquipSage ? "sage" : "ivory"} />
          <section className={`v2-section ${peopleEquipSage ? "v2-tint-band" : ""}`}>
            <div className="v2-shell-width">
              <Reveal>
                <SectionHeading eyebrow="People & practice" title="Care, in good" accent="company." />
              </Reveal>
              <div className="mt-8 grid gap-10 sm:grid-cols-2">
                {people.length > 0 && (
                  <Reveal>
                    <p className="v2-eyebrow">Associated practitioners</p>
                    <div className="mt-4 divide-y divide-[var(--v2-forest)]/15 border-y border-[var(--v2-forest)]/15">
                      {people.map((person) => (
                        <Link
                          key={person.id}
                          href={`/doctors#${person.slug}`}
                          className="group flex items-center justify-between gap-4 py-4 transition-colors duration-[var(--v2-motion-fast)]"
                        >
                          <div>
                            <span className="text-[10px] uppercase tracking-[0.14em] text-[var(--v2-warm-grey)]">
                              {person.roleLabel} · {person.verificationStatus}
                            </span>
                            <p className="v2-display mt-1 text-xl text-[var(--v2-forest-deep)]">
                              {person.fullName}
                            </p>
                          </div>
                          <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--v2-antique-gold)] transition-transform duration-[var(--v2-motion-fast)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </Link>
                      ))}
                    </div>
                  </Reveal>
                )}
                {equipment.length > 0 && (
                  <Reveal delay={V2_STAGGER}>
                    <p className="v2-eyebrow">Associated equipment</p>
                    <div className="mt-4 divide-y divide-[var(--v2-forest)]/15 border-y border-[var(--v2-forest)]/15">
                      {equipment.map((item) => (
                        <Link
                          key={item.slug}
                          href={`/equipment#${item.slug}`}
                          className="group flex items-center gap-4 py-3"
                        >
                          <SiteImage src={item.image} alt={item.imageAlt} aspect="square" className="h-16 w-16 shrink-0" />
                          <span className="min-w-0 flex-1">
                            <span className="v2-display block text-xl text-[var(--v2-forest-deep)]">{item.name}</span>
                            <span className="mt-0.5 block text-[10px] text-[var(--v2-warm-grey)]">
                              {item.category} · availability to be confirmed
                            </span>
                          </span>
                          <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--v2-antique-gold)] transition-transform duration-[var(--v2-motion-fast)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </Link>
                      ))}
                    </div>
                  </Reveal>
                )}
              </div>
            </div>
          </section>
        </>
      )}

      {hasRelated && (
        <>
          <OrganicDivider from={isRelatedSage ? "ivory" : "sage"} tone={isRelatedSage ? "sage" : "ivory"} />
          <section className={`v2-section ${isRelatedSage ? "v2-tint-band" : ""}`}>
            <div className="v2-shell-width">
              <Reveal className="flex flex-wrap items-end justify-between gap-5">
                <SectionHeading eyebrow="Continue exploring" title="Related" accent="disciplines." />
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--v2-forest-deep)] transition-colors duration-[var(--v2-motion-fast)] hover:text-[var(--v2-emerald)]"
                >
                  All services <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </Reveal>
              <Stagger className="mt-8 grid gap-x-7 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((item) => (
                  <StaggerItem key={item.slug}>
                    <Link
                      href={`/services/${item.slug}`}
                      className="group block border-b border-[var(--v2-forest)]/20 py-5 transition-colors duration-[var(--v2-motion-fast)] hover:border-[var(--v2-antique-gold)]"
                    >
                      <span className="v2-eyebrow">{item.category}</span>
                      <span className="v2-display mt-1.5 flex items-center justify-between text-2xl text-[var(--v2-forest-deep)]">
                        <span>{item.name}</span>
                        <ArrowUpRight className="h-4 w-4 text-[var(--v2-antique-gold)] transition-transform duration-[var(--v2-motion-fast)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </Link>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </section>
        </>
      )}

      <FinalCTA from={lastTone} whatsappMessage={whatsappMessages.service(service.name)} />
    </>
  );
}

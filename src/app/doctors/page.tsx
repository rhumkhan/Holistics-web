import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { practitioners } from "@/data/doctors";
import { servicesData } from "@/data/services";
import { whatsappMessages } from "@/config/whatsapp";
import { siteImages } from "@/config/site-images";
import { PageHero } from "@/v2/components/layout/PageHero";
import { FinalCTA } from "@/v2/components/layout/FinalCTA";
import { OrganicDivider } from "@/v2/components/graphics/OrganicDivider";
import { WhatsAppButton } from "@/v2/components/ui/Pill";
import { SiteImage } from "@/components/images/SiteImage";
import { ReadMore } from "@/components/sections/ReadMore";
import { Reveal } from "@/v2/motion/Reveal";
import { V2_STAGGER } from "@/v2/motion/tokens";

export const metadata: Metadata = {
  title: "Our Doctors & Practitioners",
  description:
    "Meet the co-founding partners leading Holistic Health Curative in Abbottabad. Practitioner profiles are presented transparently pending confirmed partner credentials.",
};

export default function DoctorsPage() {
  return (
    <>
      <PageHero
        backgroundImage={siteImages.clinic.interior}
        headline="Care begins with"
        accent="listening."
        subtext="Meet the partners behind our whole-person approach. Verified details are shared only when confirmed by the clinic."
        primaryCta={{ label: "Meet our practitioners", href: "#page-content" }}
        secondaryCta={{ label: "Contact the clinic", href: "/contact" }}
        stripText="Credentials pending clinic confirmation"
      />

      <section id="page-content" className="v2-content-start bg-[var(--v2-ivory)] py-6">
        <Reveal className="v2-shell-width flex items-start gap-3 text-xs leading-relaxed text-[var(--v2-text-body)] sm:items-center">
          <ShieldCheck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[var(--v2-emerald)] sm:mt-0" />
          <p>
            Professional names, registrations and credentials are awaiting direct clinic confirmation.
          </p>
        </Reveal>
      </section>

      <OrganicDivider from="ivory" tone="sage" />
      <section className="v2-section v2-tint-band">
        <div className="v2-shell-width space-y-20 lg:space-y-28">
          {practitioners.map((partner, index) => {
            const related = servicesData.filter((service) => partner.servicesProvided.includes(service.slug));
            const reverse = index % 2 === 1;
            return (
              <article
                id={partner.slug}
                key={partner.id}
                className="grid scroll-mt-28 items-center gap-8 lg:grid-cols-12 lg:gap-14"
              >
                <Reveal className={`relative lg:col-span-5 ${reverse ? "lg:order-2" : ""}`}>
                  <div className="relative min-h-[23rem] overflow-hidden rounded-[var(--v2-radius-image)] bg-[var(--v2-sage-light)] shadow-[var(--v2-shadow-soft)] sm:min-h-[31rem]">
                    <SiteImage
                      src={partner.image}
                      alt={partner.imageAlt}
                      aspect="portrait"
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="absolute inset-0 h-full w-full opacity-35 grayscale"
                    />
                    <div className="photo-card-overlay absolute inset-0" />
                    <div className="absolute inset-x-6 bottom-6 flex items-end justify-between border-b border-[var(--v2-gold-62)] pb-4 text-[var(--v2-ivory)] sm:inset-x-9 sm:bottom-9">
                      <div>
                        <span className="v2-eyebrow text-[var(--v2-champagne)]">Founding partner</span>
                        <p className="v2-display mt-2 text-3xl text-[var(--v2-ivory)]">0{index + 1}</p>
                      </div>
                      <span className="max-w-36 text-right text-[10px] uppercase leading-relaxed tracking-[0.14em] text-[var(--v2-ivory)]/80">
                        Identity portrait<br />pending confirmation
                      </span>
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -z-10 h-24 w-24 rounded-2xl border border-[var(--v2-antique-gold)]/55 ${reverse ? "-left-3 -top-3" : "-bottom-3 -right-3"}`}
                  />
                </Reveal>

                <Reveal delay={V2_STAGGER} className={`lg:col-span-7 ${reverse ? "lg:order-1" : ""}`}>
                  <p className="v2-eyebrow">{partner.roleLabel}</p>
                  <h2 className="v2-display mt-3 max-w-[16ch] text-4xl leading-[0.95] text-[var(--v2-forest-deep)] sm:text-5xl lg:text-6xl">
                    {partner.fullName.split(" — ")[0]}
                  </h2>
                  <p className="mt-3 text-xs uppercase tracking-[0.12em] text-[var(--v2-warm-grey)]">
                    {partner.verificationStatus}
                  </p>
                  <ReadMore label="Read profile details">
                    <blockquote className="mt-5 max-w-2xl border-l-2 border-[var(--v2-antique-gold)] pl-5 font-[var(--v2-font-editorial)] text-2xl italic leading-snug text-[var(--v2-forest)] sm:text-3xl">
                      “{partner.philosophyQuote}”
                    </blockquote>
                    <p className="mt-5 max-w-2xl text-sm leading-7 text-[var(--v2-text-body)]">
                      {partner.biography}
                    </p>
                    <div className="mt-6 grid border-y border-[var(--v2-forest)]/15 sm:grid-cols-2 sm:divide-x sm:divide-[var(--v2-forest)]/15">
                      {[
                        ["Qualifications", partner.qualifications],
                        ["Education", partner.education],
                        ["Experience", partner.experience],
                        ["Awards & memberships", partner.awards],
                      ].map(([label, value]) => (
                        <div
                          key={label}
                          className="border-b border-[var(--v2-forest)]/15 py-4 sm:px-4 sm:first:pl-0 sm:nth-2:border-b sm:nth-2:pl-4 sm:nth-3:border-b-0 sm:nth-4:border-b-0"
                        >
                          <p className="v2-eyebrow">{label}</p>
                          <p className="mt-1.5 text-xs leading-relaxed text-[var(--v2-text-body)]">{value}</p>
                        </div>
                      ))}
                    </div>
                  </ReadMore>

                  <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3">
                    {related.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/services/${service.slug}`}
                        className="group inline-flex items-center gap-1.5 border-b border-[var(--v2-forest)]/25 pb-1 text-xs text-[var(--v2-forest-deep)] transition-colors duration-[var(--v2-motion-fast)] hover:border-[var(--v2-antique-gold)] hover:text-[var(--v2-emerald)]"
                      >
                        {service.name}
                        <ArrowUpRight className="h-3 w-3 transition-transform duration-[var(--v2-motion-fast)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </Link>
                    ))}
                  </div>
                  <div className="mt-7">
                    <WhatsAppButton
                      message={whatsappMessages.practitioner(partner.roleLabel)}
                      label={`Enquire with ${partner.roleLabel}`}
                      tone="outline"
                    />
                  </div>
                </Reveal>
              </article>
            );
          })}
        </div>
      </section>

      <FinalCTA from="sage" title="Connect with our practitioners." />
    </>
  );
}

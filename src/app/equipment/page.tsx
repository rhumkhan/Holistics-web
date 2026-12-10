import type { Metadata } from "next";
import { ArrowDownRight, Check } from "lucide-react";
import { equipmentData } from "@/data/equipment";
import { siteImages } from "@/config/site-images";
import { whatsappMessages } from "@/config/whatsapp";
import { PageHero } from "@/v2/components/layout/PageHero";
import { FinalCTA } from "@/v2/components/layout/FinalCTA";
import { OrganicDivider } from "@/v2/components/graphics/OrganicDivider";
import { SectionHeading } from "@/v2/components/ui/SectionHeading";
import { WhatsAppButton } from "@/v2/components/ui/Pill";
import { SiteImage } from "@/components/images/SiteImage";
import { ReadMore } from "@/components/sections/ReadMore";
import { Reveal } from "@/v2/motion/Reveal";
import { V2_STAGGER } from "@/v2/motion/tokens";

export const metadata: Metadata = {
  title: "Equipment & Facilities",
  description:
    "Explore wellness and therapy equipment referenced by Holistic Health Curative in Abbottabad, with availability confirmed directly by the clinic.",
};

export default function EquipmentPage() {
  return (
    <>
      <PageHero
        backgroundImage={equipmentData[0]?.image ?? siteImages.hero.secondary}
        headline="Tools for a more"
        accent="restful visit."
        subtext="A closer look at the equipment referenced by our clinic. Ask us to confirm current availability before your visit."
        primaryCta={{ label: "Explore equipment", href: "#page-content" }}
        secondaryCta={{ label: "Check availability", href: "/contact" }}
        stripText="Availability confirmed directly with the clinic"
      />

      <section id="page-content" className="v2-content-start bg-[var(--v2-ivory)] py-6">
        <Reveal className="v2-shell-width flex items-center gap-4">
          <span className="h-px w-9 shrink-0 bg-[var(--v2-antique-gold)]" />
          <p className="text-xs leading-relaxed text-[var(--v2-text-body)]">
            Equipment shown is matched to clinic reference materials. Availability and suitability are confirmed directly with the clinic.
          </p>
        </Reveal>
      </section>

      <OrganicDivider from="ivory" tone="sage" />
      <section className="v2-section v2-tint-band">
        <div className="v2-shell-width">
          <Reveal className="mb-12 flex items-end justify-between gap-6 border-b border-[var(--v2-forest)]/15 pb-5 sm:mb-16">
            <SectionHeading eyebrow="Clinic reference" title="Considered care," accent="grounded in place." />
            <span className="v2-display hidden text-3xl text-[var(--v2-antique-gold)] sm:block">
              {String(equipmentData.length).padStart(2, "0")}
            </span>
          </Reveal>

          <div className="space-y-16 sm:space-y-24">
            {equipmentData.map((item, index) => {
              const reverse = index % 2 === 1;
              const summaryWords = item.summary.trim().split(/\s+/);
              const summaryPreview = summaryWords.slice(0, 12).join(" ");
              const summaryContinuation = summaryWords.slice(12).join(" ");
              return (
                <article
                  id={item.slug}
                  key={item.slug}
                  className="grid scroll-mt-28 items-center gap-7 lg:grid-cols-12 lg:gap-12"
                >
                  <Reveal className={`relative lg:col-span-7 ${reverse ? "lg:order-2" : ""}`}>
                    <div className="group relative overflow-hidden rounded-[var(--v2-radius-image)] bg-[var(--v2-sage-light)]">
                      <SiteImage
                        src={item.image}
                        alt={item.imageAlt}
                        aspect="landscape"
                        hoverZoom
                        sizes="(max-width: 1024px) 100vw, 60vw"
                      />
                      <span className="absolute left-4 top-4 rounded-full bg-[var(--v2-ivory)]/92 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--v2-forest)] backdrop-blur-sm sm:left-6 sm:top-6">
                        {item.category}
                      </span>
                      <span
                        aria-hidden="true"
                        className="v2-display absolute bottom-3 right-4 text-5xl text-[var(--v2-ivory)] drop-shadow sm:bottom-5 sm:right-7 sm:text-7xl"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                  </Reveal>

                  <Reveal delay={V2_STAGGER} className={`lg:col-span-5 ${reverse ? "lg:order-1" : ""}`}>
                    <p className="v2-eyebrow">{item.availabilityNote}</p>
                    <h3 className="v2-display mt-3 text-3xl leading-[1.02] text-[var(--v2-forest-deep)] sm:text-4xl">
                      {item.name}
                    </h3>
                    <p className="mt-4 text-sm leading-7 text-[var(--v2-text-body)]">
                      {summaryPreview}
                      {summaryContinuation && "…"}
                    </p>
                    <ReadMore label="Details and highlights">
                      <div className="pt-4">
                        {summaryContinuation && (
                          <p className="mb-4 text-sm leading-7 text-[var(--v2-text-body)]">{summaryContinuation}</p>
                        )}
                        <p className="text-sm leading-7 text-[var(--v2-text-body)]">{item.description}</p>
                        <ul className="mt-4 space-y-2 border-y border-[var(--v2-forest)]/15 py-4">
                          {item.highlights.map((highlight) => (
                            <li key={highlight} className="flex gap-2.5 text-xs leading-relaxed text-[var(--v2-text-body)]">
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--v2-emerald)]" />
                              {highlight}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </ReadMore>
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                      <WhatsAppButton
                        message={whatsappMessages.equipment(item.name)}
                        label="Check availability"
                        tone="outline"
                      />
                      <a
                        href="#page-content"
                        className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--v2-warm-grey)] transition-colors duration-[var(--v2-motion-fast)] hover:text-[var(--v2-forest-deep)]"
                      >
                        Back to top <ArrowDownRight className="h-3 w-3" />
                      </a>
                    </div>
                  </Reveal>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <FinalCTA from="sage" title="Questions about clinic equipment?" />
    </>
  );
}

import type { Metadata } from "next";
import { Info } from "lucide-react";
import { siteImages } from "@/config/site-images";
import { PageHero } from "@/v2/components/layout/PageHero";
import { FinalCTA } from "@/v2/components/layout/FinalCTA";
import { OrganicDivider } from "@/v2/components/graphics/OrganicDivider";
import { ServicesCatalogClient } from "@/components/sections/ServicesCatalogClient";
import { ReadMore } from "@/components/sections/ReadMore";
import { Reveal } from "@/v2/motion/Reveal";

export const metadata: Metadata = {
  title: "Services & Disciplines",
  description:
    "Explore Holistic Health Curative's wellness pillars and complementary therapies in Abbottabad — Homeopathy, Nutrition, TCM, Acupuncture, Beauty & Therapy, and more.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        backgroundImage={siteImages.services.homeopathy}
        headline="Thoughtful therapies,"
        accent="naturally integrated."
        subtext="Explore our core pillars alongside complementary modalities mentioned in Holistic Health Curative reference materials."
        primaryCta={{ label: "Explore services", href: "#page-content" }}
        secondaryCta={{ label: "Ask the clinic", href: "/contact" }}
        stripText="Core pillars · Complementary therapies"
      />

      {/* Active Availability Notice */}
      <section id="page-content" className="v2-content-start bg-[var(--v2-ivory)] py-6">
        <Reveal className="v2-shell-width flex items-start gap-3 text-xs leading-relaxed text-[var(--v2-text-body)] sm:items-center">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--v2-emerald)] sm:mt-0" />
          <div>
            <p>
              <strong className="font-semibold text-[var(--v2-forest-deep)]">Service Confirmation Notice:</strong>{" "}
              Core pillars and referenced therapies are listed; confirm scheduling and practitioner availability with the clinic via WhatsApp.
            </p>
            <ReadMore label="Read the full confirmation note">
              <p className="pt-3">
                Disciplines below reflect both core clinic pillars and therapies referenced in supplied clinic materials. Active scheduling and practitioner availability should always be confirmed directly via WhatsApp.
              </p>
            </ReadMore>
          </div>
        </Reveal>
      </section>

      <OrganicDivider from="ivory" tone="sage" />
      <section className="v2-section v2-tint-band">
        <div className="v2-shell-width">
          <ServicesCatalogClient />
        </div>
      </section>

      <FinalCTA from="sage" title="Unsure where to begin?" />
    </>
  );
}

import type { Metadata } from "next";
import { HelpCircle } from "lucide-react";
import { siteImages } from "@/config/site-images";
import { whatsappMessages } from "@/config/whatsapp";
import { PageHero } from "@/v2/components/layout/PageHero";
import { FinalCTA } from "@/v2/components/layout/FinalCTA";
import { WhatsAppButton } from "@/v2/components/ui/Pill";
import { FaqsAccordionClient } from "@/components/sections/FaqsAccordionClient";
import { Reveal } from "@/v2/motion/Reveal";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Frequently asked questions about Holistic Health Curative in Abbottabad — appointments via WhatsApp, active services, equipment verification, and clinic details.",
};

export default function FaqsPage() {
  return (
    <>
      <PageHero
        backgroundImage={siteImages.clinic.interior}
        headline="Answers with"
        accent="clarity & honesty."
        subtext="Explore common questions about Holistic Health Curative, WhatsApp appointment coordination, active services, and clinic facilities."
        primaryCta={{ label: "Browse answers", href: "#page-content" }}
        secondaryCta={{ label: "Ask on WhatsApp", message: whatsappMessages.general }}
        stripText="Appointments · Services · Clinic details"
      />

      <section id="page-content" className="v2-section v2-content-start">
        <div className="v2-shell-width">
          <FaqsAccordionClient />

          {/* Direct Question Fallback Box */}
          <Reveal className="v2-card mt-14 flex flex-col items-start justify-between gap-6 p-7 sm:flex-row sm:items-center sm:p-9">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--v2-antique-gold)]/45 bg-[var(--v2-ivory)] text-[var(--v2-emerald)]">
                <HelpCircle className="h-5 w-5" />
              </div>
              <div>
                <h2 className="v2-display text-2xl text-[var(--v2-forest-deep)]">
                  Have a specific clinic question?
                </h2>
                <p className="mt-1 text-sm text-[var(--v2-text-body)]">
                  We avoid publishing unverified clinical answers online. Message
                  our clinic desk directly on WhatsApp for personal assistance.
                </p>
              </div>
            </div>

            <WhatsAppButton
              message={whatsappMessages.general}
              label="Ask on WhatsApp"
              className="shrink-0"
            />
          </Reveal>
        </div>
      </section>

      <FinalCTA from="ivory" />
    </>
  );
}

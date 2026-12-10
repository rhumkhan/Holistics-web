import { Suspense } from "react";
import type { Metadata } from "next";
import { BookOpenCheck } from "lucide-react";
import { featuredHomeArticles } from "@/data/articles";
import { siteImages } from "@/config/site-images";
import { PageHero } from "@/v2/components/layout/PageHero";
import { FinalCTA } from "@/v2/components/layout/FinalCTA";
import { OrganicDivider } from "@/v2/components/graphics/OrganicDivider";
import { HealthLibraryClient } from "@/components/sections/HealthLibraryClient";
import { Reveal } from "@/v2/motion/Reveal";

export const metadata: Metadata = {
  title: "Health Library",
  description:
    "Educational wellness guides on digestive health, joint mobility, nutrition, sleep hygiene, and stress resilience curated by Holistic Health Curative.",
};

export default function HealthLibraryPage() {
  return (
    <>
      <PageHero
        backgroundImage={featuredHomeArticles[0]?.image ?? siteImages.hero.secondary}
        headline="The Holistic"
        accent="Health Library."
        subtext="Accessible educational guides across digestive rhythm, pain and mobility awareness, restorative sleep, and mindful nutrition."
        primaryCta={{ label: "Browse guides", href: "#page-content" }}
        secondaryCta={{ label: "Ask the clinic", href: "/contact" }}
        stripText="Educational wellness information"
      />

      {/* Strict Educational Disclaimer */}
      <section id="page-content" className="v2-content-start bg-[var(--v2-ivory)] py-6">
        <Reveal className="v2-shell-width flex items-start gap-3 text-xs leading-relaxed text-[var(--v2-text-body)] sm:items-center">
          <BookOpenCheck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--v2-emerald)] sm:mt-0" />
          <p>
            <strong className="font-semibold text-[var(--v2-forest-deep)]">
              Educational Resource Notice:
            </strong>{" "}
            Articles in this library provide general wellness education only.
            They do not constitute medical diagnosis, prescriptions, dosages,
            or guarantees of cure for any condition.
          </p>
        </Reveal>
      </section>

      <OrganicDivider from="ivory" tone="sage" />
      <section className="v2-section v2-tint-band">
        <div className="v2-shell-width">
          <Suspense
            fallback={
              <div className="v2-card p-10 text-center text-sm text-[var(--v2-warm-grey)]">
                Loading Health Library guides...
              </div>
            }
          >
            <HealthLibraryClient />
          </Suspense>
        </div>
      </section>

      <FinalCTA from="sage" title="Explore supportive lifestyle care." />
    </>
  );
}

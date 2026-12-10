import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, HeartHandshake, Leaf, Sparkles } from "lucide-react";
import { siteImages } from "@/config/site-images";
import { siteConfig } from "@/config/site-config";
import { practitioners } from "@/data/doctors";
import { PageHero } from "@/v2/components/layout/PageHero";
import { FinalCTA } from "@/v2/components/layout/FinalCTA";
import { OrganicDivider } from "@/v2/components/graphics/OrganicDivider";
import { LeafWatermark } from "@/v2/components/graphics/LeafWatermark";
import { SectionHeading } from "@/v2/components/ui/SectionHeading";
import { SiteImage } from "@/components/images/SiteImage";
import { ClipImageReveal } from "@/components/animations/ClipImageReveal";
import { ReadMore } from "@/components/sections/ReadMore";
import { Reveal } from "@/v2/motion/Reveal";
import { Stagger, StaggerItem } from "@/v2/motion/Stagger";
import { V2_STAGGER } from "@/v2/motion/tokens";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover the philosophy, heritage, and whole-person wellness values of Holistic Health Curative (HHC) in Abbottabad, Pakistan.",
};

const valuesList = [
  { icon: Leaf, title: "Rooted in Nature", description: "We draw inspiration from botanical, homeopathic, and classical Eastern wisdom that respects the body's own pace." },
  { icon: HeartHandshake, title: "Unhurried Listening", description: "Consultations are structured for thoughtful dialogue rather than rushed clinical turnover." },
  { icon: Compass, title: "Honest Clarity", description: "We publish only verified claims and transparently label clinical details, hours, and services awaiting client confirmation." },
  { icon: Sparkles, title: "Whole-Person Harmony", description: "Every pathway considers physical ease, nutrition, emotional steadiness, and restful living together." },
];

const dimensions = [
  { label: "01", title: "Physical body", text: "Supporting daily comfort, movement, digestion, and restful sleep rhythms through natural nourishment and gentle therapies." },
  { label: "02", title: "Clarity of mind", text: "Providing clear educational understanding so visitors feel informed and empowered without fear or overwhelm." },
  { label: "03", title: "Quiet spirit", text: "Offering sanctuary spaces with warm timber, linen, and calm acoustics." },
  { label: "04", title: "Emotional ease", text: "Listening respectfully to how stress, seasons, and life transitions weave into physical vitality." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        backgroundImage={siteImages.clinic.entry}
        headline="Care, rooted in"
        accent="nature."
        subtext="A professional wellness centre bringing natural healing principles and personal care together in Abbottabad."
        primaryCta={{ label: "Explore our story", href: "#page-content" }}
        secondaryCta={{ label: "Contact the clinic", href: "/contact" }}
        stripText="Holistic Health Curative · Abbottabad"
      />

      <section id="page-content" className="v2-section v2-content-start">
        <div className="v2-shell-width grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="v2-about-visual relative lg:col-span-7">
            <ClipImageReveal className="overflow-hidden rounded-t-[10rem] rounded-b-2xl sm:rounded-t-[15rem]">
              <SiteImage
                src={siteImages.clinic.reception}
                alt="Holistic Health Curative reception lounge in warm stone and forest tones"
                aspect="landscape"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
            </ClipImageReveal>
            <Reveal delay={V2_STAGGER} className="v2-card absolute bottom-4 right-4 max-w-[15rem] p-4 sm:bottom-8 sm:right-8 sm:p-6">
              <p className="v2-eyebrow">Our beginning</p>
              <p className="v2-display mt-2 text-4xl leading-none text-[var(--v2-forest)]">{siteConfig.established.year}</p>
              <p className="mt-1.5 text-[10px] leading-relaxed text-[var(--v2-warm-grey)]">{siteConfig.established.confirmationNote}</p>
            </Reveal>
          </div>
          <Reveal delay={V2_STAGGER} className="v2-about-copy lg:col-span-5">
            <SectionHeading
              eyebrow="A quieter kind of care"
              title="Stewarding holistic wellness in"
              accent="Abbottabad."
            >
              <p>
                Holistic Health Curative was envisioned as a warm, calm wellness centre in Abbottabad.
              </p>
            </SectionHeading>
            <ReadMore label="Read our story">
              <div className="space-y-4 pt-4 text-sm leading-7 text-[var(--v2-text-body)] sm:text-base">
                <p>Holistic Health Curative (HHC) was envisioned as a warm, calm, and thoughtfully curated wellness centre in Abbottabad, Pakistan. Clinic reference records note its founding in {siteConfig.established.year} (subject to final client archive confirmation).</p>
                <p>Rather than separating physical discomfort from nourishment, stress, sleep, or emotional rhythm, the centre brings together Homeopathy, Nutrition, Traditional Chinese Medicine, Acupuncture, and Beauty &amp; Therapy rituals.</p>
                <p>Specific archival dates, practitioner biographies, and current service availability remain pending final confirmation by HHC&apos;s clinic partners.</p>
              </div>
            </ReadMore>
          </Reveal>
        </div>
      </section>

      <OrganicDivider from="ivory" tone="sage" />
      <section className="v2-section v2-tint-band relative overflow-hidden">
        <LeafWatermark className="absolute -right-24 top-10 h-96 w-80 text-[var(--v2-emerald)] opacity-[.06]" />
        <div className="v2-shell-width relative z-10 grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <SectionHeading eyebrow="Our philosophy" title="Body, mind, spirit &" accent="emotions.">
              <p>
                We see each visitor as an interconnected whole, adapting conversation and restorative care to the season of life they are in.
              </p>
            </SectionHeading>
          </Reveal>
          <Stagger className="divide-y divide-[var(--v2-forest)]/15 border-y border-[var(--v2-forest)]/15 lg:col-span-7 lg:col-start-6">
            {dimensions.map((item) => {
              const words = item.text.trim().split(/\s+/);
              const preview = words.slice(0, 10).join(" ");
              const continuation = words.slice(10).join(" ");
              return (
                <StaggerItem key={item.label}>
                  <article className="grid gap-2 py-5 sm:grid-cols-[4rem_1fr] sm:gap-5 sm:py-6">
                    <span className="font-[var(--v2-font-editorial)] text-3xl text-[var(--v2-antique-gold)]">{item.label}</span>
                    <div className="grid gap-1 sm:grid-cols-[minmax(9rem,0.7fr)_1.3fr] sm:gap-6">
                      <h3 className="v2-display text-2xl text-[var(--v2-forest-deep)] sm:text-3xl">{item.title}</h3>
                      <div>
                        <p className="text-xs leading-relaxed text-[var(--v2-text-body)] sm:text-sm">{preview}{continuation && "…"}</p>
                        {continuation && <ReadMore label="Read more"><p className="pt-3 text-xs leading-relaxed text-[var(--v2-text-body)] sm:text-sm">{continuation}</p></ReadMore>}
                      </div>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      <OrganicDivider from="sage" tone="ivory" />
      <section className="v2-section">
        <div className="v2-shell-width">
          <Reveal className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="The HHC approach"
              title="Guided by gentleness &amp;"
              accent="clinical integrity."
            />
            <p className="max-w-xs text-xs leading-relaxed text-[var(--v2-warm-grey)]">
              Four values shape how we meet each person who visits.
            </p>
          </Reveal>
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {valuesList.map((value, index) => {
              const Icon = value.icon;
              const words = value.description.trim().split(/\s+/);
              const preview = words.slice(0, 10).join(" ");
              const continuation = words.slice(10).join(" ");
              return (
                <StaggerItem key={value.title}>
                  <article className="v2-card flex h-full flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between">
                        <Icon className="h-5 w-5 text-[var(--v2-emerald)]" strokeWidth={1.3} />
                        <span className="font-[var(--v2-font-editorial)] text-xl text-[var(--v2-antique-gold)]">0{index + 1}</span>
                      </div>
                      <h3 className="v2-display mt-6 text-2xl text-[var(--v2-forest-deep)]">{value.title}</h3>
                      <p className="mt-2 text-xs leading-relaxed text-[var(--v2-text-body)]">{preview}{continuation && "…"}</p>
                    </div>
                    {continuation && <ReadMore label="Read more"><p className="pt-3 text-xs leading-relaxed text-[var(--v2-text-body)]">{continuation}</p></ReadMore>}
                  </article>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      <OrganicDivider from="ivory" tone="sage" />
      <section className="v2-section v2-tint-band">
        <div className="v2-shell-width">
          <Reveal className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <SectionHeading eyebrow="Leadership" title="Meet our" accent="clinic partners." />
            <Link href="/doctors" className="group inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-[var(--v2-forest-deep)] transition-colors duration-[var(--v2-motion-fast)] hover:text-[var(--v2-emerald)]">
              Practitioner profiles <ArrowRight className="h-4 w-4 transition-transform duration-[var(--v2-motion-fast)] group-hover:translate-x-1" />
            </Link>
          </Reveal>
          <Stagger className="mt-8 grid gap-8 lg:grid-cols-2 lg:gap-12">
            {practitioners.map((partner, index) => (
              <StaggerItem key={partner.id}>
                <article className="v2-card grid h-full grid-cols-[3rem_1fr] gap-4 p-6 sm:grid-cols-[4.5rem_1fr] sm:gap-6 sm:p-7">
                  <span className="font-[var(--v2-font-editorial)] text-4xl text-[var(--v2-antique-gold)] sm:text-5xl">0{index + 1}</span>
                  <div>
                    <span className="v2-eyebrow">{partner.roleLabel}</span>
                    <h3 className="v2-display mt-2 text-2xl text-[var(--v2-forest-deep)] sm:text-3xl">{partner.fullName.split(" — ")[0]}</h3>
                    <ReadMore label="Read partner profile">
                      <p className="pt-3 text-xs leading-relaxed text-[var(--v2-text-body)]">{partner.biography}</p>
                    </ReadMore>
                    <p className="mt-3 inline-flex rounded-full border border-[var(--v2-antique-gold)]/45 px-3 py-1 text-[10px] uppercase tracking-[0.12em] text-[var(--v2-warm-grey)]">{partner.verificationStatus}</p>
                    <Link href={`/doctors#${partner.slug}`} className="group mt-4 flex w-fit items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--v2-forest-deep)] transition-colors duration-[var(--v2-motion-fast)] hover:text-[var(--v2-emerald)]">
                      View profile <ArrowRight className="h-3.5 w-3.5 transition-transform duration-[var(--v2-motion-fast)] group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <FinalCTA from="sage" title="Start with a thoughtful conversation." />
    </>
  );
}

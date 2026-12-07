import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteImages } from "@/config/site-images";
import { siteConfig } from "@/config/site-config";
import { SiteImage } from "@/components/images/SiteImage";
import { FadeUp } from "@/components/animations/RevealText";
import { ClipImageReveal } from "@/components/animations/ClipImageReveal";

const holisticDimensions = [
  { title: "Body", detail: "Physical ease & vitality" },
  { title: "Mind", detail: "Clarity & calm focus" },
  { title: "Spirit", detail: "Quiet natural balance" },
  { title: "Emotions", detail: "Unhurried, attentive care" },
];

export function BrandIntroductionSection() {
  return (
    <section
      id="brand-introduction"
      className="relative overflow-hidden bg-ivory py-20 sm:py-24 lg:py-28"
    >
      <div className="v2-shell-width grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Editorial Narrative — Streamlined */}
        <div className="lg:col-span-6">
          <FadeUp>
            <p className="eyebrow-label text-forest">Our Sanctuary</p>

            <h2 className="mt-5 font-editorial text-4xl font-normal leading-[1.08] text-forest sm:text-5xl lg:text-[3.3rem]">
              Holistic care for the{" "}
              <em className="italic text-botanical">whole person.</em>
            </h2>
          </FadeUp>

          <FadeUp delay={0.08}>
            <p className="mt-5 text-base leading-relaxed text-charcoal/85 sm:text-lg">
              Rooted in Abbottabad (est. {siteConfig.established.year}
              <span title={siteConfig.established.confirmationNote}>*</span>),
              Holistic Health Curative brings natural therapies together inside
              calm, unhurried rooms.
            </p>
            <p className="mt-2 text-xs text-warm-grey">
              *{siteConfig.established.confirmationNote}.
            </p>
          </FadeUp>

          {/* Compact 4-Dimension Strip */}
          <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-0 border-y border-forest/15 sm:grid-cols-4">
            {holisticDimensions.map((dim, idx) => (
              <FadeUp key={dim.title} delay={idx * 0.05}>
                <div className="py-4 sm:py-5">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-editorial text-2xl font-medium text-forest">
                      {dim.title}
                    </h3>
                    <span className="text-[10px] font-medium uppercase tracking-[0.15em] text-warm-grey">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-warm-grey">{dim.detail}</p>
                </div>
              </FadeUp>
            ))}
          </div>

          <FadeUp delay={0.14} className="mt-8">
            <Link
              href="/about"
              className="group inline-flex items-center gap-3 border-b border-forest/35 pb-2 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition-colors hover:border-botanical hover:text-botanical"
            >
              <span>Our Story &amp; Philosophy</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-[var(--motion-fast)] group-hover:translate-x-1" />
            </Link>
          </FadeUp>
        </div>

        {/* Quiet interior images with restrained overlap and no stacked parallax. */}
        <div className="relative lg:col-span-6">
          <div className="relative mx-auto max-w-lg pb-12 sm:pb-16 lg:max-w-none">
            <ClipImageReveal className="rounded-t-[12rem] rounded-b-2xl shadow-[0_28px_60px_-24px_var(--v2-forest-18)]">
              <SiteImage
                src={siteImages.clinic.entry}
                alt="The clinic entrance in Abbottabad, with its wooden doors and waiting area"
                aspect="landscape"
                sizes="(max-width: 1024px) 100vw, 48vw"
              />
            </ClipImageReveal>

              <ClipImageReveal
                delay={0.12}
                className="absolute bottom-0 right-0 w-3/5 rounded-2xl border-[6px] border-ivory shadow-[0_24px_48px_-18px_var(--v2-forest-18)] sm:w-1/2"
              >
                <SiteImage
                  src={siteImages.clinic.interior}
                  alt="Softly lit wellness room with natural linen and timber"
                  aspect="landscape"
                  sizes="(max-width: 1024px) 75vw, 32vw"
                />
              </ClipImageReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

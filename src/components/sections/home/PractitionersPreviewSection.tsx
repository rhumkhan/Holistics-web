import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { practitioners } from "@/data/doctors";
import { whatsappMessages } from "@/config/whatsapp";
import { WhatsAppButton } from "@/components/buttons/WhatsAppButton";
import { FadeUp } from "@/components/animations/RevealText";

export function PractitionersPreviewSection() {
  return (
    <section className="relative overflow-hidden bg-cream/55 py-20 text-charcoal sm:py-24 lg:py-28">
      <div className="v2-shell-width">
        <FadeUp className="mx-auto max-w-2xl text-center">
          <p className="eyebrow-label text-botanical">Meet Our Practitioners</p>
          <h2 className="mt-3 font-editorial text-4xl font-normal leading-[1.08] text-forest sm:text-5xl lg:text-[3.3rem]">
            Guided by{" "}
            <em className="italic text-botanical">two clinic partners</em>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-charcoal/75 sm:text-base">
            Equal stewardship — full credentials published upon client
            confirmation.
          </p>
        </FadeUp>

        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-14">
          {practitioners.map((partner, idx) => (
            <FadeUp key={partner.id} delay={idx * 0.08}>
              <article className="h-full border-t border-forest/20 pt-6 text-charcoal">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-editorial text-4xl text-forest/45 sm:text-5xl">
                    0{idx + 1}
                  </span>
                  <span className="eyebrow-label text-forest">{partner.roleLabel}</span>
                </div>

                <h3 className="mt-5 font-editorial text-3xl font-medium leading-tight text-forest sm:text-4xl">
                  {partner.fullName}
                </h3>
                <p className="mt-2 text-xs uppercase tracking-[0.12em] text-warm-grey">
                  Profile details pending confirmation
                </p>

                <blockquote className="mt-6 max-w-xl border-l border-sand pl-5 font-editorial text-xl italic leading-relaxed text-forest/90 sm:text-2xl">
                  &ldquo;{partner.philosophyQuote}&rdquo;
                </blockquote>

                <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-charcoal/75">
                  {partner.specializations.slice(0, 2).map((spec) => (
                    <span key={spec} className="border-b border-forest/15 pb-1">
                      {spec}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-forest/15 pt-5">
                  <Link
                    href={`/doctors#${partner.slug}`}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:text-botanical focus-visible:outline-2 focus-visible:outline-forest"
                  >
                    <span>Full Profile</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>

                  <WhatsAppButton
                    message={whatsappMessages.practitioner(partner.roleLabel)}
                    label="Enquire"
                    variant="outline"
                    size="sm"
                  />
                </div>
              </article>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

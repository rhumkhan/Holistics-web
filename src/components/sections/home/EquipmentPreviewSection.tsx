"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { featuredHomeEquipment } from "@/data/equipment";
import { whatsappMessages } from "@/config/whatsapp";
import { SiteImage } from "@/components/images/SiteImage";
import { WhatsAppButton } from "@/components/buttons/WhatsAppButton";
import { FadeUp } from "@/components/animations/RevealText";
import { ClipImageReveal } from "@/components/animations/ClipImageReveal";
import { cn } from "@/lib/utils";

// Only show homepage items with a visually matching existing image.
const homepageEquipment = featuredHomeEquipment.filter((item) =>
  ["jade-stone-massage-bed", "massage-chair"].includes(item.slug)
);

export function EquipmentPreviewSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem =
    homepageEquipment[activeIndex] ?? homepageEquipment[0];

  return (
    <section className="relative overflow-hidden bg-ivory py-20 sm:py-24 lg:py-28">
      <div className="v2-shell-width">
        <FadeUp className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="eyebrow-label text-botanical">
              Equipment &amp; Facilities
            </p>
            <h2 className="mt-3 font-editorial text-4xl font-normal leading-[1.08] text-forest sm:text-5xl">
              Serene suites &amp;{" "}
              <em className="italic text-botanical">facilities</em>
            </h2>
            <p className="mt-3 text-sm text-charcoal/75 sm:text-base">
              Equipment availability is confirmed directly via WhatsApp.
            </p>
          </div>

          <Link
            href="/equipment"
            className="group inline-flex shrink-0 items-center gap-2.5 self-start rounded-full border border-forest/30 bg-ivory px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-all duration-[var(--motion-fast)] hover:border-forest hover:bg-forest hover:text-ivory lg:self-auto"
          >
            <span>All Facilities</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-[var(--motion-fast)] group-hover:translate-x-1" />
          </Link>
        </FadeUp>

        <div className="mt-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Interactive Selector List */}
          <div className="divide-y divide-forest/15 border-y border-forest/15 lg:col-span-5">
            {homepageEquipment.map((item, idx) => {
              const selected = idx === activeIndex;
              return (
                <FadeUp key={item.slug} delay={idx * 0.05}>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-pressed={selected}
                    className={cn(
                      "w-full px-3 py-5 text-left transition-colors duration-[var(--motion-fast)] sm:px-4",
                      selected
                        ? "text-forest"
                        : "text-charcoal/70 hover:text-forest"
                    )}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={cn(
                          "text-[10px] font-semibold uppercase tracking-[0.18em]",
                          selected ? "text-botanical" : "text-warm-grey"
                        )}
                      >
                        {item.category}
                      </span>
                      <span
                        className={cn(
                          "font-editorial text-xs",
                          selected ? "text-forest" : "text-warm-grey"
                        )}
                      >
                        0{idx + 1}
                      </span>
                    </div>
                    <p
                      className={cn(
                        "mt-1 font-editorial text-xl font-medium sm:text-2xl",
                        "text-forest"
                      )}
                    >
                      {item.name}
                    </p>
                  </button>
                </FadeUp>
              );
            })}
          </div>

          {/* Active Showcase Card */}
          <div className="lg:col-span-7">
            <div key={activeItem.slug}>
              <ClipImageReveal className="overflow-hidden rounded-t-[9rem] rounded-b-xl">
                  <SiteImage
                    src={activeItem.image}
                    alt={activeItem.imageAlt}
                    aspect="landscape"
                    sizes="(max-width: 1024px) 100vw, 55vw"
                  />
              </ClipImageReveal>

              <div className="pt-6 sm:pt-8">
                    <p className="eyebrow-label text-botanical">
                      Availability pending confirmation
                    </p>

                    <h3 className="mt-3 font-editorial text-2xl font-medium text-forest sm:text-3xl">
                      {activeItem.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal/80 sm:text-base">
                      {activeItem.summary}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-forest/15 pt-5">
                      <WhatsAppButton
                        message={whatsappMessages.equipment(activeItem.name)}
                        label="Check Availability"
                        variant="forest"
                        size="sm"
                      />
                      <Link
                        href="/equipment"
                        className="text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:text-botanical"
                      >
                        Full Equipment Details →
                      </Link>
                    </div>
                <p className="mt-5 text-xs leading-relaxed text-warm-grey">
                  Equipment imagery is illustrative. Confirm current availability directly with the clinic.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

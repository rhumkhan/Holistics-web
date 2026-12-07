"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { coreHomepageServices } from "@/data/services";
import { SiteImage } from "@/components/images/SiteImage";
import { LUXURY_EASE, MOTION_DURATION } from "@/lib/animations";
import { V2_REVEAL_DISTANCE } from "@/v2/motion/tokens";

export function ServicesShowcase() {
  const [activeSlug, setActiveSlug] = useState(coreHomepageServices[0]?.slug ?? "");
  const reduce = useReducedMotion();
  const active = coreHomepageServices.find((service) => service.slug === activeSlug) ?? coreHomepageServices[0];

  if (!active) return null;

  return (
    <div className="mt-10 grid items-start gap-7 lg:grid-cols-12 lg:gap-12">
      <nav aria-label="Core care disciplines" className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-3 sm:-mx-8 sm:px-8 lg:col-span-5 lg:mx-0 lg:block lg:overflow-visible lg:px-0 lg:pb-0">
        {coreHomepageServices.map((service, index) => {
          const selected = service.slug === active.slug;
          return (
            <button
              key={service.slug}
              type="button"
              aria-pressed={selected}
              onMouseEnter={() => setActiveSlug(service.slug)}
              onFocus={() => setActiveSlug(service.slug)}
              onClick={() => setActiveSlug(service.slug)}
              className={`group relative min-w-[14rem] snap-start border-b px-4 py-4 text-left transition-colors duration-[var(--motion-fast)] sm:min-w-[16rem] lg:min-w-0 lg:px-0 lg:py-5 ${selected ? "border-botanical text-forest" : "border-forest/15 text-charcoal/65 hover:text-forest"}`}
            >
              <span className="flex items-center justify-between gap-4">
                <span className="font-editorial text-xl font-medium sm:text-2xl">{service.shortTitle}</span>
                <span className={`font-editorial text-sm ${selected ? "text-gold" : "text-warm-grey/60"}`}>{String(index + 1).padStart(2, "0")}</span>
              </span>
              <span className="mt-1 block text-[11px] leading-relaxed text-charcoal/65 lg:max-w-xs">{service.tagline}</span>
            </button>
          );
        })}
      </nav>

      <div className="relative lg:col-span-7">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.slug}
            initial={reduce ? false : { opacity: 0, y: V2_REVEAL_DISTANCE }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: reduce ? 0 : MOTION_DURATION.base, ease: LUXURY_EASE }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-t-[9rem] rounded-b-2xl bg-sage">
              <SiteImage src={active.image} alt={active.imageAlt} aspect="landscape" sizes="(max-width: 1024px) 100vw, 58vw" hoverZoom />
              <span className="absolute inset-0 bg-gradient-to-t from-forest-deep/45 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-5 text-[9px] uppercase tracking-[0.2em] text-ivory/90 sm:bottom-6 sm:left-7">{active.category}</span>
            </div>
            <div className="flex flex-wrap items-end justify-between gap-5 border-b border-forest/20 py-5 sm:py-6">
              <div className="max-w-xl">
                <h3 className="font-editorial text-3xl font-medium leading-none text-forest sm:text-4xl">{active.name}</h3>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-charcoal/70">{active.shortDescription}</p>
              </div>
              <Link href={`/services/${active.slug}`} className="group inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/50 text-forest transition-colors hover:bg-forest hover:text-ivory" aria-label={`Explore ${active.name}`}>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
        <Link href="/services" className="group mt-6 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-forest hover:text-botanical">
          Browse all disciplines <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}

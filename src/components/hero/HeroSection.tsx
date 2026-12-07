"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, Leaf } from "lucide-react";
import { siteImages } from "@/config/site-images";
import { whatsappMessages } from "@/config/whatsapp";
import { WhatsAppButton } from "@/components/buttons/WhatsAppButton";
import { SiteImage } from "@/components/images/SiteImage";
import { LUXURY_EASE, MOTION_DURATION } from "@/lib/animations";

export function HeroSection() {
  const reduce = useReducedMotion();
  const enter = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduce ? 0 : MOTION_DURATION.base, delay: reduce ? 0 : delay, ease: LUXURY_EASE },
  });

  return (
    <section className="relative isolate overflow-hidden bg-forest-deep px-3 pb-3 pt-[5.6rem] sm:px-5 sm:pb-5 sm:pt-24">
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        initial={reduce ? false : { scale: 1.04 }}
        animate={{ scale: 1 }}
        transition={{ duration: reduce ? 0 : 1.8, ease: LUXURY_EASE }}
      >
        <SiteImage
          src={siteImages.hero.main}
          alt=""
          priority
          sizes="100vw"
          className="h-full w-full"
          imageClassName="object-cover object-center"
        />
        <div className="absolute inset-0 bg-forest-deep/35" />
      </motion.div>

      <div className="relative mx-auto min-h-[min(830px,calc(100svh-7rem))] max-w-[100rem] overflow-hidden rounded-[1.7rem] border border-ivory/60 bg-forest-deep/15 text-ivory sm:min-h-[min(850px,calc(100svh-8rem))] sm:rounded-[2.5rem]">
        <motion.div
          aria-hidden="true"
          className="absolute inset-0"
          initial={reduce ? false : { scale: 1.045 }}
          animate={{ scale: 1 }}
          transition={{ duration: reduce ? 0 : 1.5, ease: LUXURY_EASE }}
        >
          <SiteImage
            src={siteImages.hero.main}
            alt="A calm wellness sanctuary filled with natural light"
            priority
            sizes="100vw"
            className="h-full w-full"
          />
          <div className="hero-image-overlay absolute inset-0" />
          <div className="hero-image-overlay-bottom absolute inset-0" />
        </motion.div>

        <div className="relative flex min-h-[inherit] flex-col justify-between p-6 sm:p-9 lg:p-14 xl:p-16">
          <motion.div {...enter(0.12)} className="flex items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-ivory/35 bg-forest/20 px-4 py-2 text-[9px] uppercase tracking-[0.2em] text-ivory/90 backdrop-blur-sm sm:text-[10px]">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              Abbottabad · Natural Wellness
            </div>
            <span className="hidden items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-ivory/75 sm:flex">
              <Leaf className="h-4 w-4 text-gold-light" strokeWidth={1.3} />
              Whole-person care
            </span>
          </motion.div>

          <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="max-w-3xl lg:col-span-8">
              <motion.p {...enter(0.22)} className="eyebrow-label flex items-center gap-3 text-ivory/85">
                <span className="h-px w-8 bg-gold" />Holistic Health Curative
              </motion.p>
              <motion.h1 {...enter(0.3)} className="mt-5 font-editorial text-[clamp(3.35rem,8vw,7.75rem)] font-light leading-[0.86] tracking-[-0.05em] text-ivory">
                Natural Healing.<br />
                <em className="font-light text-gold-light">A Healthier Life.</em>
              </motion.h1>
              <motion.p {...enter(0.4)} className="mt-6 max-w-xl text-sm leading-6 text-ivory/85 sm:text-base sm:leading-7">
                Homeopathy, Nutrition, Traditional Chinese Medicine, and restorative therapies, thoughtfully brought together.
              </motion.p>
              <motion.div {...enter(0.48)} className="mt-7 flex flex-wrap items-center gap-3 sm:mt-9 sm:gap-5">
                <WhatsAppButton message={whatsappMessages.homepage} label="WhatsApp Consultation" variant="gold" size="lg" magnetic />
                <Link href="/services" className="group inline-flex items-center gap-2 border-b border-ivory/55 pb-2 text-xs font-medium uppercase tracking-[0.13em] text-ivory transition-colors hover:border-gold hover:text-gold-light">
                  Explore our care <ArrowRight className="h-4 w-4 transition-transform duration-[var(--motion-fast)] group-hover:translate-x-1" />
                </Link>
              </motion.div>
            </div>

            <motion.aside
              {...enter(0.5)}
              className="relative ml-auto w-full max-w-sm overflow-hidden rounded-[1.4rem] border border-ivory/80 bg-ivory p-4 text-forest shadow-[0_28px_70px_-35px_var(--v2-forest-deep-55)] sm:p-5 lg:col-span-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-botanical">Your wellbeing, in view</p>
                  <p className="mt-2 font-editorial text-2xl leading-none sm:text-3xl">A more whole approach.</p>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/45 text-botanical">
                  <Leaf className="h-4 w-4" strokeWidth={1.4} />
                </span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2 border-t border-forest/15 pt-3 text-[9px] font-medium uppercase tracking-[0.12em] text-charcoal/70 sm:text-[10px]">
                <span>Homeopathy</span><span>Nutrition</span>
                <span>Traditional Chinese Medicine</span><span>Beauty &amp; Therapy</span>
              </div>
              <Link href="/about" className="group mt-4 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:text-botanical">
                Our approach <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.aside>
          </div>

          <motion.div {...enter(0.58)} className="mt-8 grid gap-3 border-t border-ivory/30 pt-4 text-[9px] uppercase tracking-[0.16em] text-ivory/80 sm:grid-cols-3 sm:gap-6 sm:text-[10px]">
            {["Six core disciplines", "Abbottabad sanctuary", "Direct WhatsApp desk"].map((label, index) => (
              <span key={label} className="flex items-center gap-2 sm:justify-center sm:first:justify-start">
                <span className="font-editorial text-lg text-gold-light">0{index + 1}</span>{label}
              </span>
            ))}
          </motion.div>
        </div>

        <a href="#brand-introduction" aria-label="Scroll to learn about the clinic" className="absolute bottom-5 right-6 hidden items-center gap-2 text-[9px] uppercase tracking-[0.2em] text-ivory/75 transition-colors hover:text-gold-light lg:flex">
          Discover <ArrowDown className="h-3.5 w-3.5" />
        </a>
      </div>
    </section>
  );
}

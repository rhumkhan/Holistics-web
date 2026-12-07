import Link from "next/link";
import Image from "next/image";
import { MapPin, Mail, Phone } from "lucide-react";
import { siteImages } from "@/config/site-images";
import { siteConfig } from "@/config/site-config";
import { getWhatsAppUrl, whatsappMessages } from "@/config/whatsapp";
import { coreHomepageServices } from "@/data/services";
import { WhatsAppButton } from "@/components/buttons/WhatsAppButton";
import { SiteImage } from "@/components/images/SiteImage";
import { FadeUp } from "@/components/animations/RevealText";
import { ReadMore } from "@/components/sections/ReadMore";

export function Footer() {
  return (
    <footer className="relative z-10 overflow-hidden border-t border-sand/25 bg-forest-deep text-ivory">
      {/* A quiet botanical tint keeps the footer connected to the page palette. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 right-0 h-96 w-96 rounded-full bg-botanical/[0.08] blur-3xl"
      />

      <div className="relative border-b border-ivory/10 bg-forest py-12 sm:py-16 lg:py-20">
        <div className="v2-shell-width grid items-center gap-8 lg:grid-cols-[minmax(12rem,1fr)_minmax(20rem,1.15fr)_minmax(12rem,1fr)] lg:gap-12">
          <FadeUp className="hidden lg:block">
            <div className="overflow-hidden rounded-sm shadow-[0_20px_45px_-28px_var(--v2-forest-deep-24)]">
              <SiteImage
                src={siteImages.services.nutrition}
                alt="Natural wellness and nourishment at the clinic"
                aspect="wide"
                sizes="25vw"
              />
            </div>
          </FadeUp>

          <FadeUp delay={0.06} className="text-center">
            <p className="eyebrow-label text-sand">Natural wellness in Abbottabad</p>
            <h2 className="mt-3 font-editorial text-4xl font-normal text-ivory sm:text-5xl">
              Stay connected.
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-ivory/75 sm:text-base">
              Explore thoughtful guidance, our natural therapies, and the people behind Holistic Health Curative.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                href="/health-library"
                className="inline-flex items-center justify-center rounded-full bg-ivory px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-forest-deep transition duration-[var(--motion-fast)] hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ivory"
              >
                Visit the Health Library
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full border border-ivory/45 px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-ivory transition duration-[var(--motion-fast)] hover:border-ivory hover:bg-ivory/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ivory"
              >
                Get in touch
              </Link>
            </div>
          </FadeUp>

          <FadeUp delay={0.12} className="hidden lg:block">
            <div className="overflow-hidden rounded-sm shadow-[0_20px_45px_-28px_var(--v2-forest-deep-24)]">
              <SiteImage
                src={siteImages.clinic.entry}
                alt="The entrance to Holistic Health Curative in Abbottabad"
                aspect="wide"
                sizes="25vw"
              />
            </div>
          </FadeUp>
        </div>
      </div>

      <div className="v2-shell-width relative pb-8 pt-14 sm:pt-16 lg:pt-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-4">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-sand/35 bg-forest shadow-sm">
                <Image
                  src={siteImages.logo}
                  alt={`${siteConfig.brandName} emblem`}
                  fill
                  sizes="64px"
                  className="rounded-full object-cover"
                />
              </div>
              <div>
                <p className="font-editorial text-xl font-medium text-ivory sm:text-2xl">
                  {siteConfig.brandName}
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-sand">
                  {siteConfig.tagline}
                </p>
              </div>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/70">
              A holistic wellness and therapy sanctuary in Abbottabad.
            </p>
            <ReadMore label="Read more">
              <p className="pt-3 text-sm leading-relaxed text-ivory/70">
                Bringing together Homeopathy, Nutrition, Traditional Chinese Medicine, Acupuncture, and Beauty &amp; Therapy under one calm roof.
              </p>
            </ReadMore>

            <div className="mt-6">
              <WhatsAppButton
                message={whatsappMessages.general}
                label="Message on WhatsApp"
                variant="gold"
                size="sm"
              />
            </div>
          </div>

          {/* Navigation Column */}
          <div className="sm:col-span-1 lg:col-span-2">
            <p className="eyebrow-label text-gold-light">Explore</p>
            <ul className="mt-5 space-y-3 text-sm text-ivory/75">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-sand focus-visible:outline-2 focus-visible:outline-sand"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="sm:col-span-1 lg:col-span-3">
            <p className="eyebrow-label text-gold-light">Core Pillars</p>
            <ul className="mt-5 space-y-3 text-sm text-ivory/75">
              {coreHomepageServices.map((srv) => (
                <li key={srv.slug}>
                  <Link
                    href={`/services/${srv.slug}`}
                    className="transition-colors hover:text-sand focus-visible:outline-2 focus-visible:outline-sand"
                  >
                    {srv.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <p className="eyebrow-label text-gold-light">Abbottabad Sanctuary</p>
            <ul className="mt-5 space-y-4 text-sm text-ivory/75">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sand" />
                <span>
                  {siteConfig.contact.address}
                  <span className="mt-1 block text-xs text-ivory/50">
                    ({siteConfig.contact.addressConfirmationNote})
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-sand" />
                <div>
                  <span className="block">
                    Landline: {siteConfig.contact.phoneLandline}
                  </span>
                  <span className="mt-0.5 block text-xs text-ivory/65">
                    Mobile: {siteConfig.contact.mobileNumbers.join(" / ")}
                  </span>
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs">
                    {siteConfig.contact.mobileNumbers.map((number) => (
                      <a
                        key={number}
                        href={getWhatsAppUrl(whatsappMessages.general, number)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sand underline decoration-sand/40 underline-offset-4 transition-colors hover:text-ivory"
                      >
                        WhatsApp {number}
                      </a>
                    ))}
                  </div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sand" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="transition-colors hover:text-sand focus-visible:outline-2 focus-visible:outline-sand"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
            </ul>

            <div className="mt-5 flex flex-wrap gap-3 text-xs text-ivory/60">
              {siteConfig.social.map((soc) => (
                <Link
                  key={soc.label}
                  href="/contact"
                  className="rounded-full border border-ivory/20 px-3 py-1 transition-colors hover:border-sand/60 hover:text-sand focus-visible:outline-2 focus-visible:outline-sand"
                >
                  {soc.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="gold-divider my-10" />

        <div className="flex flex-col justify-between gap-4 text-xs text-ivory/60 md:flex-row md:items-center">
          <p>
            © {new Date().getFullYear()} {siteConfig.brandName}. All rights
            reserved.
          </p>
          <div className="max-w-2xl leading-relaxed text-ivory/55">
            <p>
              Educational wellness information provided on this site does not constitute medical advice…
            </p>
            <ReadMore label="Read full disclaimer">
              <p className="pt-2">{siteConfig.legalNote}</p>
            </ReadMore>
          </div>
        </div>
      </div>
    </footer>
  );
}


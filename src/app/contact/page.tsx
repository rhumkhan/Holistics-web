import type { Metadata } from "next";
import { Clock, ExternalLink, Mail, MapPin, Phone, Smartphone } from "lucide-react";
import { siteConfig } from "@/config/site-config";
import { siteImages } from "@/config/site-images";
import { isWhatsAppNumberConfigured, WHATSAPP_NUMBER, whatsappMessages } from "@/config/whatsapp";
import { PageHero } from "@/v2/components/layout/PageHero";
import { WhatsAppButton } from "@/v2/components/ui/Pill";
import { SiteImage } from "@/components/images/SiteImage";
import { Reveal } from "@/v2/motion/Reveal";
import { V2_STAGGER } from "@/v2/motion/tokens";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Holistic Health Curative in Abbottabad, Pakistan via WhatsApp for appointments, service availability, and clinic directions.",
};

export default function ContactPage() {
  const whatsAppReady = isWhatsAppNumberConfigured();
  const contactRows = [
    { icon: MapPin, label: "Clinic address", content: siteConfig.contact.address },
    { icon: Phone, label: "Landline", content: siteConfig.contact.phoneLandline },
    { icon: Smartphone, label: "Mobile", content: siteConfig.contact.mobileNumbers.join(" / ") },
    { icon: Mail, label: "Email", content: siteConfig.contact.email },
    { icon: Clock, label: "Opening hours", content: siteConfig.contact.openingHours },
  ];

  return (
    <>
      <PageHero
        backgroundImage={siteImages.clinic.entry}
        headline="Connect with our"
        accent="clinic."
        subtext="Appointment coordination and service enquiries are handled directly by the clinic team."
        primaryCta={{ label: "Message the clinic", message: whatsappMessages.appointment }}
        secondaryCta={{
          label: "View directions",
          href: siteConfig.contact.googleMapsUrl,
          external: true,
        }}
        stripText="Abbottabad · Appointments and service enquiries"
      />

      <section id="page-content" className="v2-section v2-content-start">
        <div className="v2-shell-width grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="relative overflow-hidden rounded-t-[8rem] rounded-b-2xl bg-[var(--v2-sage-light)]">
                <SiteImage
                  src={siteImages.clinic.reception}
                  alt="Holistic Health Curative reception area in Abbottabad"
                  aspect="landscape"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                />
              </div>
              <div className="flex flex-col justify-between gap-4 border-b border-[var(--v2-forest)]/15 py-5 sm:flex-row sm:items-end">
                <div>
                  <p className="v2-eyebrow">Find the clinic</p>
                  <p className="v2-display mt-2 max-w-xl text-2xl text-[var(--v2-forest-deep)] sm:text-3xl">
                    {siteConfig.contact.address}
                  </p>
                </div>
                <a
                  href={siteConfig.contact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--v2-forest-deep)] transition-colors duration-[var(--v2-motion-fast)] hover:text-[var(--v2-emerald)]"
                >
                  Open directions{" "}
                  <ExternalLink className="h-3.5 w-3.5 transition-transform duration-[var(--v2-motion-fast)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </Reveal>
            <Reveal delay={V2_STAGGER} className="mt-6 overflow-hidden rounded-[var(--v2-radius-card)] border border-[var(--v2-forest)]/15 shadow-[var(--v2-shadow-soft)]">
              <iframe
                title="Holistic Health Curative Abbottabad Map"
                src={siteConfig.contact.googleMapsEmbedQuery}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-64 w-full border-0 sm:h-80"
              />
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal className="v2-card p-6 sm:p-8 lg:p-9">
              <p className="v2-script">Direct clinic desk</p>
              <h2 className="v2-display mt-2 text-4xl leading-[0.95] text-[var(--v2-forest-deep)] sm:text-5xl">
                Begin with a<br />
                <em className="text-[var(--v2-emerald)]">conversation.</em>
              </h2>
              <p className="mt-4 text-xs leading-relaxed text-[var(--v2-text-body)]">
                Ask about appointments, a selected service, or what to expect before your visit.
              </p>
              <p className="mt-4 border-t border-[var(--v2-forest)]/15 pt-3 text-[11px] leading-relaxed text-[var(--v2-warm-grey)]">
                {whatsAppReady
                  ? `WhatsApp is available on the supplied clinic lines: ${siteConfig.contact.mobileNumbers.join(" / ")}`
                  : `WhatsApp number pending confirmation (${WHATSAPP_NUMBER}).`}
              </p>
              <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {siteConfig.contact.mobileNumbers.map((number) => (
                  <WhatsAppButton
                    key={number}
                    number={number}
                    message={whatsappMessages.appointment}
                    label={`WhatsApp ${number}`}
                    className="w-full"
                  />
                ))}
              </div>
            </Reveal>

            <Reveal delay={V2_STAGGER} className="mt-9">
              <p className="v2-eyebrow">Contact details</p>
              <dl className="mt-3 divide-y divide-[var(--v2-forest)]/15 border-y border-[var(--v2-forest)]/20">
                {contactRows.map(({ icon: Icon, label, content }) => (
                  <div key={label} className="grid grid-cols-[1.5rem_6.5rem_1fr] items-start gap-3 py-4">
                    <Icon className="mt-0.5 h-4 w-4 text-[var(--v2-antique-gold)]" strokeWidth={1.4} />
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.11em] text-[var(--v2-forest-deep)]">
                      {label}
                    </dt>
                    <dd className="break-words text-xs leading-relaxed text-[var(--v2-text-body)]">
                      {label === "Landline" ? (
                        <a
                          href={`tel:${content.replace(/[^+\d]/g, "")}`}
                          className="transition-colors duration-[var(--v2-motion-fast)] hover:text-[var(--v2-emerald)]"
                        >
                          {content}
                        </a>
                      ) : label === "Email" ? (
                        <a
                          href={`mailto:${content}`}
                          className="transition-colors duration-[var(--v2-motion-fast)] hover:text-[var(--v2-emerald)]"
                        >
                          {content}
                        </a>
                      ) : (
                        content
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-[11px] leading-relaxed text-[var(--v2-warm-grey)]">
                {siteConfig.contact.mobileClarification}
              </p>
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                {siteConfig.social.map((social) => (
                  <span key={social.label} className="text-[10px] uppercase tracking-[0.12em] text-[var(--v2-warm-grey)]">
                    {social.label}: {social.handle}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

import { siteImages } from "@/config/site-images";
import { whatsappMessages } from "@/config/whatsapp";
import { WhatsAppButton } from "@/components/buttons/WhatsAppButton";
import { SiteImage } from "@/components/images/SiteImage";
import { FadeUp } from "@/components/animations/RevealText";
import { ClipImageReveal } from "@/components/animations/ClipImageReveal";

const pillars = [
  {
    number: "01",
    title: "Personalized Care",
    description: "Consultations paced around your individual routine and goals.",
  },
  {
    number: "02",
    title: "Holistic Wellness",
    description: "Body, mind, spirit, and emotional harmony considered together.",
  },
  {
    number: "03",
    title: "Natural Approaches",
    description: "Gentle homeopathic, nutritional, botanical, and meridian modalities.",
  },
  {
    number: "04",
    title: "Clinic Partners",
    description: "Guided equally by two partners (credentials pending confirmation).",
  },
  {
    number: "05",
    title: "Multiple Disciplines",
    description: "Consultations, therapies, and wellness education under one roof.",
  },
];

export function WhyChooseSection() {
  return (
    <section className="relative overflow-hidden bg-forest-deep py-20 text-ivory sm:py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-20 h-[28rem] w-[28rem] rounded-full bg-botanical/20 blur-3xl"
      />

        <div className="v2-shell-width relative grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <FadeUp>
              <p className="eyebrow-label text-gold-light">Why Choose HHC</p>
              <h2 className="mt-3 font-editorial text-4xl font-normal leading-[1.08] text-ivory sm:text-5xl">
                Crafted for trust &amp;{" "}
                <em className="italic text-gold-light">stillness.</em>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ivory/70 sm:text-base">
                Unhurried dialogue, natural modalities, and transparent care.
              </p>
            </FadeUp>

            <div className="mt-7">
              <ClipImageReveal className="rounded-t-[8rem] rounded-b-xl border border-gold/30">
                <SiteImage
                  src={siteImages.services.therapy}
                  alt="Quiet wellness room with natural materials and soft daylight"
                  aspect="landscape"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </ClipImageReveal>
            </div>

            <FadeUp delay={0.1} className="mt-7">
              <WhatsAppButton
                message={whatsappMessages.general}
                label="Speak With Our Team"
                variant="gold"
                size="md"
                magnetic
              />
            </FadeUp>
          </div>
        </div>

        {/* Right Editorial Pillar List */}
        <div className="lg:col-span-7">
          <div className="divide-y divide-ivory/20 border-y border-ivory/25">
            {pillars.map((item, idx) => (
              <FadeUp key={item.number} delay={idx * 0.05}>
                <div className="group grid gap-3 py-6 transition-colors duration-[var(--motion-fast)] sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:py-7">
                  <span className="font-editorial text-2xl text-gold-light transition-transform duration-[var(--motion-fast)] group-hover:translate-x-1 sm:col-span-2 sm:text-3xl">
                    {item.number}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-editorial text-2xl font-medium text-ivory transition-colors group-hover:text-gold-light">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ivory/70">
                      {item.description}
                    </p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

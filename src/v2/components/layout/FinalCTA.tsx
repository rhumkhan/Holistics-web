import { whatsappMessages } from "@/config/whatsapp";
import { LeafWatermark } from "@/v2/components/graphics/LeafWatermark";
import { OrganicDivider } from "@/v2/components/graphics/OrganicDivider";
import { PillLink, WhatsAppButton } from "@/v2/components/ui/Pill";
import { Reveal } from "@/v2/motion/Reveal";
import { V2_STAGGER } from "@/v2/motion/tokens";

export function FinalCTA({
  eyebrow = "Your wellbeing, considered",
  title = "Begin with a conversation.",
  subcopy = "Homeopathy · Nutrition · TCM · Therapy — message our clinic desk in Abbottabad.",
  whatsappMessage = whatsappMessages.appointment,
  from = "ivory",
}: {
  eyebrow?: string;
  title?: string;
  subcopy?: string;
  whatsappMessage?: string;
  from?: "ivory" | "sage";
}) {
  return (
    <>
      <OrganicDivider from={from} tone="forest" />
      <section className="v2-dark-band v2-section v2-breathing-glow relative overflow-hidden">
        <LeafWatermark className="absolute -right-14 -top-16 z-0 h-80 w-72 text-[var(--v2-champagne)] opacity-[.08]" />
        <div className="v2-shell-width relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal className="max-w-2xl">
            <p className="v2-script">{eyebrow}</p>
            <h2 className="v2-display mt-3 text-4xl text-[var(--v2-ivory)] sm:text-5xl lg:text-6xl">
              {title}
            </h2>
            <p className="mt-4 text-sm leading-7 text-[var(--v2-text-on-dark)]">
              {subcopy}
            </p>
          </Reveal>
          <Reveal delay={V2_STAGGER} className="flex flex-wrap items-center gap-3">
            <WhatsAppButton
              label="Talk to our team"
              message={whatsappMessage}
            />
            <PillLink href="/contact" tone="glass">
              Clinic details
            </PillLink>
          </Reveal>
        </div>
      </section>
    </>
  );
}

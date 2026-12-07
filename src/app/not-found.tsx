import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { whatsappMessages } from "@/config/whatsapp";
import { WhatsAppButton } from "@/v2/components/ui/Pill";
import { BotanicalFlourish } from "@/components/animations/BotanicalFlourish";
import { Reveal } from "@/v2/motion/Reveal";

export default function NotFound() {
  return (
    <section className="v2-section flex min-h-[82vh] items-center justify-center px-5 pb-20 pt-36 text-center">
      <Reveal immediate className="max-w-xl">
        <p className="v2-eyebrow">Page Not Found</p>
        <BotanicalFlourish className="mx-auto my-5 max-w-xs" />
        <h1 className="v2-display text-6xl text-[var(--v2-forest-deep)] sm:text-7xl">
          404
        </h1>
        <p className="v2-display mt-4 text-2xl text-[var(--v2-forest-deep)] sm:text-3xl">
          This path leads outside our botanical sanctuary.
        </p>
        <p className="mx-auto mt-3 text-sm leading-relaxed text-[var(--v2-text-body)] sm:text-base">
          The page you are looking for may have moved or been updated. Return to
          the Holistic Health Curative homepage or message our team directly.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--v2-antique-gold)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--v2-forest-deep)] transition-colors duration-[var(--v2-motion-fast)] hover:bg-[var(--v2-forest-deep)] hover:text-[var(--v2-ivory)]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Return Home</span>
          </Link>
          <WhatsAppButton
            message={whatsappMessages.general}
            label="Message Clinic"
          />
        </div>
      </Reveal>
    </section>
  );
}

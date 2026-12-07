import { FadeUp } from "@/components/animations/RevealText";
import { ServicesShowcase } from "@/components/sections/home/ServicesShowcase";

export function CoreServicesSection() {
  return (
    <section id="core-services" className="relative overflow-hidden bg-sage/40 py-20 text-charcoal sm:py-24 lg:py-28">
      <div className="v2-shell-width">
        <FadeUp className="grid items-end gap-5 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="eyebrow-label flex items-center gap-3 text-botanical"><span className="h-px w-8 bg-gold" />Six core disciplines</p>
            <h2 className="mt-4 max-w-3xl font-editorial text-4xl font-normal leading-[0.94] text-forest sm:text-5xl lg:text-6xl">
              A more considered way<br className="hidden sm:block" /> to care for <em className="italic text-botanical">your whole self.</em>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-charcoal/70 lg:col-span-4 lg:col-start-9 lg:justify-self-end">
            Explore each discipline and ask our Abbottabad team what is currently available.
          </p>
        </FadeUp>
        <ServicesShowcase />
      </div>
    </section>
  );
}

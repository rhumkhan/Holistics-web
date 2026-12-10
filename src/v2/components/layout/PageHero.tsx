import { PillLink, WhatsAppButton } from "@/v2/components/ui/Pill";
import { Stagger, StaggerItem } from "@/v2/motion/Stagger";
import { ParallaxImage } from "@/v2/motion/ParallaxImage";
import { LeafWatermark } from "@/v2/components/graphics/LeafWatermark";
import { PageHeroScrollLink } from "@/v2/components/layout/PageHeroScrollLink";

export type PageHeroCta =
  | { label: string; href: string; external?: true }
  | { label: string; message: string };

function HeroAction({
  action,
  secondary = false,
}: {
  action: PageHeroCta;
  secondary?: boolean;
}) {
  const className = "w-full sm:w-auto";

  if ("message" in action) {
    return (
      <WhatsAppButton
        message={action.message}
        label={action.label}
        tone={secondary ? "glass" : "gold"}
        className={className}
      />
    );
  }

  return (
    <PillLink
      href={action.href}
      tone={secondary ? "glass" : "gold"}
      target={action.external ? "_blank" : undefined}
      rel={action.external ? "noreferrer" : undefined}
      className={className}
    >
      {action.label}
    </PillLink>
  );
}

export function PageHero({
  backgroundImage,
  headline,
  accent,
  subtext,
  primaryCta,
  secondaryCta,
  stripText,
}: {
  backgroundImage: string;
  headline: string;
  accent?: string;
  subtext: string;
  primaryCta: PageHeroCta;
  secondaryCta: PageHeroCta;
  stripText: string;
}) {
  return (
    <section id="page-hero" className="v2-page-hero bg-[var(--v2-forest-deep)] text-[var(--v2-ivory)]">
      <ParallaxImage
        src={backgroundImage}
        alt=""
        priority
        hero
        className="opacity-60"
      />
      <LeafWatermark className="absolute -bottom-24 right-0 z-[1] h-[26rem] w-[22rem] text-[var(--v2-ivory)] opacity-[.07]" />
      <div className="v2-page-hero-content v2-shell-width relative z-10">
        <Stagger immediate className="max-w-full">
          <StaggerItem>
            <h1 className="v2-page-hero-title v2-display font-semibold text-[var(--v2-ivory)]">
              {headline}
              {accent && (
                <>
                  {" "}
                  <em className="text-[var(--v2-champagne)]">{accent}</em>
                </>
              )}
            </h1>
          </StaggerItem>
          <StaggerItem>
            <p className="v2-page-hero-description max-w-2xl text-[var(--v2-ivory)]/85">
              {subtext}
            </p>
          </StaggerItem>
          <StaggerItem>
            <div className="v2-page-hero-actions flex flex-col gap-[clamp(.5rem,1.5svh,.75rem)] sm:flex-row sm:items-center">
              <HeroAction action={primaryCta} />
              <HeroAction action={secondaryCta} secondary />
            </div>
          </StaggerItem>
        </Stagger>
      </div>
      <div className="v2-page-hero-strip v2-shell-width">
        <span className="min-w-0 text-[9px] font-medium uppercase tracking-[.15em] text-[var(--v2-ivory)]/80 sm:text-[10px]">
          {stripText}
        </span>
        <PageHeroScrollLink />
      </div>
    </section>
  );
}

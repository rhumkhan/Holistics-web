import { siteImages } from "@/config/site-images";
import { PageHero } from "@/v2/components/layout/PageHero";
import type { PageHeroCta } from "@/v2/components/layout/PageHero";

interface PageHeaderBannerProps {
  headline: string;
  accent?: string;
  subtext: string;
  primaryCta: PageHeroCta;
  secondaryCta: PageHeroCta;
  stripText: string;
  backgroundImage?: string;
}

export function PageHeaderBanner({
  headline,
  accent,
  subtext,
  primaryCta,
  secondaryCta,
  stripText,
  backgroundImage,
}: PageHeaderBannerProps) {
  return (
    <PageHero
      backgroundImage={backgroundImage ?? siteImages.hero.secondary}
      headline={headline}
      accent={accent}
      subtext={subtext}
      primaryCta={primaryCta}
      secondaryCta={secondaryCta}
      stripText={stripText}
    />
  );
}

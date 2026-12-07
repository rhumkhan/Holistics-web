import { siteImages } from "@/config/site-images";
import { PageHero } from "@/v2/components/layout/PageHero";

interface Crumb { label: string; href?: string }
interface PageHeaderBannerProps {
  eyebrow: string;
  title: string;
  italicWord?: string;
  description: string;
  breadcrumbs: Crumb[];
  backgroundImage?: string;
}

export function PageHeaderBanner({
  eyebrow,
  title,
  italicWord,
  description,
  breadcrumbs,
  backgroundImage = siteImages.hero.secondary,
}: PageHeaderBannerProps) {
  return (
    <PageHero
      image={backgroundImage}
      eyebrow={eyebrow}
      title={title}
      accent={italicWord}
      description={description}
      breadcrumbs={breadcrumbs}
    />
  );
}

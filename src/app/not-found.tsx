import { whatsappMessages } from "@/config/whatsapp";
import { siteImages } from "@/config/site-images";
import { PageHero } from "@/v2/components/layout/PageHero";

export default function NotFound() {
  return (
    <PageHero
      backgroundImage={siteImages.hero.secondary}
      headline="This path leads outside"
      accent="the sanctuary."
      subtext="The page you are looking for may have moved or been updated."
      primaryCta={{ label: "Return home", href: "/" }}
      secondaryCta={{ label: "Message the clinic", message: whatsappMessages.general }}
      stripText="Holistic Health Curative · Abbottabad"
    />
  );
}

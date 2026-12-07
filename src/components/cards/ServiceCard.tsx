import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ServiceItem } from "@/data/services";
import { getWhatsAppUrl, whatsappMessages } from "@/config/whatsapp";
import { SiteImage } from "@/components/images/SiteImage";
import { FadeUp } from "@/components/animations/RevealText";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
  service: ServiceItem;
  index?: number;
  featured?: boolean;
  compact?: boolean;
  className?: string;
}

export function ServiceCard({
  service,
  index = 0,
  featured = false,
  compact = false,
  className,
}: ServiceCardProps) {
  return (
    <FadeUp delay={Math.min((index % 4) * 0.055, 0.16)} className={cn("h-full", className)}>
      <article
        className={cn(
          "group relative isolate flex h-full min-h-[22rem] overflow-hidden bg-forest-deep text-ivory sm:min-h-[26rem]",
          compact && featured && "lg:min-h-[29rem]",
          compact && !featured && "sm:min-h-[24rem]",
          !compact && featured && "min-h-[24rem] sm:min-h-[30rem]"
        )}
      >
        <Link
          href={`/services/${service.slug}`}
          aria-label={`Explore ${service.name}`}
          className="absolute inset-0 z-0"
        >
          <SiteImage
            src={service.image}
            alt={service.imageAlt}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            hoverZoom
            className="absolute inset-0 h-full w-full"
          />
          <span className="photo-card-overlay absolute inset-0 transition-opacity duration-[var(--motion-base)] group-hover:opacity-90" />
        </Link>

        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between p-5 sm:p-7">
          <span className="rounded-full border border-ivory/40 bg-forest/20 px-3 py-1.5 text-[9px] font-medium uppercase tracking-[0.17em] text-ivory backdrop-blur-md">
            {service.category}
          </span>
          <span className="font-editorial text-2xl text-ivory/90">{String(index + 1).padStart(2, "0")}</span>
        </div>

        <div className="relative z-10 mt-auto w-full p-5 sm:p-7">
          <h3 className="max-w-[16ch] font-editorial text-3xl font-medium leading-[0.98] text-ivory transition-transform duration-[var(--motion-base)] group-hover:-translate-y-1 sm:text-4xl">
            <Link href={`/services/${service.slug}`}>{service.name}</Link>
          </h3>
          {!compact && (
            <p className="mt-2 line-clamp-2 max-w-lg text-xs leading-relaxed text-ivory/80 sm:text-sm">
              {service.shortDescription}
            </p>
          )}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-ivory/25 pt-3">
            <Link
              href={`/services/${service.slug}`}
              className="group/link inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-ivory transition-colors hover:text-gold-light"
            >
              Explore care <ArrowUpRight className="h-4 w-4 transition-transform duration-[var(--motion-fast)] group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
            </Link>
            <a
              href={getWhatsAppUrl(whatsappMessages.service(service.name))}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[9px] font-medium uppercase tracking-[0.11em] text-ivory/75 underline decoration-gold/70 underline-offset-4 transition-colors hover:text-ivory"
            >
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </article>
    </FadeUp>
  );
}

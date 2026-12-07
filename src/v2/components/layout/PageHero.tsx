import Link from "next/link";
import { ArrowDownRight, ChevronRight } from "lucide-react";
import { Stagger, StaggerItem } from "@/v2/motion/Stagger";
import { ParallaxImage } from "@/v2/motion/ParallaxImage";
import { LeafWatermark } from "@/v2/components/graphics/LeafWatermark";

export function PageHero({
  image,
  eyebrow,
  title,
  accent,
  description,
  breadcrumbs = [],
}: {
  image: string;
  eyebrow: string;
  title: string;
  accent?: string;
  description: string;
  breadcrumbs?: { label: string; href?: string }[];
}) {
  const fullBreadcrumbs =
    breadcrumbs.length > 0 && breadcrumbs[0]?.href !== "/"
      ? [{ label: "Home", href: "/" }, ...breadcrumbs]
      : breadcrumbs;

  return (
    <>
      <section className="v2-page-hero flex items-end bg-[var(--v2-forest-deep)] text-[var(--v2-ivory)]">
        <ParallaxImage src={image} alt="" priority hero className="opacity-60" />
        <LeafWatermark className="absolute -bottom-24 right-0 h-[26rem] w-[22rem] text-[var(--v2-ivory)] opacity-[.09]" />
        <div className="v2-shell-width relative z-10 pb-16 pt-40 sm:pb-24 sm:pt-48">
          <Stagger immediate>
            {fullBreadcrumbs.length > 0 && (
              <StaggerItem>
                <nav aria-label="Breadcrumb" className="mb-6 text-[10px] uppercase tracking-[0.13em] text-[var(--v2-ivory)]/75">
                  <ol className="flex flex-wrap items-center gap-2">
                    {fullBreadcrumbs.map((item, i) => (
                      <li key={`${item.label}-${i}`} className="inline-flex items-center gap-2">
                        {i > 0 && <ChevronRight aria-hidden="true" className="h-3 w-3 text-[var(--v2-champagne)]" />}
                        {item.href && i < fullBreadcrumbs.length - 1 ? (
                          <Link className="transition-colors duration-[var(--v2-motion-fast)] hover:text-[var(--v2-champagne)]" href={item.href}>
                            {item.label}
                          </Link>
                        ) : (
                          <span aria-current="page" className="text-[var(--v2-ivory)]">
                            {item.label}
                          </span>
                        )}
                      </li>
                    ))}
                  </ol>
                </nav>
              </StaggerItem>
            )}
            <StaggerItem>
              <p className="v2-eyebrow text-[var(--v2-champagne)]">{eyebrow}</p>
            </StaggerItem>
            <StaggerItem>
              <h1 className="v2-display mt-3 max-w-4xl text-[clamp(2.7rem,7.5vw,6.6rem)] leading-[.9] text-[var(--v2-ivory)]">
                {title}
                {accent && (
                  <>
                    {" "}
                    <em className="text-[var(--v2-champagne)]">{accent}</em>
                  </>
                )}
              </h1>
            </StaggerItem>
            <StaggerItem>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-[var(--v2-ivory)]/80 sm:text-base">
                {description}
              </p>
            </StaggerItem>
            <StaggerItem>
              <Link
                href="#page-content"
                className="group mt-8 inline-flex w-fit items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[.18em] text-[var(--v2-champagne)] transition-colors duration-[var(--v2-motion-fast)] hover:text-[var(--v2-ivory)]"
              >
                <span>Discover below</span>
                <ArrowDownRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform duration-[var(--v2-motion-fast)] group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
              </Link>
            </StaggerItem>
          </Stagger>
        </div>
      </section>
      <span id="page-content" className="block h-px scroll-mt-28" aria-hidden="true" />
    </>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { siteImages } from "@/config/site-images";
import { siteConfig } from "@/config/site-config";
import { whatsappMessages } from "@/config/whatsapp";
import { coreHomepageServices } from "@/data/services";
import { WhatsAppButton } from "@/components/buttons/WhatsAppButton";
import { LUXURY_EASE } from "@/lib/animations";
import { cn } from "@/lib/utils";
import { V2_DURATION, V2_REVEAL_DISTANCE, V2_STAGGER } from "@/v2/motion/tokens";

const primaryLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services", hasDropdown: true },
  { label: "Doctors", href: "/doctors" },
  { label: "Health Library", href: "/health-library" },
  { label: "Equipment", href: "/equipment" },
  { label: "Contact", href: "/contact" },
];
const navigationLinks = siteConfig.navigation.filter((item) => item.href !== "/faqs");

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const shouldReduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [servicesOpenPath, setServicesOpenPath] = useState<string | null>(null);

  const onHero = isHome && !scrolled;
  const mobileOpen = mobileOpenPath === pathname;
  const servicesOpen = servicesOpenPath === pathname;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 42);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActiveRoute = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 px-3 pt-3 transition-all duration-[var(--motion-base)] ease-[var(--motion-ease)]",
          onHero ? "py-3 text-ivory" : "py-2 text-forest"
        )}
      >
        <div
          className={cn(
            "mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 transition-all duration-[var(--motion-base)] sm:px-7 lg:px-9",
            onHero
              ? "rounded-full border border-ivory/40 bg-forest/20 py-2 shadow-[0_20px_48px_-32px_var(--v2-forest-deep-55)] backdrop-blur-xl"
              : "rounded-full border border-forest/10 bg-ivory/95 py-2 shadow-[0_16px_36px_-24px_var(--v2-forest-24)] backdrop-blur-xl"
          )}
        >
          {/* Brand Logo */}
          <Link
            href="/"
            className="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-gold/45 bg-forest shadow-sm transition-transform duration-[var(--motion-fast)] group-hover:scale-[1.03] sm:h-12 sm:w-12">
              <Image
                src={siteImages.logo}
                alt={`${siteConfig.brandName} logo`}
                fill
                loading="eager"
                sizes="48px"
                className="rounded-full object-cover"
              />
            </div>
            <div className="leading-tight">
              <span
                className={cn(
                  "block font-editorial text-lg font-semibold tracking-wide transition-colors duration-[var(--motion-fast)] sm:text-xl",
                  onHero ? "text-ivory" : "text-forest-deep"
                )}
              >
                Holistic Health Curative
              </span>
              <span
                className={cn(
                  "hidden text-[10px] uppercase tracking-[0.22em] transition-colors duration-[var(--motion-fast)] sm:block",
                  onHero ? "text-ivory/70" : "text-warm-grey"
                )}
              >
                Abbottabad • Natural Wellness
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 xl:flex xl:gap-1.5"
          >
            {primaryLinks.map((item) => {
              const active = isActiveRoute(item.href);

              if (item.hasDropdown) {
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => setServicesOpenPath(pathname)}
                    onMouseLeave={() => setServicesOpenPath(null)}
                  >
                    <div className="flex items-center">
                      <Link
                        href={item.href}
                        onClick={() => setServicesOpenPath(null)}
                        className={cn(
                          "relative flex items-center gap-1 px-3 py-2 text-[13px] font-medium tracking-[0.04em] transition-colors duration-[var(--motion-fast)]",
                          active
                            ? onHero ? "text-ivory" : "text-forest-deep"
                            : onHero ? "text-ivory/85 hover:text-ivory" : "text-charcoal/85 hover:text-botanical"
                        )}
                      >
                        <span>{item.label === "Our Doctors" ? "Doctors" : item.label}</span>
                        <ChevronDown
                          aria-hidden="true"
                          className={cn(
                            "h-3.5 w-3.5 transition-transform duration-[var(--motion-fast)]",
                            servicesOpen && "rotate-180"
                          )}
                        />
                        {active && (
                          <motion.span
                            layoutId="navbar-active-indicator"
                            className="absolute inset-x-3 bottom-0.5 h-[1.5px] bg-gold"
                            transition={{ duration: shouldReduceMotion ? 0 : V2_DURATION.fast, ease: LUXURY_EASE }}
                          />
                        )}
                      </Link>
                    </div>

                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div
                          initial={
                            shouldReduceMotion
                              ? { opacity: 1 }
                              : { opacity: 0, y: 10 }
                          }
                          animate={{ opacity: 1, y: 0 }}
                          exit={
                            shouldReduceMotion
                              ? { opacity: 0 }
                              : { opacity: 0, y: 8 }
                          }
                          transition={{ duration: shouldReduceMotion ? 0 : V2_DURATION.fast, ease: LUXURY_EASE }}
                          className="absolute left-0 top-full pt-2"
                        >
                          <div className="w-72 rounded-xl border border-forest/10 bg-ivory p-3 text-charcoal shadow-[0_24px_48px_-14px_var(--v2-forest-18)]">
                            <p className="px-3 pb-2 pt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-warm-grey">
                              Core Disciplines
                            </p>
                            <div className="space-y-0.5">
                              {coreHomepageServices.map((srv) => (
                                <Link
                                  key={srv.slug}
                                  href={`/services/${srv.slug}`}
                                  onClick={() => setServicesOpenPath(null)}
                                  className="block rounded-lg px-3 py-2 text-sm text-charcoal transition-colors hover:bg-cream hover:text-forest focus-visible:outline-2 focus-visible:outline-forest"
                                >
                                  <span className="block font-medium">
                                    {srv.name}
                                  </span>
                                  <span className="block text-[11px] text-warm-grey">
                                    {srv.tagline}
                                  </span>
                                </Link>
                              ))}
                            </div>
                            <div className="mt-2 border-t border-forest/10 pt-2">
                              <Link
                                href="/services"
                                onClick={() => setServicesOpenPath(null)}
                                className="block rounded-xl px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-botanical transition-colors hover:bg-ivory hover:text-forest"
                              >
                                View All 15 Disciplines →
                              </Link>
                              <Link
                                href="/equipment"
                                onClick={() => setServicesOpenPath(null)}
                                className="block rounded-xl px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:bg-ivory"
                              >
                                Equipment & Facilities →
                              </Link>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative px-2.5 py-2 text-xs font-medium tracking-[0.02em] transition-colors duration-[var(--motion-fast)] 2xl:px-3 2xl:text-[13px]",
                    active
                      ? onHero ? "text-ivory" : "text-forest-deep"
                      : onHero ? "text-ivory/85 hover:text-ivory" : "text-charcoal/85 hover:text-botanical"
                  )}
                >
                  <span>{item.label}</span>
                  {active && (
                    <motion.span
                      layoutId="navbar-active-indicator"
                      className="absolute inset-x-3 bottom-0.5 h-[1.5px] bg-gold"
                      transition={{ duration: shouldReduceMotion ? 0 : V2_DURATION.fast, ease: LUXURY_EASE }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <WhatsAppButton
                message={whatsappMessages.appointment}
                label="Book via WhatsApp"
                variant="primary"
                size="sm"
                showArrow={false}
              />
            </div>

            <button
              type="button"
              onClick={() => setMobileOpenPath(pathname)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-full border transition-colors xl:hidden",
                "border-forest/20 bg-cream/60 text-forest hover:bg-cream"
              )}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Height Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : V2_DURATION.fast }}
            className="fixed inset-0 z-50 flex flex-col bg-forest-deep text-ivory xl:hidden"
          >
            <div className="flex items-center justify-between border-b border-gold/20 px-6 py-4">
              <Link
                href="/"
                onClick={() => setMobileOpenPath(null)}
                className="flex items-center gap-3"
              >
                <div className="relative h-10 w-10 overflow-hidden rounded-full border border-gold/45">
                  <Image
                    src={siteImages.logo}
                    alt={siteConfig.brandName}
                    fill
                    sizes="40px"
                    className="rounded-full object-cover"
                  />
                </div>
                <span className="font-editorial text-lg font-semibold text-ivory">
                  {siteConfig.brandName}
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpenPath(null)}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/25 text-ivory hover:bg-ivory/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav
              aria-label="Mobile Navigation"
              className="flex-1 overflow-y-auto px-6 py-8"
            >
              <ul className="space-y-2">
                {navigationLinks.map((item, idx) => {
                  const active = isActiveRoute(item.href);
                  return (
                    <motion.li
                      key={item.href}
                      initial={
                        shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: -V2_REVEAL_DISTANCE }
                      }
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: shouldReduceMotion ? 0 : V2_DURATION.base,
                        delay: shouldReduceMotion ? 0 : idx * V2_STAGGER,
                        ease: LUXURY_EASE,
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpenPath(null)}
                        className={cn(
                          "flex items-center justify-between border-b border-ivory/10 py-3.5 font-editorial text-2xl transition-colors",
                          active ? "text-gold-light" : "text-ivory hover:text-gold-light"
                        )}
                      >
                        <span>{item.label}</span>
                        <span className="text-xs font-sans uppercase tracking-[0.2em] text-gold/70">
                          0{idx + 1}
                        </span>
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>

              <div className="mt-8 rounded-2xl border border-gold/25 bg-forest-deep/60 p-5">
                <p className="eyebrow-label text-gold-light">Abbottabad Clinic</p>
                <p className="mt-2 text-sm leading-relaxed text-ivory/80">
                  {siteConfig.contact.address}
                </p>
                <div className="mt-5">
                  <WhatsAppButton
                    message={whatsappMessages.appointment}
                    label="Request Appointment"
                    variant="gold"
                    size="md"
                    className="w-full"
                  />
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

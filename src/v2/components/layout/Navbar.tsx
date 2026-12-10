"use client";

import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
} from "framer-motion";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/config/site-config";
import { siteImages } from "@/config/site-images";
import { getWhatsAppUrl, whatsappMessages } from "@/config/whatsapp";
import { useScrollMotion } from "@/v2/motion/ScrollMotionProvider";
import { V2_DURATION, V2_EASE } from "@/v2/motion/tokens";

const navLinks = siteConfig.navigation.filter((item) => item.href !== "/faqs");

export function Navbar() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const reduce = useReducedMotion();
  const headerRef = useRef<HTMLElement>(null);
  const wasScrolled = useRef(false);
  const { scrollY } = useScrollMotion();
  const open = openPath === pathname;

  useMotionValueEvent(scrollY, "change", (latest) => {
    const isScrolled = latest > 24;
    if (isScrolled === wasScrolled.current) return;
    wasScrolled.current = isScrolled;
    headerRef.current?.classList.toggle("is-scrolled", isScrolled);
  });

  useEffect(() => {
    const isScrolled = scrollY.get() > 24;
    wasScrolled.current = isScrolled;
    headerRef.current?.classList.toggle("is-scrolled", isScrolled);
  }, [scrollY]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setOpenPath(null); };
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) {
        setOpenPath(null);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  const closeMenu = () => {
    setOpenPath(null);
  };

  return <>
    <header ref={headerRef} className="v2-nav-host">
      <nav aria-label="Main navigation" className="v2-glass-nav v2-nav-bar flex items-center justify-end p-1.5 xl:min-h-[4rem] xl:justify-between xl:gap-4 xl:px-5 xl:py-2">
        <div className="v2-nav-links hidden items-center justify-center gap-0.5 xl:flex 2xl:gap-1">
          {navLinks.map((item) => <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined} className="v2-nav-link">{item.label === "Our Doctors" ? "Doctors" : item.label}</Link>)}
        </div>
        <a href={getWhatsAppUrl(whatsappMessages.appointment)} target="_blank" rel="noopener noreferrer" className="v2-primary-pill v2-nav-booking min-h-9 px-4 py-2 text-[9px]">Book on WhatsApp</a>
        <button type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="v2-mobile-menu" onClick={() => setOpenPath(open ? null : pathname)} className="flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[var(--v2-antique-gold)] text-[var(--v2-forest)] xl:hidden">{open ? <X aria-hidden="true" className="h-5 w-5"/> : <Menu aria-hidden="true" className="h-5 w-5"/>}</button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="v2-mobile-menu"
            aria-label="Mobile navigation"
            className="v2-mobile-menu"
            initial={reduce ? false : { opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: reduce ? 0 : V2_DURATION.fast, ease: V2_EASE }}
          >
            <div className="v2-mobile-menu-links">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  onClick={closeMenu}
                  className="v2-mobile-menu-link"
                >
                  {item.label === "Our Doctors" ? "Doctors" : item.label}
                </Link>
              ))}
              <a
                href={getWhatsAppUrl(whatsappMessages.appointment)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="v2-primary-pill mt-3 w-full"
              >
                Book on WhatsApp
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  </>;
}

export function BrandLogo() {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.brandName} home`}
      className="v2-brand-fixed"
    >
      <Image src={siteImages.logo} alt="" width={32} height={32} className="h-7 w-7 shrink-0 object-contain sm:h-8 sm:w-8" loading="eager" unoptimized/>
      <span className="v2-brand-copy">
        <span className="v2-brand-name">{siteConfig.brandName}</span>
        <span className="v2-brand-tagline">Abbottabad · Natural Wellness</span>
      </span>
    </Link>
  );
}

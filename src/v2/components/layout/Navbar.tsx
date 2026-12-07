"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/config/site-config";
import { siteImages } from "@/config/site-images";
import { getWhatsAppUrl, whatsappMessages } from "@/config/whatsapp";
import { V2_DURATION, V2_EASE, V2_REVEAL_DISTANCE, V2_STAGGER } from "@/v2/motion/tokens";

const navLinks = siteConfig.navigation.filter((item) => item.href !== "/faqs");

const DARK_SURFACE_SELECTOR =
  ".v2-home-hero, .v2-page-hero, .v2-dark-band, footer.v2-dark-band, .bg-forest-deep";

function isDarkAtY(y: number) {
  const surfaces = document.querySelectorAll(DARK_SURFACE_SELECTOR);
  for (const surface of surfaces) {
    const rect = surface.getBoundingClientRect();
    if (rect.height > 0 && y >= rect.top && y <= rect.bottom) {
      return true;
    }
  }
  return false;
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);
    };
    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  return <>
    <header className={`v2-nav-host ${scrolled && !open ? "is-scrolled" : ""}`}>
      <nav aria-label="Main navigation" className="v2-glass-nav v2-nav-bar flex min-h-[4.25rem] items-center justify-end gap-4 px-4 py-2 sm:px-6 xl:justify-between">
        <div className="hidden items-center gap-1 xl:flex">
          {navLinks.map((item) => <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined} className="v2-nav-link">{item.label === "Our Doctors" ? "Doctors" : item.label}</Link>)}
        </div>
        <a href={getWhatsAppUrl(whatsappMessages.appointment)} target="_blank" rel="noopener noreferrer" className="v2-primary-pill v2-nav-booking min-h-10 px-4 py-2 text-[9px]">Book on WhatsApp</a>
        <button type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="v2-mobile-menu" onClick={() => setOpen(!open)} className="flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[var(--v2-antique-gold)] text-[var(--v2-forest)] xl:hidden">{open ? <X aria-hidden="true" className="h-5 w-5"/> : <Menu aria-hidden="true" className="h-5 w-5"/>}</button>
      </nav>
    </header>
    <AnimatePresence>{open && <motion.div id="v2-mobile-menu" className="v2-mobile-menu px-6 pb-10 sm:px-10" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : V2_DURATION.fast }}>
      <div className="mx-auto max-w-xl">
        <div className="mb-8 flex items-center justify-between border-b border-[var(--v2-champagne)]/30 pb-5"><span className="v2-eyebrow">Explore HHC</span><button type="button" onClick={() => setOpen(false)} aria-label="Close navigation" className="flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[var(--v2-champagne)]/50"><X className="h-5 w-5"/></button></div>
        <motion.div initial="hidden" animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: reduce ? 0 : V2_STAGGER } } }} className="space-y-2">
          {navLinks.map((item) => <motion.div key={item.href} variants={{ hidden: reduce ? {} : { opacity: 0, y: V2_REVEAL_DISTANCE }, visible: { opacity: 1, y: 0, transition: { duration: reduce ? 0 : V2_DURATION.base, ease: V2_EASE } } }}><Link href={item.href} onClick={() => setOpen(false)} className="block border-b border-[var(--v2-champagne)]/20 py-2 font-[var(--v2-font-editorial)] text-4xl text-[var(--v2-ivory)] sm:text-5xl">{item.label === "Our Doctors" ? "Doctors" : item.label}</Link></motion.div>)}
        </motion.div>
        <a href={getWhatsAppUrl(whatsappMessages.appointment)} target="_blank" rel="noopener noreferrer" className="v2-primary-pill mt-8 w-full">Book on WhatsApp</a>
      </div>
    </motion.div>}</AnimatePresence>
  </>;
}

export function BrandLogo() {
  const pathname = usePathname();
  const [brandOnDark, setBrandOnDark] = useState(true);
  const brandRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const brand = brandRef.current;
      if (!brand) return;
      const bounds = brand.getBoundingClientRect();
      setBrandOnDark(isDarkAtY(bounds.top + bounds.height / 2));
    };
    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    scheduleUpdate();
    const settleTimer = window.setTimeout(scheduleUpdate, 160);
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      window.clearTimeout(settleTimer);
      window.removeEventListener("resize", scheduleUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return (
    <Link
      ref={brandRef}
      href="/"
      aria-label={`${siteConfig.brandName} home`}
      className={`v2-brand-fixed ${brandOnDark ? "is-on-dark" : "is-on-light"}`}
    >
      <Image src={siteImages.logo} alt="" width={42} height={42} className="h-8 w-8 shrink-0 object-contain sm:h-9 sm:w-9 xl:h-10 xl:w-10" loading="eager" unoptimized/>
      <span className="v2-brand-copy">
        <span className="v2-brand-name">{siteConfig.brandName}</span>
        <span className="v2-brand-tagline">Abbottabad · Natural Wellness</span>
      </span>
    </Link>
  );
}

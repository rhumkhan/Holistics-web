"use client";

import { useLayoutEffect, useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { useScrollMotion } from "@/v2/motion/ScrollMotionProvider";

export function PageHeroScrollLink() {
  const reduceMotion = useReducedMotion();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const { scrollY } = useScrollMotion();
  const fadeProgress = useMotionValue(0);
  const opacity = useTransform(fadeProgress, [0, 1], [1, 0]);

  useLayoutEffect(() => {
    const button = buttonRef.current;
    const hero = button?.closest<HTMLElement>("#page-hero");
    if (!button || !hero) return;

    let heroTop = 0;
    let fadeDistance = 1;
    let interactive = true;

    const update = (currentY: number) => {
      const progress = Math.min(
        1,
        Math.max(0, (currentY - heroTop) / fadeDistance)
      );
      fadeProgress.set(progress);

      const nextInteractive = progress < 1;
      if (nextInteractive === interactive) return;

      interactive = nextInteractive;
      button.classList.toggle("is-faded", !interactive);
      button.tabIndex = interactive ? 0 : -1;

      if (interactive) {
        button.removeAttribute("aria-hidden");
      } else {
        button.setAttribute("aria-hidden", "true");
        if (document.activeElement === button) button.blur();
      }
    };

    const measure = () => {
      const rect = hero.getBoundingClientRect();
      heroTop = rect.top + window.scrollY;
      fadeDistance = Math.max(1, rect.height * 0.35);
      update(scrollY.get());
    };

    measure();
    const unsubscribe = scrollY.on("change", update);
    const resizeObserver =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(measure);
    resizeObserver?.observe(hero);
    resizeObserver?.observe(document.documentElement);
    const announcement = document.querySelector(".v2-announcement-slot");
    if (announcement) resizeObserver?.observe(announcement);
    window.addEventListener("resize", measure);

    return () => {
      unsubscribe();
      resizeObserver?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [fadeProgress, scrollY]);

  const scrollPastHero = () => {
    const hero = document.getElementById("page-hero");
    if (!hero) return;

    const top = hero.getBoundingClientRect().bottom + window.scrollY;
    window.scrollTo({
      top,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <motion.button
      ref={buttonRef}
      type="button"
      onClick={scrollPastHero}
      style={{ opacity }}
      className="v2-page-hero-scroll-indicator group inline-flex shrink-0 items-center gap-2 border-0 bg-transparent p-0 text-left text-[9px] font-semibold uppercase tracking-[.15em] text-[var(--v2-champagne)] transition-colors duration-[var(--v2-motion-fast)] hover:text-[var(--v2-ivory)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--v2-champagne)] sm:text-[10px]"
    >
      <span>Scroll to explore</span>
      <ArrowDownRight
        aria-hidden="true"
        className="h-3.5 w-3.5 transition-transform duration-[var(--v2-motion-fast)] group-hover:translate-y-0.5"
      />
    </motion.button>
  );
}

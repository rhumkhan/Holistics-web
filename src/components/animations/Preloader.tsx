"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { siteImages } from "@/config/site-images";
import { siteConfig } from "@/config/site-config";
import { LUXURY_EASE } from "@/lib/animations";
import { V2_DURATION, V2_REVEAL_DISTANCE, V2_STAGGER } from "@/v2/motion/tokens";

const SESSION_KEY = "hhc_preloader_shown";

export function Preloader() {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) {
      return;
    }

    try {
      if (sessionStorage.getItem(SESSION_KEY)) {
        return;
      }
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage access errors in private browsing
    }

    let hideTimer: number | undefined;
    const rafId = window.requestAnimationFrame(() => {
      setVisible(true);
      hideTimer = window.setTimeout(() => {
        setVisible(false);
      }, 720);
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      if (hideTimer !== undefined) {
        window.clearTimeout(hideTimer);
      }
    };
  }, [shouldReduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="hhc-preloader"
          initial={{ opacity: 1, y: "0%" }}
          exit={{
            y: "-100%",
            transition: { duration: V2_DURATION.base, ease: LUXURY_EASE },
          }}
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[var(--v2-forest-deep)] px-6 text-ivory"
        >
          <div className="relative flex flex-col items-center">
            <div className="relative flex h-32 w-32 items-center justify-center sm:h-36 sm:w-36">
              <svg
                viewBox="0 0 120 120"
                className="absolute inset-0 h-full w-full -rotate-90"
              >
                <circle
                  cx="60"
                  cy="60"
                  r="56"
                  fill="none"
                  stroke="var(--v2-gold-25)"
                  strokeWidth="1"
                />
                <motion.circle
                  cx="60"
                  cy="60"
                  r="56"
                  fill="none"
                  stroke="var(--v2-antique-gold)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: V2_DURATION.base, ease: LUXURY_EASE }}
                />
              </svg>

              <motion.div
                initial={{ opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: V2_DURATION.fast, ease: LUXURY_EASE }}
                className="relative h-24 w-24 overflow-hidden rounded-full border border-gold/40 bg-[var(--v2-ivory)] p-3 sm:h-28 sm:w-28"
              >
                <div className="relative h-full w-full">
                  <Image
                    src={siteImages.logo}
                    alt={siteConfig.brandName}
                    fill
                    loading="eager"
                    sizes="112px"
                    className="object-contain"
                  />
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: V2_REVEAL_DISTANCE }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: V2_DURATION.base, delay: V2_STAGGER, ease: LUXURY_EASE }}
              className="mt-6 text-center"
            >
              <p className="font-editorial text-2xl tracking-wide text-ivory sm:text-3xl">
                {siteConfig.brandName}
              </p>
              <p className="mt-1.5 text-[11px] uppercase tracking-[0.28em] text-gold-light">
                {siteConfig.tagline}
              </p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

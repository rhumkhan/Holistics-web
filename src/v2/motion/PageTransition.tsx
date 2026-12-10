"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import { V2_DURATION, V2_EASE } from "@/v2/motion/tokens";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const isFirstMount = useRef(true);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  useIsomorphicLayoutEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }

    if (window.location.hash) {
      return;
    }

    const scrollToTop = () => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };

    scrollToTop();
    const frame = window.requestAnimationFrame(scrollToTop);
    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  return (
    <AnimatePresence initial={false}>
      <motion.div
        key={`wipe-${pathname}`}
        aria-hidden="true"
        className="v2-route-wipe border-b border-[var(--v2-champagne)]/45"
        style={{ transformOrigin: "top center" }}
        initial={reduce ? false : { scaleY: 1, opacity: 1 }}
        animate={
          reduce
            ? { scaleY: 0, opacity: 0 }
            : { scaleY: [1, 0.92, 0], opacity: [0.98, 0.96, 0] }
        }
        transition={{
          duration: reduce ? 0 : V2_DURATION.base,
          ease: V2_EASE,
          times: [0, 0.16, 1],
        }}
      />
      <motion.div
        key={pathname}
        className="v2-page-transition relative"
        initial={reduce ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reduce ? 0 : V2_DURATION.base,
          delay: reduce ? 0 : 0.08,
          ease: V2_EASE,
        }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

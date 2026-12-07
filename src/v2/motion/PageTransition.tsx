"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { V2_DURATION, V2_EASE } from "@/v2/motion/tokens";

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const reduce = useReducedMotion();

  return (
    <AnimatePresence initial={false}>
      <motion.div
        key={pathname}
        className="v2-page-transition relative"
        initial={reduce ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reduce ? 0 : V2_DURATION.fast,
          ease: V2_EASE,
        }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

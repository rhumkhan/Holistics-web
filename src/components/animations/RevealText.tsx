"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { fadeUpVariant, maskedLineVariant, viewportReveal } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  preset?: "rise" | "left" | "right" | "scale";
}

export function FadeUp({ children, delay = 0, className, preset = "rise" }: RevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const variants = shouldReduceMotion
    ? { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0 } }
    : fadeUpVariant;

  return (
    <motion.div
      variants={variants}
      initial={shouldReduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={viewportReveal}
      custom={{ delay, preset }}
      className={cn("v2-motion-reveal will-change-transform", className)}
    >
      {children}
    </motion.div>
  );
}

export function MaskedReveal({ children, delay = 0, className }: RevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const variants = shouldReduceMotion
    ? { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0 } }
    : maskedLineVariant;

  return (
    <div className={cn("overflow-hidden", className)}>
      <motion.div
        variants={variants}
        initial={shouldReduceMotion ? false : "hidden"}
        whileInView="visible"
        viewport={viewportReveal}
        custom={{ delay }}
        className="v2-motion-reveal will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

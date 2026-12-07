"use client";

import { motion, useReducedMotion } from "framer-motion";
import { LUXURY_EASE, viewportReveal } from "@/lib/animations";
import { cn } from "@/lib/utils";
import { V2_DURATION, V2_STAGGER } from "@/v2/motion/tokens";

export function BotanicalFlourish({
  className,
  tone = "gold",
}: {
  className?: string;
  tone?: "gold" | "forest" | "ivory";
}) {
  const shouldReduceMotion = useReducedMotion();
  const strokeColor =
    tone === "ivory"
      ? "var(--v2-ivory-45)"
      : tone === "forest"
        ? "var(--v2-forest-35)"
        : "var(--v2-antique-gold)";

  return (
    <div
      aria-hidden="true"
      className={cn("flex items-center justify-center gap-4", className)}
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/40" />
      <svg viewBox="0 0 64 28" fill="none" className="h-6 w-14 shrink-0">
        <motion.path
          d="M6 22C16 14 26 11 32 14C38 11 48 14 58 22"
          stroke={strokeColor}
          strokeWidth="1.2"
          strokeLinecap="round"
          initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={viewportReveal}
          transition={{ duration: shouldReduceMotion ? 0 : V2_DURATION.base, ease: LUXURY_EASE }}
        />
        <motion.path
          d="M32 4C29.5 8.5 29.5 13 32 18C34.5 13 34.5 8.5 32 4Z"
          stroke={strokeColor}
          strokeWidth="1.2"
          initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={viewportReveal}
          transition={{ duration: shouldReduceMotion ? 0 : V2_DURATION.base, delay: shouldReduceMotion ? 0 : V2_STAGGER, ease: LUXURY_EASE }}
        />
        <motion.path
          d="M20 9C21 12.5 23.5 14.5 28 14.5C26.5 11 23.5 9 20 9Z"
          stroke={strokeColor}
          strokeWidth="1.1"
          initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={viewportReveal}
          transition={{ duration: shouldReduceMotion ? 0 : V2_DURATION.base, delay: shouldReduceMotion ? 0 : V2_STAGGER * 2, ease: LUXURY_EASE }}
        />
        <motion.path
          d="M44 9C43 12.5 40.5 14.5 36 14.5C37.5 11 40.5 9 44 9Z"
          stroke={strokeColor}
          strokeWidth="1.1"
          initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={viewportReveal}
          transition={{ duration: shouldReduceMotion ? 0 : V2_DURATION.base, delay: shouldReduceMotion ? 0 : V2_STAGGER * 2, ease: LUXURY_EASE }}
        />
      </svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/40" />
    </div>
  );
}

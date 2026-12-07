"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { V2_EASE, V2_MOTION_DISTANCE, V2_MOTION_DURATION, V2_VIEWPORT } from "@/v2/motion/tokens";

export function Reveal({
  children,
  className = "",
  delay = 0,
  as = "div",
  immediate = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "article";
  immediate?: boolean;
}) {
  const reduce = useReducedMotion();
  const Component = motion[as];

  return (
    <Component
      className={`v2-motion-reveal ${className}`}
      initial={reduce ? false : { opacity: 0, y: V2_MOTION_DISTANCE }}
      animate={immediate ? { opacity: 1, y: 0 } : undefined}
      whileInView={immediate ? undefined : { opacity: 1, y: 0 }}
      viewport={immediate ? undefined : V2_VIEWPORT}
      transition={{
        duration: reduce ? 0 : V2_MOTION_DURATION,
        delay: reduce ? 0 : delay,
        ease: V2_EASE,
      }}
    >
      {children}
    </Component>
  );
}

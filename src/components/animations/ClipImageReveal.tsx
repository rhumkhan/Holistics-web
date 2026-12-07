"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { clipRevealVariant, viewportReveal } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface ClipImageRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function ClipImageReveal({
  children,
  delay = 0,
  className,
}: ClipImageRevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const variants = shouldReduceMotion
    ? { hidden: { opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }, visible: { opacity: 1, clipPath: "inset(0% 0% 0% 0%)" } }
    : clipRevealVariant;

  return (
    <motion.div
      variants={variants}
      initial={shouldReduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={viewportReveal}
      custom={{ delay }}
      className={cn("overflow-hidden will-change-transform", className)}
    >
      {children}
    </motion.div>
  );
}

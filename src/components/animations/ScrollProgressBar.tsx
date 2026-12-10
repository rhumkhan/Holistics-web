"use client";

import { motion, useReducedMotion, useSpring } from "framer-motion";
import { useScrollMotion } from "@/v2/motion/ScrollMotionProvider";

export function ScrollProgressBar() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScrollMotion();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  if (shouldReduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-botanical via-gold to-gold-light pointer-events-none"
    />
  );
}


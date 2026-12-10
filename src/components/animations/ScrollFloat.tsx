"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  useElementScrollProgress,
  type ScrollProgressRange,
} from "@/v2/motion/ScrollMotionProvider";

const scrollFloatRange: ScrollProgressRange = (elementTop, elementHeight, viewportHeight) => [
  elementTop - viewportHeight,
  elementTop + elementHeight,
];

interface ScrollFloatProps {
  children: ReactNode;
  offset?: number;
  className?: string;
}

export function ScrollFloat({
  children,
  offset = 24,
  className,
}: ScrollFloatProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const progress = useElementScrollProgress(ref, scrollFloatRange);
  const y = useTransform(progress, [0, 1], [offset, -offset]);

  return (
    <div ref={ref} className={cn("relative", className)}>
      <motion.div
        style={shouldReduceMotion ? undefined : { y }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}


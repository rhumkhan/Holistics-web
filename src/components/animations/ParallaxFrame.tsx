"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  useElementScrollProgress,
  type ScrollProgressRange,
} from "@/v2/motion/ScrollMotionProvider";

const parallaxRange: ScrollProgressRange = (elementTop, elementHeight, viewportHeight) => [
  elementTop - viewportHeight,
  elementTop + elementHeight,
];

interface ParallaxFrameProps {
  children: ReactNode;
  speed?: number;
  className?: string;
}

export function ParallaxFrame({
  children,
  speed = -10,
  className,
}: ParallaxFrameProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const progress = useElementScrollProgress(containerRef, parallaxRange);
  const transform = useTransform(
    progress,
    [0, 1],
    reduce
      ? ["translate3d(0px, 0px, 0px) scale(1.06)", "translate3d(0px, 0px, 0px) scale(1.06)"]
      : [
          `translate3d(0px, ${-speed / 2}%, 0px) scale(1.06)`,
          `translate3d(0px, ${speed / 2}%, 0px) scale(1.06)`,
        ]
  );

  return (
    <div ref={containerRef} className={cn("relative overflow-hidden", className)}>
      <motion.div
        className="v2-parallax-image-motion h-full w-full"
        style={{ transform }}
      >
        {children}
      </motion.div>
    </div>
  );
}


"use client";

import Image from "next/image";
import { motion, useReducedMotion, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  useElementScrollProgress,
  type ScrollProgressRange,
} from "@/v2/motion/ScrollMotionProvider";

const parallaxRange: ScrollProgressRange = (elementTop, elementHeight, viewportHeight) => [
  elementTop - viewportHeight,
  elementTop + elementHeight,
];

export function ParallaxImage({ src, alt, className = "", sizes = "100vw", priority = false, hero = false }: { src: string; alt: string; className?: string; sizes?: string; priority?: boolean; hero?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const progress = useElementScrollProgress(ref, parallaxRange);
  const transform = useTransform(
    progress,
    [0, 1],
    reduce
      ? ["translate3d(0px, 0px, 0px) scale(1)", "translate3d(0px, 0px, 0px) scale(1)"]
      : ["translate3d(0px, 12px, 0px) scale(1.03)", "translate3d(0px, -12px, 0px) scale(1.05)"]
  );

  return (
    <div
      ref={ref}
      className={`${hero ? "v2-hero-parallax" : "relative"} overflow-hidden ${className}`}
    >
      <motion.div
        className="v2-parallax-image-motion absolute inset-[-5%]"
        style={{ transform }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          unoptimized
          className="v2-image"
        />
      </motion.div>
    </div>
  );
}

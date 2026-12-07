"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function ParallaxImage({ src, alt, className = "", sizes = "100vw", priority = false, hero = false }: { src: string; alt: string; className?: string; sizes?: string; priority?: boolean; hero?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 18, reduce ? 0 : -18]);
  const scale = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 1.04, reduce ? 1 : 1.08]);
  return <div ref={ref} className={`${hero ? "v2-hero-parallax" : "relative"} overflow-hidden ${className}`}><motion.div className="absolute inset-[-5%]" style={{ y: reduce ? 0 : y, scale: reduce ? 1 : scale }}><Image src={src} alt={alt} fill sizes={sizes} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} unoptimized className="v2-image" /></motion.div></div>;
}

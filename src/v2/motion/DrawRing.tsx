"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { V2_DURATION, V2_EASE } from "@/v2/motion/tokens";

export function DrawRing({ className = "", accent = true }: { className?: string; accent?: boolean }) {
  const ref = useRef<SVGSVGElement>(null);
  const visible = useInView(ref, { once: true, amount: 0.25 });
  const reduce = useReducedMotion();
  const offset = visible || reduce ? 0 : 1;
  return <svg ref={ref} aria-hidden="true" viewBox="0 0 320 320" fill="none" className={className}>
    <motion.path d="M160 14C242 14 306 72 306 157c0 83-62 149-147 149C77 306 14 243 14 160 14 75 75 14 160 14Z" pathLength="1" stroke="var(--v2-emerald)" strokeDasharray="1" strokeDashoffset={offset} strokeLinecap="round" strokeWidth="8" transition={{ duration: reduce ? 0 : V2_DURATION.slow, ease: V2_EASE }}/>
    {accent && <motion.path d="M169 20c71 2 126 55 131 126" pathLength="1" stroke="var(--v2-antique-gold)" strokeDasharray="1" strokeDashoffset={offset} strokeLinecap="round" strokeWidth="2" transition={{ duration: reduce ? 0 : V2_DURATION.base, delay: reduce ? 0 : .18, ease: V2_EASE }}/>}
  </svg>;
}

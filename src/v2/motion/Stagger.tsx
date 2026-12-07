"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { V2_EASE, V2_MOTION_DISTANCE, V2_MOTION_DURATION, V2_MOTION_STAGGER, V2_VIEWPORT } from "@/v2/motion/tokens";

export function Stagger({
  children,
  className = "",
  as = "div",
  immediate = false,
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "ul";
  immediate?: boolean;
}) {
  const reduce = useReducedMotion();
  const Component = motion[as];

  return (
    <Component
      className={`v2-motion-stagger ${className}`}
      initial={reduce ? false : "hidden"}
      animate={immediate ? "visible" : undefined}
      whileInView={immediate ? undefined : "visible"}
      viewport={immediate ? undefined : V2_VIEWPORT}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: reduce ? 0 : V2_MOTION_STAGGER,
          },
        },
      }}
    >
      {children}
    </Component>
  );
}

export function StaggerItem({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={`v2-motion-stagger-item ${className}`}
      variants={{
        hidden: reduce ? {} : { opacity: 0, y: V2_MOTION_DISTANCE },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: reduce ? 0 : V2_MOTION_DURATION,
            ease: V2_EASE,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

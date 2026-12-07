import type { Transition, Variants } from "framer-motion";
import { V2_EASE, V2_MOTION_DISTANCE, V2_MOTION_DURATION, V2_MOTION_STAGGER, V2_VIEWPORT } from "@/v2/motion/tokens";

export const LUXURY_EASE = V2_EASE;
export const SILK_EASE = LUXURY_EASE;
export const MOTION_DURATION = { fast: 0.28, base: V2_MOTION_DURATION, slow: 0.75 } as const;

export const defaultTransition: Transition = {
  duration: MOTION_DURATION.base,
  ease: LUXURY_EASE,
};

// Re-triggers cleanly every time elements enter from bottom (scroll down) or top (scroll up)
export const viewportReveal = {
  ...V2_VIEWPORT,
};

export interface DirectionCustom {
  delay?: number;
  direction?: "down" | "up";
  preset?: "rise" | "left" | "right" | "scale";
}

export const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: V2_MOTION_DISTANCE },
  visible: (custom: DirectionCustom | number = {}) => {
    const delay = typeof custom === "number" ? custom : (custom.delay ?? 0);
    return {
      opacity: 1,
      y: 0,
      transition: {
        duration: MOTION_DURATION.base,
        delay,
        ease: LUXURY_EASE,
      },
    };
  },
};

export const maskedLineVariant: Variants = {
  hidden: { y: V2_MOTION_DISTANCE, opacity: 0 },
  visible: (custom: DirectionCustom | number = {}) => {
    const delay = typeof custom === "number" ? custom : (custom.delay ?? 0);
    return {
      y: 0,
      opacity: 1,
      transition: {
        duration: MOTION_DURATION.base,
        delay,
        ease: LUXURY_EASE,
      },
    };
  },
};

export const clipRevealVariant: Variants = {
  hidden: { clipPath: "inset(14% 0% 0% 0%)", opacity: 0.25 },
  visible: (custom: DirectionCustom | number = {}) => {
    const delay = typeof custom === "number" ? custom : (custom.delay ?? 0);
    return {
      clipPath: "inset(0% 0% 0% 0%)",
      opacity: 1,
      transition: {
        duration: MOTION_DURATION.base,
        delay,
        ease: SILK_EASE,
      },
    };
  },
};

export const staggerContainerVariant: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: V2_MOTION_STAGGER,
    },
  },
};

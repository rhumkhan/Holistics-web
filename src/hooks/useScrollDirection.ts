"use client";

import { useRef, useState } from "react";
import { useMotionValueEvent } from "framer-motion";
import { useScrollMotion } from "@/v2/motion/ScrollMotionProvider";

type ScrollDirection = "down" | "up";

export function useScrollDirection(): ScrollDirection {
  const { scrollY } = useScrollMotion();
  const lastY = useRef(scrollY.get());
  const [direction, setDirection] = useState<ScrollDirection>("down");

  useMotionValueEvent(scrollY, "change", (currentY) => {
    if (Math.abs(currentY - lastY.current) < 4) return;
    const next = currentY > lastY.current ? "down" : "up";
    lastY.current = currentY;
    setDirection((current) => current === next ? current : next);
  });

  return direction;
}


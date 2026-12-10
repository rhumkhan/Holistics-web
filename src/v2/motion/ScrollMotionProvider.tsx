"use client";

import {
  createContext,
  useContext,
  useLayoutEffect,
  useMemo,
  type ReactNode,
  type RefObject,
} from "react";
import { useMotionValue, type MotionValue } from "framer-motion";

interface ScrollMotionValues {
  scrollY: MotionValue<number>;
  scrollYProgress: MotionValue<number>;
}

export type ScrollProgressRange = (
  elementTop: number,
  elementHeight: number,
  viewportHeight: number
) => readonly [number, number];

const ScrollMotionContext = createContext<ScrollMotionValues | null>(null);

export function ScrollMotionProvider({ children }: { children: ReactNode }) {
  const scrollY = useMotionValue(0);
  const scrollYProgress = useMotionValue(0);
  const values = useMemo(() => ({ scrollY, scrollYProgress }), [scrollY, scrollYProgress]);

  useLayoutEffect(() => {
    let frameId: number | null = null;

    const update = () => {
      frameId = null;
      const currentY = window.scrollY;
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );

      scrollY.set(currentY);
      scrollYProgress.set(
        maxScroll > 0 ? Math.min(1, Math.max(0, currentY / maxScroll)) : 0
      );
    };

    const scheduleUpdate = () => {
      if (frameId !== null) return;
      frameId = window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    const resizeObserver =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(scheduleUpdate);
    resizeObserver?.observe(document.documentElement);

    update();

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      resizeObserver?.disconnect();
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, [scrollY, scrollYProgress]);

  return (
    <ScrollMotionContext.Provider value={values}>
      {children}
    </ScrollMotionContext.Provider>
  );
}

export function useScrollMotion() {
  const values = useContext(ScrollMotionContext);
  if (!values) {
    throw new Error("useScrollMotion must be used within ScrollMotionProvider.");
  }
  return values;
}

export function useElementScrollProgress(
  ref: RefObject<HTMLElement | null>,
  getRange: ScrollProgressRange
) {
  const { scrollY } = useScrollMotion();
  const progress = useMotionValue(0);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;

    let start = 0;
    let end = 1;

    const update = (currentY: number) => {
      const value = (currentY - start) / (end - start);
      progress.set(Math.min(1, Math.max(0, value)));
    };

    const measure = () => {
      const rect = element.getBoundingClientRect();
      const elementTop = rect.top + window.scrollY;
      [start, end] = getRange(elementTop, rect.height, window.innerHeight);
      if (end <= start) end = start + 1;
      update(scrollY.get());
    };

    measure();
    const unsubscribe = scrollY.on("change", update);
    const resizeObserver =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(measure);
    resizeObserver?.observe(element);
    resizeObserver?.observe(document.documentElement);
    window.addEventListener("resize", measure);

    return () => {
      unsubscribe();
      resizeObserver?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [getRange, progress, ref, scrollY]);

  return progress;
}

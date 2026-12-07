"use client";

import { useCallback, useRef, useState, type KeyboardEvent, type ReactNode, type UIEvent } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useReducedMotion } from "framer-motion";

export function Carousel({ children, label, className = "" }: { children: ReactNode; label: string; className?: string }) {
  const track = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [canGoBack, setCanGoBack] = useState(false);
  const [canGoForward, setCanGoForward] = useState(true);
  const update = useCallback((event?: UIEvent<HTMLDivElement>) => {
    const node = event?.currentTarget ?? track.current;
    if (!node) return;
    setCanGoBack(node.scrollLeft > 4);
    setCanGoForward(node.scrollLeft + node.clientWidth < node.scrollWidth - 4);
  }, []);
  const move = (direction: -1 | 1) => {
    const node = track.current;
    if (node) node.scrollBy({ left: direction * Math.max(280, node.clientWidth * .78), behavior: reduce ? "instant" : "smooth" });
  };
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") { event.preventDefault(); move(1); }
    if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); }
  };
  return <section aria-label={label} className={className}>
    <div className="mb-4 flex justify-end gap-2">
      <button type="button" aria-label={`Previous ${label}`} disabled={!canGoBack} onClick={() => move(-1)} className="flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[var(--v2-antique-gold)] text-[var(--v2-forest)] transition-colors hover:bg-[var(--v2-sage)] disabled:opacity-40"><ArrowLeft aria-hidden="true" className="h-4 w-4"/></button>
      <button type="button" aria-label={`Next ${label}`} disabled={!canGoForward} onClick={() => move(1)} className="flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[var(--v2-antique-gold)] text-[var(--v2-forest)] transition-colors hover:bg-[var(--v2-sage)] disabled:opacity-40"><ArrowRight aria-hidden="true" className="h-4 w-4"/></button>
    </div>
    <div ref={track} className="v2-carousel-track" role="region" aria-label={`${label} carousel`} tabIndex={0} onKeyDown={onKeyDown} onScroll={update}>{children}</div>
  </section>;
}

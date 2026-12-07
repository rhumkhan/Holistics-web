"use client";

import { useEffect, useRef } from "react";

export function LeafWatermark({ className = "" }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const section = node.closest(".v2-breathing-glow");
    const observer = new IntersectionObserver(([entry]) => {
      const visible = Boolean(entry?.isIntersecting);
      node.classList.toggle("is-visible", visible);
      section?.classList.toggle("is-in-view", visible);
    });

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return <svg ref={ref} aria-hidden="true" className={`pointer-events-none v2-botanical-drift ${className}`} fill="none" viewBox="0 0 360 420"><path d="M180 395V134m0 141c-67-22-102-73-105-143 69 6 108 43 105 143Zm0-67c48-17 79-57 88-116-60 4-94 36-88 116Zm0-36c-39-14-62-43-70-88 48 4 74 27 70 88Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3"/><path d="M179 121c-36-26-52-61-47-105 49 15 67 47 47 105Zm4 21c34-37 73-48 117-35-25 43-61 55-117 35Z" fill="currentColor" opacity=".22"/></svg>;
}

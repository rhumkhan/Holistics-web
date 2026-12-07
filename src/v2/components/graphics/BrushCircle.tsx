import Image from "next/image";
import type { ReactNode } from "react";
import { DrawRing } from "@/v2/motion/DrawRing";

export function BrushCircle({ src, alt, children, className = "", size = "md" }: { src?: string; alt: string; children?: ReactNode; className?: string; size?: "sm" | "md" | "lg" }) {
  const dimensions = size === "sm" ? "w-32" : size === "lg" ? "w-72" : "w-52";
  return <div className={`relative aspect-square ${dimensions} shrink-0 ${className}`}>
    <div className="absolute inset-[8%] overflow-hidden rounded-full bg-[var(--v2-sage)]">
      {src ? <Image src={src} alt={alt} fill sizes="(max-width: 768px) 65vw, 320px" className="v2-image" unoptimized /> : <div role="img" aria-label={alt} className="flex h-full items-center justify-center bg-[radial-gradient(circle_at_30%_20%,var(--v2-cream),var(--v2-sage))] text-[var(--v2-forest)]">{children}</div>}
    </div>
    <DrawRing className="absolute inset-0 h-full w-full overflow-visible" />
  </div>;
}

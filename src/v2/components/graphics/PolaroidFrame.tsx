import Image from "next/image";

export function PolaroidFrame({ src, alt, caption, tilt = -2, className = "" }: { src: string; alt: string; caption: string; tilt?: number; className?: string }) {
  return <figure className={`v2-polaroid ${className}`} style={{ "--v2-tilt": `${tilt}deg` } as React.CSSProperties}>
    <div className="relative aspect-[4/3] overflow-hidden bg-[var(--v2-sage)]"><Image src={src} alt={alt} fill sizes="(max-width: 768px) 75vw, 420px" className="v2-image" unoptimized /></div>
    <figcaption className="absolute inset-x-3 bottom-2 text-center font-[var(--v2-font-editorial)] text-lg text-[var(--v2-forest)]">{caption}</figcaption>
  </figure>;
}

import type { ReactNode } from "react";

export function SectionHeading({ eyebrow, title, accent, children, align = "left", className = "" }: { eyebrow: string; title: string; accent?: string; children?: ReactNode; align?: "left" | "center"; className?: string }) {
  return <header className={`${align === "center" ? "mx-auto text-center" : "text-left"} max-w-3xl ${className}`}>
    <p className="v2-script">{eyebrow}</p>
    <h2 className="v2-display mt-2 text-[clamp(2.2rem,5vw,4.4rem)] leading-[.94] text-[var(--v2-forest-deep)]">{title}{accent && <> <em className="text-[var(--v2-emerald)]">{accent}</em></>}</h2>
    {children && <div className="mt-4 text-sm leading-7 text-[var(--v2-text-body)]">{children}</div>}
  </header>;
}

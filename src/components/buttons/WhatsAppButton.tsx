"use client";

import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { getWhatsAppUrl, whatsappMessages } from "@/config/whatsapp";
import { cn } from "@/lib/utils";
import { MagneticWrap } from "@/components/animations/MagneticWrap";

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("h-4 w-4 shrink-0", className)}
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}

type ButtonVariant = "primary" | "forest" | "gold" | "outline" | "outline-light" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface WhatsAppButtonProps {
  message?: string;
  phoneNumber?: string;
  label?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  magnetic?: boolean;
  showIcon?: boolean;
  showArrow?: boolean;
  className?: string;
  children?: ReactNode;
}

const goldButtonStyle =
  "bg-[linear-gradient(105deg,var(--v2-antique-gold),var(--v2-champagne))] text-forest-deep shadow-[0_10px_28px_-10px_var(--v2-forest-18)] border border-[var(--v2-gold-70)] hover:-translate-y-0.5 hover:shadow-[0_9px_24px_var(--v2-forest-18)]";

const variantStyles: Record<ButtonVariant, string> = {
  primary: goldButtonStyle,
  forest:
    "bg-forest-deep text-ivory hover:bg-forest shadow-[0_12px_32px_-12px_var(--v2-forest-35)] border border-sand/35",
  gold: goldButtonStyle,
  outline:
    "bg-transparent text-forest border border-forest/25 hover:border-forest hover:bg-forest hover:text-ivory",
  "outline-light":
    "bg-clean-white/5 text-ivory border border-ivory/35 hover:bg-ivory hover:text-forest backdrop-blur-sm",
  ghost:
    "bg-transparent text-botanical hover:text-forest px-0 border-none",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-xs tracking-[0.14em]",
  md: "px-6 py-3.5 text-xs sm:text-sm tracking-[0.12em]",
  lg: "px-8 py-4 text-sm tracking-[0.12em]",
};

export function WhatsAppButton({
  message = whatsappMessages.general,
  phoneNumber,
  label = "Enquire on WhatsApp",
  variant = "primary",
  size = "md",
  magnetic = false,
  showIcon = true,
  showArrow = true,
  className,
  children,
}: WhatsAppButtonProps) {
  const href = getWhatsAppUrl(message, phoneNumber);

  const linkNode = (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group relative inline-flex items-center justify-center gap-2.5 rounded-full font-medium uppercase transition-all duration-[var(--motion-fast)] ease-[var(--motion-ease)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
    >
      {showIcon && (
        <WhatsAppIcon className="transition-transform duration-[var(--motion-fast)] group-hover:scale-110" />
      )}
      <span>{children ?? label}</span>
      {showArrow && (
        <ArrowUpRight
          aria-hidden="true"
          className="h-3.5 w-3.5 transition-transform duration-[var(--motion-fast)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </a>
  );

  if (magnetic) {
    return <MagneticWrap className="inline-block">{linkNode}</MagneticWrap>;
  }

  return linkNode;
}


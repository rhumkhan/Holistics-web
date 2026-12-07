"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { useState } from "react";
import { getWhatsAppUrl, whatsappMessages } from "@/config/whatsapp";
import { V2_DURATION, V2_EASE } from "@/v2/motion/tokens";

export function AnnouncementBar() {
  const [visible, setVisible] = useState(true);
  const reduce = useReducedMotion();
  const dismiss = () => {
    document.documentElement.style.setProperty("--announcement-h", "0rem");
    setVisible(false);
  };
  return <AnimatePresence initial={false}>{visible && <motion.aside className="v2-announcement relative z-[70] flex items-center justify-center px-12 text-center" initial={reduce ? false : { opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: reduce ? 0 : V2_DURATION.fast, ease: V2_EASE }}>
    <a href={getWhatsAppUrl(whatsappMessages.appointment)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-9 items-center gap-2 font-medium text-[var(--v2-ivory)] hover:text-[var(--v2-champagne)]">Book your consultation on WhatsApp <ArrowRight aria-hidden="true" className="h-3.5 w-3.5"/></a>
    <button type="button" aria-label="Dismiss announcement" onClick={dismiss} className="absolute right-3 top-1/2 flex min-h-9 min-w-9 -translate-y-1/2 items-center justify-center rounded-full text-[var(--v2-ivory)]/80 hover:bg-[var(--v2-ivory)]/10"><X aria-hidden="true" className="h-3.5 w-3.5"/></button>
  </motion.aside>}</AnimatePresence>;
}

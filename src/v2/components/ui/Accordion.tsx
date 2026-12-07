"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { V2_DURATION, V2_EASE } from "@/v2/motion/tokens";

export interface AccordionItem { question: string; answer: string }
export function Accordion({ items, label = "Frequently asked questions" }: { items: AccordionItem[]; label?: string }) {
  const [active, setActive] = useState<number | null>(null);
  const reduce = useReducedMotion();
  return <div aria-label={label} className="divide-y divide-[var(--v2-forest)]/15 border-y border-[var(--v2-forest)]/20">
    {items.map((item, index) => {
      const open = active === index;
      const panelId = `v2-accordion-panel-${index}`;
      return <div key={item.question} className="py-4">
        <button type="button" aria-expanded={open} aria-controls={panelId} onClick={() => setActive(open ? null : index)} className="flex min-h-11 w-full items-center justify-between gap-4 text-left font-[var(--v2-font-editorial)] text-xl leading-tight text-[var(--v2-forest-deep)] transition-colors duration-[var(--v2-motion-fast)] hover:text-[var(--v2-forest)] sm:text-2xl"><span>{item.question}</span><Plus aria-hidden="true" className={`h-4 w-4 shrink-0 text-[var(--v2-antique-gold)] transition-transform duration-[var(--v2-motion-fast)] ease-[var(--v2-motion-ease)] ${open ? "rotate-45" : ""}`}/></button>
        <AnimatePresence initial={false}>{open && <motion.div id={panelId} className="overflow-hidden" initial={reduce ? false : { opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }} transition={{ duration: reduce ? 0 : V2_DURATION.fast, ease: V2_EASE }}><p className="max-w-3xl pb-2 pt-3 text-sm leading-6 text-[var(--v2-text-body)]">{item.answer}</p></motion.div>}</AnimatePresence>
      </div>;
    })}
  </div>;
}

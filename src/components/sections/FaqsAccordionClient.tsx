"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { faqCategories, faqsData, type FAQCategory } from "@/data/faqs";
import { cn } from "@/lib/utils";
import { V2_DURATION, V2_EASE } from "@/v2/motion/tokens";

export function FaqsAccordionClient() {
  const shouldReduceMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<"All" | FAQCategory>("All");
  const [openId, setOpenId] = useState<string | null>(faqsData[0]?.id ?? null);
  const visibleFaqs = activeCategory === "All" ? faqsData : faqsData.filter((item) => item.category === activeCategory);
  const categories: Array<"All" | FAQCategory> = ["All", ...faqCategories];

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(15rem,0.72fr)_minmax(0,1.8fr)] lg:gap-16">
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <p className="v2-script">Find an answer</p>
        <h2 className="v2-display mt-2 text-3xl leading-none text-[var(--v2-forest-deep)] sm:text-4xl">
          Browse by <em className="text-[var(--v2-emerald)]">topic.</em>
        </h2>
        <nav aria-label="FAQ categories" className="mt-6 border-y border-[var(--v2-forest)]/20">
          {categories.map((category, index) => {
            const selected = activeCategory === category;
            const count = category === "All" ? faqsData.length : faqsData.filter((item) => item.category === category).length;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={selected}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "group flex min-h-12 w-full items-center justify-between gap-4 border-b border-[var(--v2-forest)]/10 px-2 py-3 text-left transition-colors duration-[var(--v2-motion-fast)] ease-[var(--v2-motion-ease)] last:border-0",
                  selected
                    ? "text-[var(--v2-forest-deep)]"
                    : "text-[var(--v2-text-body)] opacity-70 hover:text-[var(--v2-forest-deep)] hover:opacity-100"
                )}
              >
                <span className="flex items-center gap-3">
                  <span
                    className={cn(
                      "h-1.5 w-1.5 rounded-full transition-colors duration-[var(--v2-motion-fast)]",
                      selected ? "bg-[var(--v2-antique-gold)]" : "bg-transparent group-hover:bg-[var(--v2-forest)]/50"
                    )}
                  />
                  <span className="font-[var(--v2-font-editorial)] text-xl sm:text-2xl">
                    {category === "All" ? "All questions" : category}
                  </span>
                </span>
                <span className="text-[10px] tabular-nums text-[var(--v2-warm-grey)]">
                  {String(count).padStart(2, "0")}
                </span>
                <span className="sr-only">Category {index + 1}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      <div>
        <div className="mb-3 flex items-center justify-between gap-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--v2-sage-dark)]">
          <span>{activeCategory === "All" ? "Common questions" : activeCategory}</span>
          <span>{String(visibleFaqs.length).padStart(2, "0")} answers</span>
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeCategory}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
            transition={{ duration: shouldReduceMotion ? 0 : V2_DURATION.fast, ease: V2_EASE }}
            className="divide-y divide-[var(--v2-forest)]/15 border-y border-[var(--v2-forest)]/20"
          >
            {visibleFaqs.map((faq, index) => {
              const isOpen = openId === faq.id;
              return (
                <article key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    className="flex min-h-16 w-full items-center justify-between gap-5 py-5 text-left sm:py-6"
                  >
                    <span className="flex items-start gap-4 sm:gap-6">
                      <span className="mt-1 font-[var(--v2-font-editorial)] text-lg text-[var(--v2-antique-gold)]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>
                        <span className="v2-eyebrow block">{faq.category}</span>
                        <span className="mt-1 block font-[var(--v2-font-editorial)] text-xl font-medium leading-tight text-[var(--v2-forest-deep)] sm:text-2xl">
                          {faq.question}
                        </span>
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-[var(--v2-motion-fast)] ease-[var(--v2-motion-ease)]",
                        isOpen
                          ? "border-[var(--v2-forest-deep)] bg-[var(--v2-forest-deep)] text-[var(--v2-ivory)]"
                          : "border-[var(--v2-antique-gold)]/50 text-[var(--v2-forest-deep)]"
                      )}
                    >
                      <Plus
                        className={cn(
                          "h-4 w-4 transition-transform duration-[var(--v2-motion-fast)] ease-[var(--v2-motion-ease)]",
                          isOpen && "rotate-45"
                        )}
                      />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                        transition={{ duration: shouldReduceMotion ? 0 : V2_DURATION.fast, ease: V2_EASE }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pb-6 pl-12 pr-12 text-sm leading-7 text-[var(--v2-text-body)] sm:pl-16">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

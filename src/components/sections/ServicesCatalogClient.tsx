"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { servicesData, type ServiceItem } from "@/data/services";
import { ServiceCard } from "@/v2/components/cards/ServiceCard";
import { cn } from "@/lib/utils";
import { V2_DURATION, V2_EASE, V2_MOTION_STAGGER } from "@/v2/motion/tokens";

const filterOptions: Array<"All" | ServiceItem["category"]> = [
  "All",
  "Core Pillar",
  "Therapeutic Discipline",
  "Beauty & Mindful Care",
];

export function ServicesCatalogClient() {
  const reduce = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ServiceItem["category"]
  >("All");

  const filteredServices =
    selectedCategory === "All"
      ? servicesData
      : servicesData.filter((s) => s.category === selectedCategory);

  return (
    <div>
      {/* Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--v2-forest)]/15 pb-6">
        <div className="flex flex-wrap gap-2.5">
          {filterOptions.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                aria-pressed={active}
                className={cn(
                  "relative min-h-10 rounded-full border px-5 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.12em] transition-colors duration-[var(--v2-motion-fast)] ease-[var(--v2-motion-ease)]",
                  active
                    ? "border-[var(--v2-forest-deep)] text-[var(--v2-ivory)]"
                    : "border-[var(--v2-antique-gold)]/45 bg-[var(--v2-white)] text-[var(--v2-forest-deep)] hover:border-[var(--v2-forest)] hover:text-[var(--v2-forest)]"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="service-category-indicator"
                    transition={{ duration: reduce ? 0 : V2_DURATION.fast, ease: V2_EASE }}
                    className="absolute inset-0 rounded-full bg-[var(--v2-forest-deep)]"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        <p className="v2-eyebrow">
          Showing {filteredServices.length} of {servicesData.length} disciplines
        </p>
      </div>

      {/* Grid */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={selectedCategory}
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? { opacity: 1 } : { opacity: 0, y: -6 }}
          transition={{ duration: reduce ? 0 : V2_DURATION.fast, ease: V2_EASE }}
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filteredServices.map((srv, idx) => (
            <motion.div
              key={srv.slug}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduce ? 0 : V2_DURATION.base,
                delay: reduce ? 0 : Math.min(idx * V2_MOTION_STAGGER, V2_MOTION_STAGGER * 4),
                ease: V2_EASE,
              }}
            >
              <ServiceCard service={srv} />
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}


"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  articlesData,
  healthCategories,
  type HealthCategory,
} from "@/data/articles";
import { ArticleCard } from "@/v2/components/cards/ArticleCard";
import { cn } from "@/lib/utils";
import { V2_DURATION, V2_EASE, V2_MOTION_STAGGER } from "@/v2/motion/tokens";

export function HealthLibraryClient() {
  const reduce = useReducedMotion();
  const searchParams = useSearchParams();
  const initialCategory = useMemo<"All" | HealthCategory>(() => {
    const catParam = searchParams.get("category");
    if (catParam && healthCategories.includes(catParam as HealthCategory)) {
      return catParam as HealthCategory;
    }
    return "All";
  }, [searchParams]);

  const [selectedCategory, setSelectedCategory] = useState<
    "All" | HealthCategory
  >(initialCategory);
  const [query, setQuery] = useState("");

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articlesData.filter((article) => {
      const matchesCat =
        selectedCategory === "All" || article.category === selectedCategory;
      const matchesSearch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, query]);

  return (
    <div>
      {/* Search + Category Filter Bar */}
      <div className="border-y border-[var(--v2-forest)]/15 py-6 sm:py-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 lg:max-w-md">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--v2-warm-grey)]"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search topics (e.g., IBS, arthritis, sleep, nutrition)..."
              aria-label="Search Health Library articles"
              className="w-full rounded-full border border-[var(--v2-antique-gold)]/45 bg-[var(--v2-white)] py-3 pl-11 pr-10 text-sm text-[var(--v2-forest-deep)] transition-colors duration-[var(--v2-motion-fast)] placeholder:text-[var(--v2-warm-grey)] focus:border-[var(--v2-forest)] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search query"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[var(--v2-warm-grey)] transition-colors duration-[var(--v2-motion-fast)] hover:text-[var(--v2-forest-deep)]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <p className="v2-eyebrow">
            Showing {filteredArticles.length} educational{" "}
            {filteredArticles.length === 1 ? "guide" : "guides"}
          </p>
        </div>

        {/* Category Pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("All")}
            aria-pressed={selectedCategory === "All"}
            className={cn(
              "relative min-h-10 rounded-full border px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.12em] transition-colors duration-[var(--v2-motion-fast)] ease-[var(--v2-motion-ease)]",
              selectedCategory === "All"
                ? "border-[var(--v2-forest-deep)] text-[var(--v2-ivory)]"
                : "border-[var(--v2-antique-gold)]/45 bg-[var(--v2-white)] text-[var(--v2-forest-deep)] hover:border-[var(--v2-forest)] hover:text-[var(--v2-forest)]"
            )}
          >
            {selectedCategory === "All" && (
              <motion.span
                layoutId="library-category-indicator"
                transition={{ duration: reduce ? 0 : V2_DURATION.fast, ease: V2_EASE }}
                className="absolute inset-0 rounded-full bg-[var(--v2-forest-deep)]"
              />
            )}
            <span className="relative z-10">All Topics</span>
          </button>
          {healthCategories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                aria-pressed={active}
                className={cn(
                  "relative min-h-10 rounded-full border px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.12em] transition-colors duration-[var(--v2-motion-fast)] ease-[var(--v2-motion-ease)]",
                  active
                    ? "border-[var(--v2-forest-deep)] text-[var(--v2-ivory)]"
                    : "border-[var(--v2-antique-gold)]/45 bg-[var(--v2-white)] text-[var(--v2-forest-deep)] hover:border-[var(--v2-forest)] hover:text-[var(--v2-forest)]"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="library-category-indicator"
                    transition={{ duration: reduce ? 0 : V2_DURATION.fast, ease: V2_EASE }}
                    className="absolute inset-0 rounded-full bg-[var(--v2-forest-deep)]"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Grid */}
      <AnimatePresence mode="wait" initial={false}>
        {filteredArticles.length > 0 ? (
          <motion.div
            key={`${selectedCategory}-${query}`}
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 1 } : { opacity: 0, y: -6 }}
            transition={{ duration: reduce ? 0 : V2_DURATION.fast, ease: V2_EASE }}
            className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredArticles.map((article, index) => (
              <motion.div
                key={article.slug}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reduce ? 0 : V2_DURATION.base,
                  delay: reduce ? 0 : Math.min(index * V2_MOTION_STAGGER, V2_MOTION_STAGGER * 4),
                  ease: V2_EASE,
                }}
              >
                <ArticleCard article={article} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="empty-library"
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: reduce ? 0 : V2_DURATION.fast, ease: V2_EASE }}
            className="v2-card mt-10 p-12 text-center"
          >
            <p className="v2-display text-3xl text-[var(--v2-forest-deep)]">
              No guides matched your search
            </p>
            <p className="mx-auto mt-2 text-sm text-[var(--v2-text-body)]">
              Try clearing your filter or searching another wellness topic.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedCategory("All");
              }}
              className="mt-6 rounded-full border border-[var(--v2-antique-gold)] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--v2-forest)] transition-colors duration-[var(--v2-motion-fast)] hover:bg-[var(--v2-forest)] hover:text-[var(--v2-ivory)]"
            >
              Reset Filters
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

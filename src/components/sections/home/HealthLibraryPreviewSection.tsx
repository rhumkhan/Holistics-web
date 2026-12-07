import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { featuredHomeArticles, healthCategories } from "@/data/articles";
import { ArticleCard } from "@/components/cards/ArticleCard";
import { FadeUp } from "@/components/animations/RevealText";

export function HealthLibraryPreviewSection() {
  return (
    <section className="relative overflow-hidden bg-ivory py-20 text-charcoal sm:py-24 lg:py-28">
      <div className="v2-shell-width">
        <FadeUp className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 text-forest">
              <BookOpen className="h-4 w-4" />
              <span className="eyebrow-label">Health Library</span>
            </div>
            <h2 className="mt-3 font-editorial text-4xl font-normal leading-[1.08] text-forest sm:text-5xl">
              Wellness{" "}
              <em className="italic text-botanical">education &amp; guides</em>
            </h2>
            <p className="mt-3 text-sm text-charcoal/70 sm:text-base">
              Educational wellness reading — not medical advice or diagnosis.
            </p>
          </div>

          <Link
            href="/health-library"
            className="group inline-flex shrink-0 items-center gap-2.5 self-start rounded-full border border-forest/25 px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-all duration-[var(--motion-fast)] hover:border-forest hover:bg-forest hover:text-ivory focus-visible:outline-2 focus-visible:outline-forest lg:self-auto"
          >
            <span>Browse Library</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-[var(--motion-fast)] group-hover:translate-x-1" />
          </Link>
        </FadeUp>

        {/* Category Pills */}
        <FadeUp delay={0.08} className="mt-7 flex flex-wrap gap-2">
          {healthCategories.map((cat) => (
            <Link
              key={cat}
              href={`/health-library?category=${encodeURIComponent(cat)}`}
              className="rounded-full border border-forest/20 px-4 py-1.5 text-xs font-medium text-forest/80 transition-all duration-[var(--motion-fast)] hover:border-forest/50 hover:bg-cream hover:text-forest focus-visible:outline-2 focus-visible:outline-forest"
            >
              {cat}
            </Link>
          ))}
        </FadeUp>

        {/* Featured 3 Articles — Compact on Homepage */}
        <div className="mt-9 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {featuredHomeArticles.map((article, idx) => (
            <ArticleCard
              key={article.slug}
              article={article}
              index={idx}
              compact
            />
          ))}
        </div>
      </div>
    </section>
  );
}

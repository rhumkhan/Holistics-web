import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import type { HealthArticle } from "@/data/articles";
import { SiteImage } from "@/components/images/SiteImage";
import { FadeUp } from "@/components/animations/RevealText";
import { cn } from "@/lib/utils";

interface ArticleCardProps {
  article: HealthArticle;
  index?: number;
  compact?: boolean;
  className?: string;
}

export function ArticleCard({ article, index = 0, compact = false, className }: ArticleCardProps) {
  return (
    <FadeUp delay={Math.min((index % 3) * 0.055, 0.15)} className={cn("h-full", className)}>
      <article className="group relative isolate flex min-h-[24rem] h-full flex-col overflow-hidden bg-forest-deep text-ivory sm:min-h-[28rem]">
        <Link href={`/health-library/${article.slug}`} aria-label={`Read ${article.title}`} className="absolute inset-0 z-0">
          <SiteImage
            src={article.image}
            alt={article.imageAlt}
            aspect="auto"
            hoverZoom
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="absolute inset-0 h-full w-full"
          />
          <span className="photo-card-overlay absolute inset-0" />
        </Link>

        <div className="pointer-events-none relative z-10 flex items-center justify-between p-5 sm:p-6">
          <span className="rounded-full border border-ivory/40 bg-forest/30 px-3 py-1.5 text-[9px] font-medium uppercase tracking-[0.16em] text-ivory backdrop-blur-md">
            {article.category}
          </span>
          <span className="inline-flex items-center gap-1.5 text-[9px] uppercase tracking-[0.14em] text-ivory/85">
            <Clock className="h-3 w-3" />{article.readTime}
          </span>
        </div>

        <div className="relative z-10 mt-auto p-5 sm:p-6">
          <h3 className={cn("max-w-[21ch] font-editorial font-medium leading-[1.02] text-ivory transition-transform duration-[var(--motion-base)] group-hover:-translate-y-1", compact ? "text-2xl sm:text-3xl" : "text-3xl sm:text-4xl")}>
            <Link href={`/health-library/${article.slug}`}>{article.title}</Link>
          </h3>
          {!compact && <p className="mt-3 line-clamp-2 max-w-xl text-xs leading-relaxed text-ivory/80 sm:text-sm">{article.excerpt}</p>}
          <Link
            href={`/health-library/${article.slug}`}
            className="group/link mt-4 inline-flex items-center gap-2 border-t border-ivory/30 pt-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-ivory transition-colors hover:text-gold-light"
          >
            Read guide <ArrowUpRight className="h-4 w-4 transition-transform duration-[var(--motion-fast)] group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
          </Link>
        </div>
      </article>
    </FadeUp>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { HealthArticle } from "@/data/articles";

export function ArticleCard({ article }: { article: HealthArticle }) {
  return <article className="group v2-card h-full">
    <Link href={`/health-library/${article.slug}`} className="flex h-full flex-col">
      <div className="relative aspect-[1.35] overflow-hidden bg-[var(--v2-sage)]"><Image src={article.image} alt={article.imageAlt} fill sizes="(max-width: 768px) 85vw, 380px" unoptimized className="v2-image transition-transform duration-[var(--v2-motion-slow)] ease-[var(--v2-motion-ease)] group-hover:scale-[1.04]"/><span className="absolute left-4 top-4 rounded-full bg-[var(--v2-ivory)]/92 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[.1em] text-[var(--v2-forest)] backdrop-blur-sm">{article.category}</span></div>
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <p className="v2-eyebrow">{article.readTime}</p>
          <h3 className="v2-display mt-2 text-2xl leading-tight text-[var(--v2-forest-deep)]">{article.title}</h3>
          <p className="mt-3 line-clamp-2 text-xs leading-6 text-[var(--v2-text-body)]">{article.excerpt}</p>
        </div>
        <span className="mt-5 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[.1em] text-[var(--v2-forest)]">Read article <ArrowUpRight className="h-4 w-4 transition-transform duration-[var(--v2-motion-fast)] ease-[var(--v2-motion-ease)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"/></span>
      </div>
    </Link>
  </article>;
}

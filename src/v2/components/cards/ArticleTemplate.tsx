import Link from "next/link";
import { ArrowLeft, BookOpen, CheckCircle2, Clock, ShieldAlert } from "lucide-react";
import type { HealthArticle } from "@/data/articles";
import { articlesData } from "@/data/articles";
import { whatsappMessages } from "@/config/whatsapp";
import { PageHero } from "@/v2/components/layout/PageHero";
import { ArticleCard } from "@/v2/components/cards/ArticleCard";
import { PolaroidFrame } from "@/v2/components/graphics/PolaroidFrame";
import { WhatsAppButton } from "@/v2/components/ui/Pill";
import { SectionHeading } from "@/v2/components/ui/SectionHeading";
import { Reveal } from "@/v2/motion/Reveal";
import { V2_STAGGER } from "@/v2/motion/tokens";

export function ArticleTemplate({ article }: { article: HealthArticle }) {
  const related = articlesData.filter((item) => article.relatedSlugs.includes(item.slug));
  return <>
    <PageHero
      backgroundImage={article.image}
      headline={article.title}
      subtext={article.excerpt}
      primaryCta={{ label: "Read the guide", href: "#page-content" }}
      secondaryCta={{ label: "All articles", href: "/health-library" }}
      stripText={`${article.category} · ${article.readTime}`}
    />
    <article id="page-content" className="v2-section v2-content-start"><div className="v2-shell-width mx-auto max-w-5xl">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4"><Link href="/health-library" className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[.1em] text-[var(--v2-forest)]"><ArrowLeft className="h-4 w-4"/>Health Library</Link><div className="flex gap-4 text-[10px] uppercase tracking-[.1em] text-[var(--v2-warm-grey)]"><span className="inline-flex items-center gap-2"><BookOpen className="h-4 w-4 text-[var(--v2-emerald)]"/>{article.category}</span><span className="inline-flex items-center gap-2"><Clock className="h-4 w-4"/>{article.readTime}</span></div></div>
      <Reveal><PolaroidFrame src={article.image} alt={article.imageAlt} caption={article.category} tilt={1}/></Reveal>
      <aside className="mt-10 border-y border-[var(--v2-antique-gold)]/40 bg-[var(--v2-white)]/80 px-5 py-6 sm:px-8"><p className="v2-eyebrow">Key educational takeaways</p><ul className="mt-4 space-y-3">{article.keyTakeaways.map(point=><li key={point} className="flex items-start gap-3 text-sm leading-6"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[var(--v2-emerald)]"/>{point}</li>)}</ul></aside>
      <div className="mt-12 space-y-10">{article.sections.map((section,index)=><Reveal key={section.heading} as="section" delay={index * V2_STAGGER}><h2 className="v2-display text-3xl text-[var(--v2-forest-deep)] sm:text-4xl">{section.heading}</h2><div className="mt-4 space-y-4 text-base leading-7 text-[var(--v2-charcoal)]/85">{section.paragraphs.map((para,i)=><p key={i}>{para}</p>)}</div></Reveal>)}</div>
      <div className="mt-12 flex gap-4 rounded-[var(--v2-radius-card)] bg-[var(--v2-cream)] p-5 sm:p-7"><ShieldAlert className="mt-1 h-5 w-5 shrink-0 text-[var(--v2-emerald)]"/><div className="text-xs leading-6"><p className="v2-eyebrow">Important educational disclaimer</p><p className="mt-2">This article is published solely for educational wellness awareness and does not diagnose, treat, prescribe, or guarantee clinical outcomes. Always consult qualified medical professionals for clinical diagnosis or urgent care.</p></div></div>
      <div className="v2-dark-band mt-10 flex flex-col gap-5 rounded-[var(--v2-radius-card)] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"><div><p className="v2-script">Personalized discussion</p><h2 className="v2-display mt-2 text-3xl">Questions about supportive care?</h2><p className="mt-2 max-w-xl text-xs leading-6 text-[var(--v2-text-on-dark)]">Ask the clinic about an individual consultation.</p></div><WhatsAppButton message={whatsappMessages.article(article.title)} label="Ask via WhatsApp"/></div>
    </div></article>
    {related.length>0&&<section className="v2-section v2-tint-band"><div className="v2-shell-width"><SectionHeading eyebrow="Continue reading" title="Related health" accent="guides."/><div className="mt-8 grid gap-6 md:grid-cols-2">{related.map(item=><ArticleCard key={item.slug} article={item}/>)}</div></div></section>}
  </>;
}

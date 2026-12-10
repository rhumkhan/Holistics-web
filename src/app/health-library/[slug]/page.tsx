import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, CheckCircle2, Clock, ShieldAlert } from "lucide-react";
import { articlesData } from "@/data/articles";
import { whatsappMessages } from "@/config/whatsapp";
import { PageHero } from "@/v2/components/layout/PageHero";
import { FinalCTA } from "@/v2/components/layout/FinalCTA";
import { OrganicDivider } from "@/v2/components/graphics/OrganicDivider";
import { SectionHeading } from "@/v2/components/ui/SectionHeading";
import { WhatsAppButton } from "@/v2/components/ui/Pill";
import { ArticleCard } from "@/v2/components/cards/ArticleCard";
import { SiteImage } from "@/components/images/SiteImage";
import { ReadMore } from "@/components/sections/ReadMore";
import { Reveal } from "@/v2/motion/Reveal";
import { Stagger, StaggerItem } from "@/v2/motion/Stagger";
import { V2_STAGGER } from "@/v2/motion/tokens";

export function generateStaticParams() {
  return articlesData.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = articlesData.find((a) => a.slug === slug);
  if (!article) return { title: "Article Not Found" };

  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function HealthArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articlesData.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = articlesData.filter((a) =>
    article.relatedSlugs.includes(a.slug)
  );

  return (
    <>
      <PageHero
        backgroundImage={article.image}
        headline={article.title}
        subtext={article.excerpt}
        primaryCta={{ label: "Read the guide", href: "#page-content" }}
        secondaryCta={{ label: "All articles", href: "/health-library" }}
        stripText={`${article.category} · ${article.readTime}`}
      />

      <article id="page-content" className="v2-section v2-content-start">
        <div className="v2-shell-width mx-auto max-w-5xl">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/health-library"
              className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--v2-forest-deep)] transition-colors duration-[var(--v2-motion-fast)] hover:text-[var(--v2-emerald)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Health Library</span>
            </Link>

            <div className="flex items-center gap-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--v2-warm-grey)]">
              <span className="inline-flex items-center gap-1.5 text-[var(--v2-emerald)]">
                <BookOpen className="h-3.5 w-3.5" />
                {article.category}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                {article.readTime}
              </span>
            </div>
          </div>

          <Reveal className="mt-8">
            <div className="overflow-hidden rounded-[var(--v2-radius-image)] border border-[var(--v2-gold-25)] shadow-[var(--v2-shadow-soft)]">
              <SiteImage
                src={article.image}
                alt={article.imageAlt}
                aspect="wide"
                priority
                sizes="(max-width: 1024px) 100vw, 960px"
              />
            </div>
          </Reveal>

          {/* Key Educational Takeaways */}
          <Reveal delay={V2_STAGGER} className="v2-card mt-10 p-7 sm:p-9">
            <p className="v2-eyebrow">Key Educational Takeaways</p>
            <ReadMore label="Show key takeaways">
              <ul className="space-y-3 pt-4">
                {article.keyTakeaways.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[var(--v2-text-body)] sm:text-base"
                  >
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[var(--v2-emerald)]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </ReadMore>
          </Reveal>

          <div className="mt-12 space-y-10">
            {article.sections.map((section, index) => {
              const firstParagraph = section.paragraphs[0] ?? "";
              const words = firstParagraph.trim().split(/\s+/);
              const truncated = words.length > 26;
              const preview = truncated ? `${words.slice(0, 26).join(" ")}…` : firstParagraph;
              const remainingParagraphs = truncated
                ? [words.slice(26).join(" "), ...section.paragraphs.slice(1)]
                : section.paragraphs.slice(1);

              return (
                <Reveal key={section.heading} delay={Math.min(index * V2_STAGGER, V2_STAGGER * 2)}>
                  <h2 className="v2-display text-3xl text-[var(--v2-forest-deep)] sm:text-4xl">
                    {section.heading}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[var(--v2-text-body)] sm:text-lg">{preview}</p>
                  {remainingParagraphs.length > 0 && (
                    <ReadMore label="Read this section">
                      <div className="space-y-4 pt-4 text-base leading-relaxed text-[var(--v2-text-body)] sm:text-lg">
                        {remainingParagraphs.map((para, idx) => (
                          <p key={idx}>{para}</p>
                        ))}
                      </div>
                    </ReadMore>
                  )}
                </Reveal>
              );
            })}
          </div>

          {/* Medical Disclaimer Box */}
          <Reveal className="v2-card mt-12 p-6 sm:p-7">
            <div className="flex items-start gap-3">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[var(--v2-emerald)]" />
              <div className="text-xs leading-relaxed text-[var(--v2-text-body)] sm:text-sm">
                <p className="v2-eyebrow">Important Educational Disclaimer</p>
                <p className="mt-1.5">
                  This article is educational only; it does not diagnose, treat, prescribe, or guarantee clinical outcomes.
                </p>
                <ReadMore label="Read full disclaimer">
                  <p className="pt-3">
                    This article is published solely for educational wellness awareness and does not diagnose, treat, prescribe, or guarantee clinical outcomes. Always consult qualified medical professionals for clinical diagnosis or urgent care.
                  </p>
                </ReadMore>
              </div>
            </div>
          </Reveal>

          {/* Contextual WhatsApp Consultation Prompt */}
          <Reveal className="v2-dark-band mt-10 flex flex-col items-start justify-between gap-6 rounded-[var(--v2-radius-card)] p-7 sm:flex-row sm:items-center sm:p-9">
            <div>
              <p className="v2-script">Personalized Discussion</p>
              <h3 className="v2-display mt-2 text-2xl text-[var(--v2-ivory)] sm:text-3xl">
                Questions about supportive lifestyle care?
              </h3>
              <p className="mt-2 text-sm text-[var(--v2-text-on-dark)]">
                Reach out to Holistic Health Curative via WhatsApp to enquire about an individual consultation.
              </p>
            </div>
            <WhatsAppButton
              message={whatsappMessages.article(article.title)}
              label="Ask via WhatsApp"
              className="shrink-0"
            />
          </Reveal>
        </div>
      </article>

      {relatedArticles.length > 0 && (
        <>
          <OrganicDivider from="ivory" tone="sage" />
          <section className="v2-section v2-tint-band">
            <div className="v2-shell-width">
              <Reveal>
                <SectionHeading eyebrow="Continue Reading" title="Related educational" accent="guides." />
              </Reveal>
              <Stagger className="mt-8 grid gap-7 md:grid-cols-2">
                {relatedArticles.map((rel) => (
                  <StaggerItem key={rel.slug}>
                    <ArticleCard article={rel} />
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </section>
        </>
      )}

      <FinalCTA from={relatedArticles.length > 0 ? "sage" : "ivory"} />
    </>
  );
}

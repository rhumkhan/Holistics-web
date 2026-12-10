import type { Metadata } from "next";
import Image from "next/image";
import { Check, CircleHelp, MoveRight } from "lucide-react";
import { articlesData } from "@/data/articles";
import { equipmentData } from "@/data/equipment";
import { practitioners } from "@/data/doctors";
import { siteImages } from "@/config/site-images";
import { Accordion } from "@/v2/components/ui/Accordion";
import { Carousel } from "@/v2/components/ui/Carousel";
import { PillLink, WhatsAppButton } from "@/v2/components/ui/Pill";
import { SectionHeading } from "@/v2/components/ui/SectionHeading";
import { ArticleCard } from "@/v2/components/cards/ArticleCard";
import { EquipmentCard } from "@/v2/components/cards/EquipmentCard";
import { PractitionerCard } from "@/v2/components/cards/PractitionerCard";
import { BrushCircle } from "@/v2/components/graphics/BrushCircle";
import { LeafBullet } from "@/v2/components/graphics/LeafBullet";
import { LeafWatermark } from "@/v2/components/graphics/LeafWatermark";
import { OrganicDivider } from "@/v2/components/graphics/OrganicDivider";
import { PolaroidFrame } from "@/v2/components/graphics/PolaroidFrame";
import { PageHero } from "@/v2/components/layout/PageHero";
import { Reveal } from "@/v2/motion/Reveal";
import { Stagger, StaggerItem } from "@/v2/motion/Stagger";
import { ParallaxImage } from "@/v2/motion/ParallaxImage";
import { TESTIMONIALS_ENABLED } from "@/v2/lib/features";
import { Testimonials } from "@/v2/components/ui/Testimonials";

export const metadata: Metadata = { title: "Design System Preview", robots: { index: false, follow: false } };

const faqs = [
  { question: "How do I arrange a consultation?", answer: "Message the clinic on WhatsApp to ask about availability and the next steps for an appointment." },
  { question: "Are all practitioner details confirmed?", answer: "Professional names and credentials are displayed only after confirmation by the clinic." },
  { question: "Can I ask about a specific service?", answer: "Yes. Service enquiries include the selected service in the WhatsApp conversation." },
];

export default function DesignSystemPage() {
  return <>
    <PageHero
      backgroundImage={siteImages.hero.main}
      headline="Design in quiet"
      accent="balance."
      subtext="A responsive component and motion preview for the new botanical identity."
      primaryCta={{ label: "Explore components", href: "#page-content" }}
      secondaryCta={{ label: "Return home", href: "/" }}
      stripText="Responsive components · Shared motion"
    />
    <section id="page-content" className="v2-section v2-content-start relative overflow-hidden">
      <LeafWatermark className="absolute -right-20 top-0 h-[34rem] w-[30rem] text-[var(--v2-emerald)] opacity-[.07]" />
      <div className="v2-shell-width relative">
        <SectionHeading eyebrow="Foundation" title="Warmth with" accent="clarity."><p>Warm ivory, botanical greens and restrained champagne gold. These tokens keep spacing, type, surfaces and motion consistent across every route.</p></SectionHeading>
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{[["Deep forest","--v2-forest-deep"],["Botanical green","--v2-emerald"],["Sage","--v2-sage"],["Warm ivory","--v2-ivory"],["Antique gold","--v2-antique-gold"],["Warm grey","--v2-warm-grey"],["Charcoal","--v2-charcoal"],["Cream","--v2-cream"]].map(([label, token])=><div key={token} className="flex items-center gap-3 rounded-2xl border border-[var(--v2-forest-08)] bg-[var(--v2-white)] p-3"><span className="h-12 w-12 rounded-xl border border-[var(--v2-forest-08)]" style={{background:`var(${token})`}}/><span><b className="block text-xs text-[var(--v2-forest-deep)]">{label}</b><code className="text-[9px] text-[var(--v2-warm-grey)]">{token}</code></span></div>)}</div>
        <div className="mt-8 flex flex-wrap gap-3"><PillLink href="/services">Explore services</PillLink><PillLink href="/about" tone="outline">Our approach</PillLink><WhatsAppButton label="Book a consultation"/></div>
      </div>
    </section>
    <OrganicDivider from="ivory" tone="sage" />
    <section className="v2-section v2-tint-band relative overflow-hidden">
      <div className="v2-shell-width grid items-center gap-12 lg:grid-cols-2">
        <Reveal><p className="v2-eyebrow">Motion primitives</p><h2 className="v2-display mt-3 text-4xl leading-none text-[var(--v2-forest-deep)] sm:text-6xl">Movement with <em className="text-[var(--v2-emerald)]">intention.</em></h2><Stagger className="mt-7 space-y-3">{["Reveal on scroll · 520ms", "Staggered content · 60ms delay", "Parallax image · subtle ±18px", "Brush ring draw · 750ms", "Route transition · smooth 280ms entry"].map((label)=><StaggerItem key={label} className="flex items-center gap-3 rounded-xl bg-[var(--v2-white)]/70 px-4 py-3 text-xs"><Check className="h-4 w-4 text-[var(--v2-emerald)]"/>{label}</StaggerItem>)}</Stagger><div className="mt-7 flex items-center gap-4"><BrushCircle size="sm" alt="Decorative botanical leaf placeholder"><LeafBullet className="h-10 w-10"/></BrushCircle><span className="text-xs leading-5 text-[var(--v2-text-body)]">Ring illustration draws itself on entry, with a fine gold accent stroke.</span></div></Reveal>
        <div className="grid grid-cols-2 items-center gap-5"><ParallaxImage src={siteImages.hero.secondary} alt="Botanical wellness still life" className="col-span-2 aspect-[1.4] rounded-[var(--v2-radius-frame)]"/><PolaroidFrame src="/images/gallery/clinic-entry.webp" alt="Clinic entrance photograph" caption="A warm welcome" tilt={-4} className="w-full"/><div className="px-3"><p className="v2-script">A little detail</p><p className="mt-2 text-xs leading-6 text-[var(--v2-text-body)]">Polaroid frames, organic linework and natural imagery support a quiet, editorial rhythm.</p></div></div>
      </div>
    </section>
    <OrganicDivider from="sage" tone="ivory" />
    <section className="v2-section"><div className="v2-shell-width"><SectionHeading eyebrow="Cards & carousel" title="Content made" accent="clear."/><div className="mt-9"><Carousel label="Article card"><ArticleCard article={articlesData[0]}/><ArticleCard article={articlesData[1]}/><ArticleCard article={articlesData[2]}/></Carousel></div><div className="mt-12 grid gap-6 lg:grid-cols-3"><EquipmentCard item={equipmentData[0]}/><PractitionerCard practitioner={practitioners[0]}/><div className="v2-card flex min-h-80 flex-col justify-between p-6"><div><p className="v2-eyebrow">List treatment</p><h3 className="v2-display mt-3 text-3xl text-[var(--v2-forest-deep)]">Simple details, thoughtfully shown.</h3></div><ul className="space-y-3 text-xs">{["Accessible touch targets", "Responsive image crop", "Verified details marked clearly"].map((x)=><li key={x} className="flex items-center gap-2"><LeafBullet/>{x}</li>)}</ul><MoveRight className="h-5 w-5 text-[var(--v2-antique-gold)]"/></div></div></div></section>
    <OrganicDivider from="ivory" tone="sage" />
    <section className="v2-section v2-tint-band"><div className="v2-shell-width grid gap-10 lg:grid-cols-2"><SectionHeading eyebrow="Answers & clarity" title="A calm place for" accent="questions."><p>Accordion interaction uses the same easing and motion durations as the rest of the interface.</p><span className="mt-5 inline-flex items-center gap-2 text-xs text-[var(--v2-forest)]"><CircleHelp className="h-4 w-4"/>Keyboard and screen-reader friendly controls</span></SectionHeading><Accordion items={faqs}/></div></section>
    <Testimonials items={[]} />
    <OrganicDivider from="sage" tone="forest" />
    <section className="v2-dark-band v2-section"><div className="v2-shell-width flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center"><div><p className="v2-script">Feature flag · testimonials</p><p className="mt-2 text-sm text-[var(--v2-text-on-dark)]">Current state: {TESTIMONIALS_ENABLED ? "enabled" : "off until verified reviews are supplied"}</p></div><WhatsAppButton label="Ask us a question"/></div></section>
    <OrganicDivider from="forest" tone="ivory" />
    <section className="v2-section"><div className="v2-shell-width"><SectionHeading eyebrow="Layout check" title="Responsive at" accent="every size." align="center"><p>Resize to 390px and 1280px to inspect the component rhythm, navigation and footer behavior.</p></SectionHeading><div className="relative mx-auto mt-8 aspect-[2.25] max-w-4xl overflow-hidden rounded-[var(--v2-radius-frame)]"><Image src={siteImages.hero.main} alt="Illustrative botanical wellness interior" fill sizes="(max-width: 768px) 100vw, 896px" unoptimized className="v2-image"/></div></div></section>
  </>;
}

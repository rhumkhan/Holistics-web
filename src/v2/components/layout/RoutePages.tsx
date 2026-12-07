import { Clock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site-config";
import { siteImages } from "@/config/site-images";
import { servicesData } from "@/data/services";
import { articlesData } from "@/data/articles";
import { equipmentData } from "@/data/equipment";
import { practitioners } from "@/data/doctors";
import { faqsData } from "@/data/faqs";
import { whatsappMessages } from "@/config/whatsapp";
import { PageHero } from "@/v2/components/layout/PageHero";
import { PolaroidFrame } from "@/v2/components/graphics/PolaroidFrame";
import { OrganicDivider } from "@/v2/components/graphics/OrganicDivider";
import { LeafWatermark } from "@/v2/components/graphics/LeafWatermark";
import { SectionHeading } from "@/v2/components/ui/SectionHeading";
import { Accordion } from "@/v2/components/ui/Accordion";
import { PillLink, WhatsAppButton } from "@/v2/components/ui/Pill";
import { ServiceCard } from "@/v2/components/cards/ServiceCard";
import { ArticleCard } from "@/v2/components/cards/ArticleCard";
import { EquipmentCard } from "@/v2/components/cards/EquipmentCard";
import { PractitionerCard } from "@/v2/components/cards/PractitionerCard";
import { FinalCTA } from "@/v2/components/layout/FinalCTA";
import { Reveal } from "@/v2/motion/Reveal";
import { Stagger, StaggerItem } from "@/v2/motion/Stagger";
import { ParallaxImage } from "@/v2/motion/ParallaxImage";
import { V2_STAGGER } from "@/v2/motion/tokens";

const mainFaqs = faqsData.map(({ question, answer }) => ({ question, answer }));

export function HomePageV2() {
  return <>
    <section className="v2-home-hero relative isolate min-h-[46rem] overflow-hidden bg-[var(--v2-forest-deep)] text-[var(--v2-ivory)] sm:min-h-[44rem] lg:min-h-[calc(100svh-2.4rem)]">
      <ParallaxImage src={siteImages.hero.main} alt="Illustrative botanical wellness interior with a mountain view" priority hero className="opacity-65" />
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--v2-forest-deep)]/90 via-[var(--v2-forest-deep)]/35 to-transparent" />
      <LeafWatermark className="absolute -bottom-28 right-0 h-[32rem] w-[27rem] text-[var(--v2-ivory)] opacity-[.12]" />
      <div className="v2-shell-width relative z-10 flex min-h-[inherit] flex-col justify-end pb-20 pt-44 sm:pb-24 lg:flex-row lg:items-center lg:justify-start lg:pb-28 lg:pt-40">
        <Stagger immediate className="max-w-3xl"><StaggerItem><p className="v2-eyebrow text-[var(--v2-champagne)]">Holistic Health Curative · Abbottabad</p></StaggerItem><StaggerItem><h1 className="v2-display mt-5 text-[clamp(3rem,8.5vw,7.4rem)] leading-[.83] text-[var(--v2-ivory)]">Where natural care meets <em className="text-[var(--v2-champagne)]">serene stillness.</em></h1></StaggerItem><StaggerItem><p className="mt-6 max-w-xl text-sm leading-7 text-[var(--v2-ivory)]/80 sm:text-base">A sanctuary for Homeopathy, Nutrition, Traditional Chinese Medicine and restorative therapies — centered around the whole individual.</p></StaggerItem><StaggerItem><div className="mt-8 flex flex-wrap gap-3"><WhatsAppButton message={whatsappMessages.appointment} label="Book a consultation"/><PillLink href="/services" tone="glass">Explore services</PillLink></div></StaggerItem><StaggerItem><div className="mt-12 flex flex-wrap gap-x-7 gap-y-3 border-t border-[var(--v2-ivory-25)] pt-5 text-[10px] uppercase tracking-[.14em] text-[var(--v2-ivory)]/75"><span>Homeopathy</span><span>Nutrition</span><span>Traditional Chinese Medicine</span><span>Therapy</span></div></StaggerItem></Stagger>
        <span className="mt-6 block text-[10px] uppercase tracking-[.2em] text-[var(--v2-ivory)]/80 drop-shadow-sm lg:absolute lg:bottom-16 lg:right-8 lg:mt-0">A considered path to wellbeing</span>
      </div>
    </section>

    <section className="v2-section v2-breathing-glow relative overflow-hidden">
      <LeafWatermark className="absolute -left-24 top-12 h-96 w-80 text-[var(--v2-emerald)] opacity-[.06]"/>
      <div className="v2-shell-width relative z-10 grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <SectionHeading eyebrow="Our philosophy" title="Care for the" accent="whole person."><p>Rooted in natural principles and delivered with professional care, we bring complementary disciplines together in a calm, personal setting.</p></SectionHeading>
          <PillLink href="/about" className="mt-6">Discover our approach</PillLink>
        </Reveal>
        <Reveal delay={V2_STAGGER} className="mx-auto grid w-full max-w-lg grid-cols-2 items-center gap-5">
          <PolaroidFrame src="/images/gallery/clinic-entry.webp" alt="The clinic entrance, shown in a warm natural grade" caption="A warm welcome" tilt={-4} className="col-span-2 w-[76%] justify-self-center"/>
          <div className="rounded-full border border-[var(--v2-antique-gold)]/55 p-4 text-center transition-colors duration-[var(--v2-motion-fast)] hover:border-[var(--v2-antique-gold)]"><span className="v2-display block text-3xl text-[var(--v2-forest)]">01</span><span className="v2-eyebrow">Listen</span></div>
          <div className="rounded-full border border-[var(--v2-antique-gold)]/55 p-4 text-center transition-colors duration-[var(--v2-motion-fast)] hover:border-[var(--v2-antique-gold)]"><span className="v2-display block text-3xl text-[var(--v2-forest)]">02</span><span className="v2-eyebrow">Personalize</span></div>
        </Reveal>
      </div>
    </section>

    <OrganicDivider from="ivory" tone="sage"/>
    <section className="v2-section v2-tint-band">
      <div className="v2-shell-width">
        <Reveal><SectionHeading eyebrow="Care pathways" title="Explore our" accent="services."/></Reveal>
        <Stagger className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{servicesData.filter(service=>service.isHomepageCore).map(service=><StaggerItem key={service.slug}><ServiceCard service={service}/></StaggerItem>)}</Stagger>
        <Reveal delay={V2_STAGGER} className="mt-8 text-center"><PillLink href="/services">View all disciplines</PillLink></Reveal>
      </div>
    </section>

    <OrganicDivider from="sage" tone="ivory"/>
    <section className="v2-section">
      <div className="v2-shell-width grid items-center gap-9 lg:grid-cols-2">
        <Reveal>
          <SectionHeading eyebrow="People & practice" title="Professional care, with" accent="personal attention."><p>Our partners are presented transparently. Names, portraits and credentials are held for confirmation before publication.</p></SectionHeading>
          <PillLink href="/doctors" className="mt-6">Meet the practitioners</PillLink>
        </Reveal>
        <Stagger className="grid gap-5 sm:grid-cols-2">{practitioners.map(person=><StaggerItem key={person.id}><PractitionerCard practitioner={person}/></StaggerItem>)}</Stagger>
      </div>
    </section>

    <OrganicDivider from="ivory" tone="sage"/>
    <section className="v2-section v2-tint-band">
      <div className="v2-shell-width">
        <Reveal><SectionHeading eyebrow="Clinic references" title="Tools for" accent="restful care."/></Reveal>
        <Stagger className="mt-8 grid gap-5 md:grid-cols-2">{equipmentData.filter(item=>item.featuredOnHome).map(item=><StaggerItem key={item.slug}><EquipmentCard item={item}/></StaggerItem>)}</Stagger>
        <Reveal delay={V2_STAGGER} className="mt-7 text-center"><PillLink href="/equipment">Explore equipment</PillLink></Reveal>
      </div>
    </section>

    <OrganicDivider from="sage" tone="ivory"/>
    <section className="v2-section">
      <div className="v2-shell-width">
        <Reveal className="flex flex-wrap items-end justify-between gap-5">
          <SectionHeading eyebrow="Health library" title="Small steps toward" accent="wellbeing."/>
          <PillLink href="/health-library" tone="outline">All articles</PillLink>
        </Reveal>
        <Stagger className="mt-8 grid gap-5 md:grid-cols-3">{articlesData.filter(article=>article.featuredOnHome).slice(0,3).map(article=><StaggerItem key={article.slug}><ArticleCard article={article}/></StaggerItem>)}</Stagger>
      </div>
    </section>

    <FinalCTA from="ivory" title="Begin with a conversation." />
  </>;
}

export function AboutPageV2(){return <><PageHero image={siteImages.hero.main} eyebrow="About Holistic Health Curative" title="Care, rooted in" accent="nature." description="A professional wellness centre bringing natural healing principles and personal care together in Abbottabad." breadcrumbs={[{label:"About"}]}/><section className="v2-section"><div className="v2-shell-width grid items-center gap-12 lg:grid-cols-2"><div><SectionHeading eyebrow="Our story" title="Whole-person care, with" accent="thoughtful intention."/><p className="mt-5 max-w-2xl text-sm leading-7 text-[var(--v2-charcoal)]/75">Holistic Health Curative is a Homeo, Nutrition, TCM, Beauty & Therapy Centre. The identity joins professional care with natural healing: a calm, composed and considered presence, guided by personal attention.</p><ul className="mt-6 space-y-4">{["Professional and trustworthy care", "Balance and a calm presence", "Natural and organic principles", "Personal care for the whole person"].map((x,i)=><li key={x} className="flex items-center gap-3 border-b border-[var(--v2-forest-08)] pb-3 text-sm"><span className="font-[var(--v2-font-editorial)] text-2xl text-[var(--v2-antique-gold)]">0{i+1}</span>{x}</li>)}</ul></div><PolaroidFrame src="/images/gallery/clinic-entry.webp" alt="The clinic entrance photograph, presented with a warm natural grade" caption="Holistic Health Curative" tilt={2}/></div></section><FinalCTA title="Start with a thoughtful conversation."/></>}

export function ServicesPageV2(){return <><PageHero image={siteImages.services.homeopathy} eyebrow="Care pathways" title="A considered range of" accent="disciplines." description="Explore our core pillars and complementary therapies. Current availability and suitability are confirmed directly with the clinic." breadcrumbs={[{label:"Services"}]}/><section className="v2-section"><div className="v2-shell-width"><div className="mb-8 flex flex-wrap items-end justify-between gap-4"><SectionHeading eyebrow="Our services" title="Natural care, shaped" accent="around you."/><span className="v2-display text-4xl text-[var(--v2-antique-gold)]">{String(servicesData.length).padStart(2,"0")}</span></div><Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{servicesData.map(service=><StaggerItem key={service.slug}><ServiceCard service={service}/></StaggerItem>)}</Stagger></div></section><FinalCTA title="Unsure where to begin?"/></>}

export function DoctorsPageV2(){return <><PageHero image={siteImages.services.therapy} eyebrow="Practitioners & stewardship" title="Care begins with" accent="listening." description="Meet the partners behind our whole-person approach. Identity and credentials remain clearly marked pending confirmation." breadcrumbs={[{label:"Our Doctors"}]}/><section className="v2-section"><div className="v2-shell-width"><div className="mb-8 flex gap-3 border-y border-[var(--v2-forest-08)] py-4 text-xs leading-6 text-[var(--v2-charcoal)]/75"><ShieldCheck className="mt-1 h-4 w-4 shrink-0 text-[var(--v2-emerald)]"/>Practitioner profiles use botanical initials until portrait and credential details are confirmed.</div><div className="grid gap-6 md:grid-cols-2">{practitioners.map(p=><PractitionerCard key={p.id} practitioner={p}/>)}</div></div></section></>}

export function EquipmentPageV2(){return <><PageHero image={equipmentData[0]?.image ?? siteImages.hero.secondary} eyebrow="Clinic references" title="Tools for a more" accent="restful visit." description="Equipment references are shown with matched images only. Ask the clinic to confirm availability before your visit." breadcrumbs={[{label:"Equipment"}]}/><section className="v2-dark-band py-5"><div className="v2-shell-width v2-dark-muted text-xs leading-6">Equipment details and scheduling are confirmed directly with Holistic Health Curative.</div></section><section className="v2-section"><div className="v2-shell-width grid gap-5 md:grid-cols-2 lg:grid-cols-3">{equipmentData.map(item=><EquipmentCard key={item.slug} item={item}/>)}</div></section></>}

export function FaqPageV2(){return <><PageHero image={siteImages.hero.secondary} eyebrow="Frequently asked questions" title="Answers with" accent="clarity." description="Find practical information about services, appointments, clinic details and equipment." breadcrumbs={[{label:"FAQs"}]}/><section className="v2-section"><div className="v2-shell-width grid gap-10 lg:grid-cols-[.7fr_1.3fr]"><SectionHeading eyebrow="Questions & answers" title="A little more" accent="clarity."/><Accordion items={mainFaqs} label="Holistic Health Curative frequently asked questions"/></div></section></>}

export function ContactPageV2(){const rows=[{Icon:MapPin,label:"Address",value:siteConfig.contact.address},{Icon:Phone,label:"Telephone",value:`${siteConfig.contact.phoneLandline} · ${siteConfig.contact.mobileNumbers.join(" · ")}`},{Icon:Mail,label:"Email",value:siteConfig.contact.email},{Icon:Clock,label:"Hours",value:siteConfig.contact.openingHours}];return <><PageHero image={siteImages.hero.secondary} eyebrow="Get in touch" title="Your next step starts" accent="with a hello." description="Ask about a service, availability or appointment. Our team will guide you personally." breadcrumbs={[{label:"Contact"}]}/><section className="v2-section"><div className="v2-shell-width grid gap-10 lg:grid-cols-2"><div><SectionHeading eyebrow="Contact HHC" title="We’re here to" accent="help."/><div className="mt-7 space-y-4">{rows.map(({Icon,label,value})=><div key={label} className="flex gap-4 border-b border-[var(--v2-forest-08)] pb-4"><Icon className="mt-1 h-5 w-5 text-[var(--v2-antique-gold)]"/><div><p className="v2-eyebrow">{label}</p><p className="mt-1 text-sm leading-6">{value}</p></div></div>)}</div><WhatsAppButton className="mt-7" label="Message the clinic" message={whatsappMessages.general}/></div><div className="v2-tint-band flex min-h-80 flex-col justify-between rounded-[var(--v2-radius-frame)] p-7 sm:p-9"><div><p className="v2-script">A calm first step</p><h2 className="v2-display mt-3 text-4xl text-[var(--v2-forest-deep)]">Tell us what you’d like to explore.</h2><p className="mt-4 max-w-md text-sm leading-7 text-[var(--v2-text-body)]">Appointments and service availability are coordinated directly through WhatsApp.</p></div><PillLink href={siteConfig.contact.googleMapsUrl} tone="outline" target="_blank" rel="noreferrer">View directions</PillLink></div></div></section></>}

export function HealthLibraryPageV2(){return <><PageHero image={articlesData[0]?.image ?? siteImages.hero.secondary} eyebrow="Wellness education" title="The holistic" accent="health library." description="Accessible educational guides across digestive health, mobility, nutrition, sleep and everyday wellbeing." breadcrumbs={[{label:"Health Library"}]}/><section className="v2-section"><div className="v2-shell-width"><div className="mb-8 flex items-end justify-between gap-4"><SectionHeading eyebrow="Explore the library" title="Ideas to support" accent="everyday wellbeing."/><span className="v2-display text-4xl text-[var(--v2-antique-gold)]">{String(articlesData.length).padStart(2,"0")}</span></div><Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{articlesData.map(article=><StaggerItem key={article.slug}><ArticleCard article={article}/></StaggerItem>)}</Stagger></div></section></>}

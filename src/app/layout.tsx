import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site-config";
import { siteImages } from "@/config/site-images";
import "@/v2/styles/tokens.css";
import "@/v2/styles/foundation.css";
import { MotionProvider } from "@/components/animations/MotionProvider";
import { Preloader } from "@/components/animations/Preloader";
import { ScrollProgressBar } from "@/components/animations/ScrollProgressBar";
import { BrandLogo, Navbar } from "@/v2/components/layout/Navbar";
import { SiteShell } from "@/v2/components/layout/SiteShell";
import { ScrollMotionProvider } from "@/v2/motion/ScrollMotionProvider";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#173704",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.brandName} | Homeopathy, Nutrition, TCM & Wellness in Abbottabad`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description:
    "Holistic Health Curative (HHC) in Abbottabad, Pakistan — Homeopathy, Nutrition, Traditional Chinese Medicine (TCM), Acupuncture, Beauty & Therapy Centre.",
  keywords: [
    "Holistic Health Curative",
    "HHC Abbottabad",
    "Homeopathy Abbottabad",
    "Traditional Chinese Medicine Abbottabad",
    "Acupuncture Abbottabad",
    "Holistic Wellness Centre Pakistan",
    "Nutrition & Therapy Abbottabad",
  ],
  openGraph: {
    type: "website",
    locale: "en_PK",
    siteName: siteConfig.brandName,
    title: `${siteConfig.brandName} — ${siteConfig.tagline}`,
    description:
      "Discover a holistic approach to wellness through personalized care, natural therapies and a commitment to your overall wellbeing in Abbottabad.",
    images: [
      {
        url: siteImages.hero.main,
        width: 1376,
        height: 768,
        alt: "Holistic Health Curative Sanctuary in Abbottabad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.brandName} — ${siteConfig.tagline}`,
    description:
      "Homeopathy, Nutrition, Traditional Chinese Medicine (TCM), Beauty & Therapy Centre in Abbottabad, Pakistan.",
    images: [siteImages.hero.main],
  },
  icons: {
    icon: siteImages.logo,
    apple: siteImages.logo,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: siteConfig.brandName,
    description: siteConfig.subtitle,
    url: siteConfig.siteUrl,
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phoneLandline,
    address: {
      "@type": "PostalAddress",
      streetAddress: "PMA Kakul Road, Lane No. 1, House No. 17",
      addressLocality: "Abbottabad",
      addressCountry: "PK",
    },
  };

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-transparent font-sans antialiased selection:bg-botanical selection:text-clean-white">
        <noscript>
          <style>{`.v2-motion-reveal,.v2-motion-stagger-item,.will-change-transform,.v2-page-transition,.v2-announcement{opacity:1!important;transform:none!important;clip-path:none!important}.v2-route-wipe{display:none!important}`}</style>
        </noscript>
        <ScrollMotionProvider>
          <BrandLogo />
          <Navbar />
          <MotionProvider>
            <ScrollProgressBar />
            <SiteShell>{children}</SiteShell>
            <Preloader />
          </MotionProvider>
        </ScrollMotionProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}

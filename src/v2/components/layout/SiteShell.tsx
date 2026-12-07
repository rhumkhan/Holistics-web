"use client";

import type { ReactNode } from "react";
import { Footer } from "@/v2/components/layout/Footer";
import { FloatingWhatsApp } from "@/v2/components/layout/FloatingWhatsApp";
import { PageTransition } from "@/v2/motion/PageTransition";
import { AnnouncementBar } from "@/v2/components/layout/AnnouncementBar";

export function SiteShell({ children }: { children: ReactNode }) {
  return <div className="v2-site min-h-screen">
    <div className="v2-announcement-slot"><AnnouncementBar/></div>
    <main className="relative z-10 min-h-[55vh]"><PageTransition>{children}</PageTransition></main>
    <Footer/>
    <FloatingWhatsApp/>
  </div>;
}

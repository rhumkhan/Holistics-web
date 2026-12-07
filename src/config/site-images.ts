export const siteImages = {
  logo: "/images/logo/hhc-logo.png",
  hero: {
    main: "/images/hero/hero-main.jpg",
    secondary: "/images/hero/hero-secondary.jpg",
  },
  clinic: {
    reception: "/images/clinic/reception.jpg",
    interior: "/images/clinic/interior.jpg",
    entry: "/images/clinic/clinic-entry.jpeg",
  },
  doctors: {
    partnerOne: "/images/doctors/partner-one.jpg",
    partnerTwo: "/images/doctors/partner-two.jpg",
  },
  services: {
    homeopathy: "/images/services/homeopathy.jpg",
    nutrition: "/images/services/nutrition.jpg",
    tcm: "/images/services/tcm.jpg",
    acupuncture: "/images/services/acupuncture.jpg",
    beauty: "/images/services/beauty.jpg",
    therapy: "/images/services/therapy.jpg",
    chiropractic: "/images/clinic/interior.jpg",
    herbalRemedies: "/images/hero/hero-secondary.jpg",
    massageTherapy: "/images/equipment/massage-bed.jpg",
    footReflexology: "/images/services/acupuncture.jpg",
    colonHydrotherapy: "/images/services/nutrition.jpg",
    reiki: "/images/services/therapy.jpg",
    guidedMeditation: "/images/wellness/mental-wellbeing.jpg",
    facials: "/images/services/beauty.jpg",
    personalTraining: "/images/wellness/mobility.jpg",
  },
  equipment: {
    massageBed: "/images/equipment/massage-bed.jpg",
    massageChair: "/images/equipment/massage-chair.jpg",
    footPulse: "/images/equipment/probes-therapy.jpg",
    epmMassager: "/images/equipment/probes-therapy.jpg",
    energyProbe: "/images/equipment/probes-therapy.jpg",
    facialRfProbe: "/images/equipment/facial-rf.jpg",
    coolingFreezeProbe: "/images/equipment/facial-rf.jpg",
    quantumAnalyzer: "/images/equipment/analyzer-suite.jpg",
  },
  wellness: {
    digestive: "/images/wellness/digestive.jpg",
    mobility: "/images/wellness/mobility.jpg",
    general: "/images/hero/hero-secondary.jpg",
    nutrition: "/images/services/nutrition.jpg",
    mental: "/images/wellness/mental-wellbeing.jpg",
    lifestyle: "/images/clinic/interior.jpg",
  },
  backgrounds: {
    botanical: "/images/backgrounds/botanical-canopy.jpg",
    globalBotanical: "/images/backgrounds/global-botanical.jpg",
  },
  placeholders: {
    default: "/images/placeholders/fallback-botanical.jpg",
    portrait: "/images/doctors/partner-one.jpg",
  },
} as const;

export type SiteImageKey = typeof siteImages;

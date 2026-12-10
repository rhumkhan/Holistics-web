import { siteImages } from "@/config/site-images";

export interface EquipmentItem {
  slug: string;
  name: string;
  category: string;
  availabilityNote: string;
  summary: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  featuredOnHome: boolean;
}

export const equipmentData: EquipmentItem[] = [
  {
    slug: "jade-stone-massage-bed",
    name: "Jade Stone Massage Bed",
    category: "Thermal & Structural Relaxation",
    availabilityNote: "Reference facility — active availability subject to client confirmation",
    summary:
      "Warm jade-roller sanctuary bed designed to support deep spinal relaxation, soothing warmth, and unhurried muscular comfort.",
    description:
      "Mentioned in clinic equipment references, the Jade Stone Massage Bed pairs gentle thermal warmth with contoured rolling massage pathways along the back to promote deep physical ease during restorative sessions.",
    highlights: [
      "Gentle thermal warmth paired with contoured back relaxation",
      "Quiet, temperature-balanced wellness suite environment",
      "Active scheduling and suitability verified by clinic staff",
    ],
    image: siteImages.equipment.massageBed,
    imageAlt:
      "Luxury Jade Stone Massage Bed inside a calm ivory and olive-wood treatment suite",
    featuredOnHome: true,
  },
  {
    slug: "massage-chair",
    name: "Therapeutic Massage Chair",
    category: "Full-Body Relaxation",
    availabilityNote: "Reference facility — active availability subject to client confirmation",
    summary:
      "Ergonomic full-body relaxation chair offering rhythmic compression and gentle tension release for shoulders, back, and calves.",
    description:
      "Designed for seated comfort, the therapeutic massage chair provides quiet, accessible relaxation sessions for visitors seeking tension relief without a full-table session.",
    highlights: [
      "Targeted neck, shoulder, lumbar, and lower-limb comfort",
      "Calm ambient setting designed for unhurried rest",
      "Availability confirmed upon WhatsApp enquiry",
    ],
    image: siteImages.equipment.massageChair,
    imageAlt:
      "Minimalist luxury wellness massage chair in a warm cream sanctuary room",
    featuredOnHome: true,
  },
  {
    slug: "foot-pulse-massager",
    name: "Foot Pulse Massager",
    category: "Lower-Limb & Reflexology Support",
    availabilityNote: "Reference facility — active availability subject to client confirmation",
    summary:
      "Targeted foot and lower-leg relaxation unit supporting gentle circulation comfort and restful reflexology care.",
    description:
      "Used alongside grounding foot care routines, the Foot Pulse Massager focuses on relieving everyday fatigue in the feet and lower legs.",
    highlights: [
      "Focused relaxation for tired feet and calves",
      "Pairs naturally with grounding reflexology sessions",
      "Active availability verified before visit",
    ],
    image: siteImages.equipment.footPulse,
    imageAlt: "Precision wellness therapy probes and foot care instruments on travertine stone",
    featuredOnHome: false,
  },
  {
    slug: "epm-massager",
    name: "EPM Massager",
    category: "Localized Therapy Support",
    availabilityNote: "Reference facility — active availability subject to client confirmation",
    summary:
      "Specialized rhythmic stimulation device referenced in clinic therapy records for targeted muscular comfort.",
    description:
      "The EPM Massager is referenced in HHC's therapy equipment inventory as a localized comfort tool; exact model parameters and active clinical availability are confirmed directly by practitioners.",
    highlights: [
      "Targeted localized comfort application",
      "Administered solely following clinic consultation",
      "Exact status confirmed via WhatsApp",
    ],
    image: siteImages.equipment.epmMassager,
    imageAlt: "Modern wellness therapy handpieces arranged in a serene holistic suite",
    featuredOnHome: false,
  },
  {
    slug: "energy-probe",
    name: "Energy Probe",
    category: "Meridian & Point Care",
    availabilityNote: "Reference facility — active availability subject to client confirmation",
    summary:
      "Precision point-contact instrument referenced alongside meridian and gentle holistic therapy sessions.",
    description:
      "Referenced within HHC's complementary equipment documentation for non-invasive point-focused care. Practitioners confirm appropriate usage and current availability during consultation.",
    highlights: [
      "Non-invasive precision point-focus instrument",
      "Integrated into gentle meridian-inspired protocols",
      "Active use confirmed on consultation",
    ],
    image: siteImages.equipment.energyProbe,
    imageAlt: "Refined precision wellness probe on warm wood and natural linen",
    featuredOnHome: false,
  },
  {
    slug: "facial-rf-probe",
    name: "Facial RF Probe",
    category: "Aesthetic & Skin Rituals",
    availabilityNote: "Reference facility — active availability subject to client confirmation",
    summary:
      "Gentle radio-frequency aesthetic probe referenced for non-invasive facial toning and skin vitality rituals.",
    description:
      "Included in HHC's beauty and therapy references, the Facial RF Probe is paired with calming skincare rituals to support gentle warmth and refreshed skin tone without surgical downtime.",
    highlights: [
      "Non-invasive aesthetic comfort ritual",
      "Paired with soothing botanical skincare prep",
      "Active availability confirmed via WhatsApp",
    ],
    image: siteImages.equipment.facialRfProbe,
    imageAlt: "Aesthetic facial RF and cooling probes in a luxury skincare room",
    featuredOnHome: false,
  },
  {
    slug: "cooling-freeze-probe",
    name: "Cooling Freeze Probe",
    category: "Soothing Facial Recovery",
    availabilityNote: "Reference facility — active availability subject to client confirmation",
    summary:
      "Calming cryo-cooling aesthetic handpiece referenced for soothing skin comfort and finishing facial treatments.",
    description:
      "Designed to gently cool and calm the skin surface during beauty and therapy rituals, helping visitors leave feeling refreshed and balanced.",
    highlights: [
      "Soothing temperature-controlled skin comfort",
      "Pairs smoothly after warming facial rituals",
      "Availability verified directly by the clinic",
    ],
    image: siteImages.equipment.coolingFreezeProbe,
    imageAlt: "Luxury cooling aesthetic facial handpiece in warm ivory clinic light",
    featuredOnHome: false,
  },
  {
    slug: "quantum-resonance-magnetic-body-analyzer",
    name: "Quantum Resonance Magnetic Body Analyzer",
    category: "Wellness Screening Reference",
    availabilityNote: "Reference facility — active availability & clinical scope pending confirmation",
    summary:
      "Non-invasive wellness overview instrument listed in clinic reference materials; intended strictly as a supplementary discussion aid where confirmed active.",
    description:
      "Referenced in HHC's clinic documentation, this wellness screening unit is positioned strictly as an observational wellness conversation aid rather than a substitute for accredited laboratory diagnostics or medical diagnosis.",
    highlights: [
      "Non-invasive supplementary wellness discussion tool",
      "Never presented as a standalone diagnostic substitute",
      "Active availability and scope verified via clinic enquiry",
    ],
    image: siteImages.equipment.quantumAnalyzer,
    imageAlt: "Clean modern wellness consultation desk and observational analyzer unit",
    featuredOnHome: false,
  },
];

export const featuredHomeEquipment = equipmentData.filter((e) => e.featuredOnHome);


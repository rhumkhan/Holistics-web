export interface NavLinkItem {
  label: string;
  href: string;
}

export const siteConfig = {
  brandName: "Holistic Health Curative",
  shortName: "HHC",
  tagline: "Healthcare, rooted in nature.",
  subtitle:
    "Homeopathy, Nutrition, Traditional Chinese Medicine (TCM), Beauty & Therapy Centre",
  siteUrl: "https://holistichealthcurative.pk", // Placeholder domain pending client confirmation
  established: {
    year: "2012",
    city: "Abbottabad",
    confirmationNote: "Year & clinic archive details subject to client confirmation",
  },
  contact: {
    address: "PMA Kakul Road, Lane No. 1, House No. 17, Abbottabad, Pakistan",
    addressConfirmationNote: "Clinic address pending final client confirmation",
    phoneLandline: "0992-635606",
    mobileNumbers: ["0321-9986707", "0313-9986707"],
    mobileClarification:
      "Message either clinic number directly on WhatsApp.",
    email: "gulromangul@gmail.com",
    openingHours: "Confirmed clinic hours pending client verification — please enquire via WhatsApp.",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=PMA+Kakul+Road+Lane+1+House+17+Abbottabad+Pakistan",
    googleMapsEmbedQuery:
      "https://maps.google.com/maps?q=PMA%20Kakul%20Road%20Abbottabad%20Pakistan&t=&z=14&ie=UTF8&iwloc=&output=embed",
  },
  social: [
    {
      label: "Instagram",
      href: "#whatsapp-enquire",
      handle: "Pending verified clinic handle",
    },
    {
      label: "Facebook",
      href: "#whatsapp-enquire",
      handle: "Pending verified clinic page",
    },
  ],
  navigation: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Our Doctors", href: "/doctors" },
    { label: "Health Library", href: "/health-library" },
    { label: "Equipment", href: "/equipment" },
    { label: "FAQs", href: "/faqs" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavLinkItem[],
  legalNote:
    "Educational wellness information provided on this site does not constitute medical advice, diagnosis, prescription, or a guarantee of clinical outcomes. All active services, equipment availability, practitioner credentials, and opening hours are subject to clinic confirmation.",
};


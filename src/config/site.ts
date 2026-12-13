const links = {
  home: { label: "Home", href: "/" },
  about: { label: "About", href: "/about" },
  services: { label: "Services", href: "/services" },
  clinics: { label: "Clinics", href: "/clinics" },
  locations: { label: "Areas We Serve", href: "/locations" },
  professionals: { label: "Professionals", href: "/professionals" },
  consultation: { label: "Online Consultation", href: "/online-consultation" },
  contact: { label: "Contact", href: "/contact" },
  resources: { label: "Health and Wellness Resources", href: "/resources" },
  // The header's short label for the resources section (blog, events and the resources overview).
  resourcesMenu: { label: "Resources", href: "/resources" },
  blog: { label: "Patient Education Blog", href: "/blogs" },
  events: { label: "Events", href: "/events" },
  appointment: { label: "Book Appointment", href: "/book-appointment" },
  faqs: { label: "FAQs", href: "/faqs" },
  privacy: { label: "Privacy Policy", href: "/privacy-policy" },
  terms: { label: "Terms and Conditions", href: "/terms-and-conditions" },
} as const;

export const serviceLinks = [
  { label: "Physiotherapy", href: "/services/physiotherapy" },
  { label: "Occupational Therapy", href: "/services/occupational-therapy" },
  { label: "Speech and Language Therapy", href: "/services/speech-and-language-therapy" },
  { label: "Nutrition and Dietetics", href: "/services/nutrition-and-dietetics" },
  { label: "Home Nursing", href: "/services/home-nursing" },
  { label: "Elder Care", href: "/services/elder-care" },
] as const;

// The website speaks for the company; individual clinics live in src/data/clinics.ts.
export const siteConfig = {
  /** The global website brand. */
  name: "Medivue International",
  /** The legal company name, for copyright, legal pages and structured data. */
  company: "Medivue International Rehab Centre Pvt. Ltd.",
  /** The general display name of Medivue clinics; each clinic adds its place, e.g. "Medivue Physiotherapy – Pallickal". */
  clinicBrand: "Medivue Physiotherapy",
  description: "Your Partner in Recovery. Your Partner in Life.",
  phone: "+91 77365 00313",
  phoneHref: "tel:+917736500313",
  managedBy: "Medivue International Rehab Centre Pvt. Ltd., India",
  contact: {
    email: null as string | null,
    whatsappUrl: null as string | null,
  },
  social: {
    // The official Instagram profile, confirmed by Medivue on 13 December 2026.
    instagram: "https://www.instagram.com/medivu.e/" as string | null,
    facebook: null as string | null,
    linkedin: null as string | null,
  },
  navigation: {
    links: [
      links.home,
      links.about,
      links.services,
      links.clinics,
      links.professionals,
      links.consultation,
      links.resourcesMenu,
      links.contact,
    ],
    /** The Resources menu in the header, in order. */
    resourceLinks: [
      { ...links.blog, description: "Articles on movement, recovery and healthy living" },
      { ...links.events, description: "Workshops, awareness programmes and community events" },
      { label: "All resources", href: links.resources.href, description: "Health and wellness topics from the Medivue team" },
    ],
    appointment: links.appointment,
  },
  footer: {
    companyLinks: [links.about, links.professionals, links.events],
    serviceLinks,
    quickLinks: [
      links.clinics,
      links.locations,
      links.consultation,
      links.appointment,
      links.resources,
      links.blog,
      links.faqs,
      links.contact,
    ],
    legalLinks: [links.privacy, links.terms],
  },
} as const;

export type SiteLink = { label: string; href: string };

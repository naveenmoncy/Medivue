const links = {
  home: { label: "Home", href: "/" },
  about: { label: "About", href: "/about" },
  services: { label: "Services", href: "/services" },
  clinics: { label: "Clinics", href: "/clinics" },
  professionals: { label: "Professionals", href: "/professionals" },
  consultation: { label: "Online Consultation", href: "/online-consultation" },
  contact: { label: "Contact", href: "/contact" },
  resources: { label: "Health and Wellness Resources", href: "/resources" },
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
  name: "Medivue",
  company: "Medivue International Rehab Centre",
  description: "Your Partner in Recovery. Your Partner in Life.",
  phone: "+91 77365 00313",
  phoneHref: "tel:+917736500313",
  managedBy: "Medivue International Rehab Centre Pvt. Ltd., India",
  contact: {
    email: null as string | null,
    whatsappUrl: null as string | null,
  },
  social: {
    instagram: null as string | null,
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
      links.contact,
    ],
    appointment: links.appointment,
  },
  footer: {
    companyLinks: [links.about, links.professionals],
    serviceLinks,
    quickLinks: [
      links.clinics,
      links.consultation,
      links.appointment,
      links.resources,
      links.faqs,
      links.contact,
    ],
    legalLinks: [links.privacy, links.terms],
  },
} as const;

export type SiteLink = { label: string; href: string };

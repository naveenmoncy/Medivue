import { siteImages } from "@/data/images";

export const brandMessaging = {
  tagline: "Your Partner in Recovery. Your Partner in Life.",
  secondaryTagline: "Every Step Back to Life.",
  positioning: "Restoring Movement. Rebuilding Strength. Empowering Independence.",
  introduction:
    "At Medivue, we go beyond treatment. Our personalised, multidisciplinary approach to physiotherapy and rehabilitation helps individuals regain their independence, rebuild their confidence and return to everyday life.",
  promise: "We walk beside every patient until they are ready to walk confidently on their own.",
} as const;

export const medivueApproach = [
  { title: "Complete Recovery", description: "Looking beyond symptoms to support long-term physical and functional well-being." },
  { title: "Human-Centred Care", description: "Personalised care built around your individual needs, abilities and goals." },
  { title: "Multidisciplinary Excellence", description: "An integrated approach to physiotherapy, rehabilitation and wellness." },
  { title: "Independence First", description: "Empowering individuals to live confidently, actively and independently." },
] as const;

export const servicePillars = [
  {
    slug: "womens-health-wellness",
    title: "Women’s Health & Wellness",
    image: siteImages.womensHealth.src,
    alt: siteImages.womensHealth.alt,
    description: "",
    programs: ["PCOS & Metabolic Health", "Pelvic Health & Rehabilitation", "Pregnancy & Postnatal Care", "Menopause & Healthy Ageing"],
  },
  {
    slug: "medical-weight-management-fitness",
    title: "Medical Weight Management & Fitness",
    image: siteImages.nutrition.src,
    alt: siteImages.nutrition.alt,
    description: "",
    programs: ["Medical Weight Management & Fitness", "Sustainable Weight Loss & Management", "Personalised Fitness Programmes", "Strength & Conditioning", "Functional Fitness", "Mobility & Flexibility"],
  },
  {
    slug: "specialised-physiotherapy-rehabilitation",
    title: "Specialised Physiotherapy & Rehabilitation",
    image: siteImages.sportsRehabilitation.src,
    alt: siteImages.sportsRehabilitation.alt,
    description: "",
    programs: ["Neurological Physiotherapy & Rehabilitation", "Sports Physiotherapy & Performance Rehabilitation", "Orthopaedic & Musculoskeletal Physiotherapy"],
  },
  {
    slug: "lifestyle-rehabilitation",
    title: "Lifestyle Rehabilitation",
    image: siteImages.activeRehabilitation.src,
    alt: siteImages.activeRehabilitation.alt,
    description: "A structured journey towards sustainable health, improved fitness and an active, independent life.",
    programs: [],
  },
] as const;

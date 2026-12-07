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

// Programme copy as printed on the Medivue inauguration services sheet.
export const programmeGroups = {
  womensHealth: {
    title: "Women’s Health & Wellness",
    strapline: "Every woman. Every stage. Every step.",
    programmes: [
      { title: "Medical Weight Management & Fitness", description: "Structured programmes for sustainable weight loss, fitness, strength and long-term well-being." },
      { title: "PCOS & Metabolic Health", description: "Personalised exercise and lifestyle support for metabolic health and weight management." },
      { title: "Pelvic Health & Rehabilitation", description: "Specialised care for pelvic floor function, core stability, comfort and confidence." },
      { title: "Pregnancy & Postnatal Care", description: "Support through pregnancy, childbirth recovery and the return to an active lifestyle." },
      { title: "Menopause & Healthy Ageing", description: "Muscle strength, bone health, mobility and balance through every stage of ageing." },
    ],
  },
  rehabilitation: {
    title: "Fitness & Specialised Rehabilitation",
    strapline: "Beyond recovery. Towards better living.",
    programmes: [
      { title: "Neurological Physiotherapy & Rehabilitation", description: "Regaining movement, balance, coordination and functional independence." },
      { title: "Orthopaedic & Musculoskeletal Physiotherapy", description: "Pain management, restoring mobility and rebuilding strength for everyday function." },
      { title: "Sports Physiotherapy & Performance Rehabilitation", description: "Injury recovery, restored performance and a safe return to sport." },
      { title: "Weight Management, Fitness & Lifestyle Rehabilitation", description: "A structured journey to sustainable health, fitness and an active, independent life." },
    ],
  },
  closingLine: "Recovery is not just about getting better. It is about getting back to life.",
} as const;

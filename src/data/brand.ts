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
    image: siteImages.prenatalExerciseWide.src,
    alt: siteImages.prenatalExerciseWide.alt,
    description: "Every woman, every stage, every step: specialist programmes for metabolic health, pelvic health, pregnancy, postnatal recovery and healthy ageing.",
    programs: ["PCOS & Metabolic Health", "Pelvic Health & Rehabilitation", "Pregnancy & Postnatal Care", "Menopause & Healthy Ageing"],
  },
  {
    slug: "medical-weight-management-fitness",
    title: "Medical Weight Management & Fitness",
    image: siteImages.nutritionist.src,
    alt: siteImages.nutritionist.alt,
    description: "Structured, medically guided programmes for sustainable weight loss, strength, mobility and lifelong fitness.",
    programs: ["Medical Weight Management & Fitness", "Sustainable Weight Loss & Management", "Personalised Fitness Programmes", "Strength & Conditioning", "Functional Fitness", "Mobility & Flexibility"],
  },
  {
    slug: "specialised-physiotherapy-rehabilitation",
    title: "Specialised Physiotherapy & Rehabilitation",
    image: siteImages.sportsRehabilitation.src,
    alt: siteImages.sportsRehabilitation.alt,
    description: "Neurological, orthopaedic and sports physiotherapy that restores movement, confidence and performance.",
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

export type FocusAreaId = "orthopaedic" | "neurological" | "womens-health" | "fitness";

interface FocusAreaImage {
  src: string;
  alt: string;
  objectPosition?: string;
}

export interface FocusArea {
  id: FocusAreaId;
  /** Official programme-family name: the card eyebrow and the clinic page heading. */
  name: string;
  /** Short label for the homepage banner links. */
  shortLabel: string;
  /** Storytelling heading on the homepage card; also the strapline on a clinic page. */
  heading: string;
  summary: string;
  /** Plain labels, not links; they describe the area, not services confirmed at a clinic. */
  labels: readonly string[];
  /** Where "Explore this area" leads: the matching section of /services. */
  href: string;
  image: FocusAreaImage;
  /** Used on a clinic page when this area is the clinic's primary focus. */
  clinic: {
    focusSentence: string;
    /** Shown when the clinic has no confirmed programmes in this area yet. */
    programmesFallback: string;
    /** Optional wide photo for the clinic page; falls back to `image`. */
    image?: FocusAreaImage;
  };
}

// The four areas of care on the homepage. They summarise Medivue's programmes for visitors;
// the six service categories on /services stay as they are.
export const focusAreas: readonly FocusArea[] = [
  {
    id: "orthopaedic",
    name: "Orthopaedic & Musculoskeletal Physiotherapy",
    shortLabel: "Orthopaedic & MSK",
    heading: "Move comfortably again.",
    summary: "Support for joint, muscle and movement-related concerns, helping people work towards better mobility and everyday function.",
    labels: ["Back & Neck", "Shoulder", "Knee & Leg", "Sports Rehabilitation"],
    href: "/services#specialised-physiotherapy-rehabilitation",
    image: siteImages.areaOrthopaedic,
    clinic: {
      focusSentence: "Orthopaedic and musculoskeletal care is this clinic’s main focus, alongside the other services available here.",
      programmesFallback: "Ask the clinic which orthopaedic and musculoskeletal programmes are currently available.",
    },
  },
  {
    id: "neurological",
    name: "Neurological Physiotherapy & Rehabilitation",
    shortLabel: "Neurological Rehabilitation",
    heading: "Every step towards independence.",
    summary: "Rehabilitation focused on movement, balance, coordination and everyday functional independence.",
    labels: ["Movement", "Balance", "Coordination", "Functional Independence"],
    href: "/services#specialised-physiotherapy-rehabilitation",
    image: siteImages.areaNeurological,
    clinic: {
      focusSentence: "Neurological rehabilitation is this clinic’s main focus, alongside the other services available here.",
      programmesFallback: "Ask the clinic which neurological rehabilitation programmes are currently available.",
    },
  },
  {
    id: "womens-health",
    name: "Women’s Health & Wellness",
    shortLabel: "Women’s Health",
    heading: "Every woman. Every stage. Every step.",
    summary: "Personalised support across pelvic health, pregnancy, postnatal care and women’s wellbeing.",
    labels: ["Pelvic Health", "Pregnancy & Postnatal", "PCOS & Metabolic Health", "Menopause & Healthy Ageing"],
    href: "/services#womens-health-wellness",
    image: siteImages.areaWomensHealth,
    clinic: {
      focusSentence: "Women’s health and wellbeing is this clinic’s main focus, alongside the other services available here.",
      programmesFallback: "Ask the clinic which women’s health programmes are currently available.",
      image: siteImages.womensHealthAssessment,
    },
  },
  {
    id: "fitness",
    name: "Fitness, Strength & Conditioning",
    shortLabel: "Fitness & Strength",
    heading: "Build strength for everyday life.",
    summary: "Develop strength, improve mobility and build sustainable fitness through guided programmes.",
    labels: ["Strength & Conditioning", "Functional Fitness", "Mobility & Flexibility", "Weight Management"],
    href: "/services#medical-weight-management-fitness",
    image: siteImages.areaFitness,
    clinic: {
      focusSentence: "Fitness, strength and conditioning is this clinic’s main focus, alongside the other services available here.",
      programmesFallback: "Ask the clinic which fitness and strength programmes are currently available.",
    },
  },
];

/** The anchor id of an area's homepage card, e.g. "area-womens-health". */
export function focusAreaAnchor(id: FocusAreaId) {
  return `area-${id}`;
}

export function getFocusArea(id: FocusAreaId) {
  return focusAreas.find((area) => area.id === id);
}

// Patient-facing copy adapted from the Medivue Malayalam brochure (v4).
export const brochureStories = {
  heading: "Pain is not something you have to live with.",
  coverLine: "A day without pain.",
  question: "Is this your story?",
  intro:
    "Work, home, children, everyone else’s needs, and somewhere in between a pain you have learned to ignore. Back pain, leg cramps, a stiff shoulder: none of it is simply “age”, and none of it has to stay.",
  stories: [
    { title: "First thing in the morning", description: "A sharp heel pain the moment your foot touches the floor, and a back that takes time to straighten." },
    { title: "After a long day in the kitchen", description: "Legs that ache from standing, and a lower back that feels as if it might give way." },
    { title: "Reaching, lifting, combing your hair", description: "An arm that will not lift fully, and a shoulder pain that creeps up into the neck." },
    { title: "Lying down at night", description: "Legs that ache so much that sleep will not come, and still you tell yourself it will pass." },
  ],
  quote: "“It’s nothing, it will pass.” How long have you been saying that?",
  closingTitle: "What we want you to know",
  closing: "You do not have to keep enduring it. There is help, and Medivue is with you every step of the way.",
  cta: "Don’t put it off any longer.",
  concernsTitle: "Whatever the pain, there is a way forward.",
  concernsStrapline: "For women, for men, for every age.",
  concernsLead: "Do any of these sound familiar?",
  concerns: [
    "Neck pain, headaches",
    "Back pain, pain radiating into the leg",
    "Knee pain, difficulty climbing stairs",
    "Heel pain",
    "Shoulder pain, difficulty lifting the arm",
    "Leg cramps, leg pain",
    "Numbness in the hands or legs",
    "Weight gain, tiredness",
  ],
  footerLine: "Because your health matters that much.",
  oneCall: "Just one phone call:",
  entryPoints: [
    { label: "Women’s Health", href: "/services#womens-health-wellness" },
    { label: "Neck, Back & Shoulder Pain", href: "/services#specialised-physiotherapy-rehabilitation" },
    { label: "Knee & Leg Pain", href: "/services#specialised-physiotherapy-rehabilitation" },
    { label: "Weight Loss & Fitness", href: "/services#medical-weight-management-fitness" },
  ],
} as const;

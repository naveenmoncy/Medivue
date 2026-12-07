export const siteImages = {
  // Illustrative visuals taken from the Medivue inauguration sheet and brand guide (not real staff or patients).
  brandWellnessStretch: {
    src: "/images/brand/womens-wellness-stretch-illustrative.jpg",
    alt: "A woman stretching in a bright wellness studio beside healthy food and light weights",
  },
  brandHealthyAgeing: {
    src: "/images/brand/healthy-ageing-wellness-illustrative.jpg",
    alt: "A smiling woman resting after exercise in a bright room",
  },
  brandPregnancyCare: {
    src: "/images/brand/pregnancy-postnatal-care-illustrative.jpg",
    alt: "A pregnant woman sitting calmly on an exercise mat, with an inset of a mother holding her baby",
  },
  brandResistanceRehab: {
    src: "/images/brand/resistance-band-rehab-illustrative.jpg",
    alt: "A therapist in blue scrubs guiding a resistance band exercise",
  },
  brandSportsRehab: {
    src: "/images/brand/sports-knee-rehab-illustrative.jpg",
    alt: "A therapist in blue scrubs assessing an athlete's knee",
  },
  brandScrubsRehab: {
    src: "/images/brand/physiotherapy-rehab-scrubs-illustrative.jpg",
    alt: "A physiotherapist in blue scrubs guiding a man through a seated dumbbell exercise",
  },
  homepageHero: {
    src: "/images/homepage/guided-rehabilitation.jpg",
    alt: "Two women practising a guided mobility stretch in a bright room",
    objectPosition: "center 46%",
  },
  about: {
    src: "/images/about/patient-centred-consultation.jpg",
    alt: "A healthcare professional speaking with a woman during a consultation",
  },
  womensHealth: {
    src: "/images/womens-health/health-consultation.jpg",
    alt: "A woman speaking with a healthcare professional during a consultation",
  },
  pregnancyMovement: {
    src: "/images/womens-health/pregnancy-movement.jpg",
    alt: "A pregnant woman practising a gentle seated movement exercise",
  },
  nutrition: {
    src: "/images/weight-management/nutrition-consultation.jpg",
    alt: "A nutrition professional discussing food choices with a client in a bright kitchen",
  },
  fitness: {
    src: "/images/weight-management/guided-functional-fitness.jpg",
    alt: "A trainer guiding a client through a functional fitness exercise",
  },
  sportsRehabilitation: {
    src: "/images/rehabilitation/sports-physiotherapy.jpg",
    alt: "A sports therapist assisting an athlete on a football field",
  },
  orthopaedicRehabilitation: {
    src: "/images/rehabilitation/orthopaedic-mobility.jpg",
    alt: "A therapist applying kinesiology tape to a person's knee",
  },
  activeRehabilitation: {
    src: "/images/lifestyle/active-rehabilitation.jpg",
    alt: "A woman practising a movement exercise in a bright room",
  },
  occupationalTherapy: {
    src: "/images/services/occupational-therapy.jpg",
    alt: "Hands squeezing therapy putty during a hand exercise",
  },
  speechTherapy: {
    src: "/images/services/speech-language-communication.jpg",
    alt: "A teacher using picture flashcards during a learning activity",
  },
  homeNursing: {
    src: "/images/services/home-nursing-support.jpg",
    alt: "A healthcare worker checking an older man's blood pressure in a bright home setting",
    objectPosition: "center 28%",
  },
  elderCare: {
    src: "/images/services/elder-care.jpg",
    alt: "A caregiver supporting an older woman with movement at home",
  },
  clinic: {
    src: "/images/clinics/illustrative-physiotherapy-clinic.jpg",
    alt: "An illustrative physiotherapy treatment room with an examination table",
  },
  onlineConsultation: {
    src: "/images/consultation/online-healthcare-consultation.jpg",
    alt: "A healthcare professional speaking to a patient during an online consultation",
  },
} as const;

export const serviceImages = {
  Physiotherapy: {
    src: siteImages.homepageHero.src,
    alt: siteImages.homepageHero.alt,
  },
  "Occupational Therapy": {
    src: siteImages.occupationalTherapy.src,
    alt: siteImages.occupationalTherapy.alt,
  },
  "Speech and Language Therapy": {
    src: siteImages.speechTherapy.src,
    alt: siteImages.speechTherapy.alt,
  },
  "Nutrition and Dietetics": {
    src: siteImages.nutrition.src,
    alt: siteImages.nutrition.alt,
  },
  "Elder Care": {
    src: siteImages.elderCare.src,
    alt: siteImages.elderCare.alt,
  },
  "Home Nursing": {
    src: siteImages.homeNursing.src,
    alt: siteImages.homeNursing.alt,
    objectPosition: siteImages.homeNursing.objectPosition,
  },
} as const;

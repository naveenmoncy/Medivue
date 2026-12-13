// Every photo is matched to a frame shape. Portrait photos (2:3) go only in the tall slanted panels;
// landscape photos (3:2 or wider) go only in the wide frames: cards, 4:3 slanted frames and strips.
// All are illustrative stock or brand images, never Medivue staff, patients or clinics.
export const siteImages = {
  // Supplied brand visual, cropped from the brochure; nearly square, so only in the wider tall panels.
  brandScrubsRehab: {
    src: "/images/brand/physiotherapy-rehab-scrubs-illustrative.jpg",
    alt: "A physiotherapist in blue scrubs guiding a man through a seated dumbbell exercise",
  },

  // Portrait, for tall slanted panels.
  physioAssistedStretch: {
    src: "/images/homepage/physiotherapy-assisted-stretch.jpg",
    alt: "A physiotherapist guiding a seated man through an assisted arm stretch in a bright clinic",
    objectPosition: "center 25%",
  },
  // Added 13 December 2026 so the homepage banner, the /services, /clinics and /professionals headers
  // and the homepage Professionals section no longer repeat the same therapist. Portrait 2:3.
  therapistGuidedArmStretch: {
    src: "/images/homepage/therapist-guided-arm-stretch.jpg",
    alt: "A smiling therapist guiding a woman through an arm stretch as she sits on a treatment table",
    objectPosition: "center 30%",
  },
  clinicTreatmentRoom: {
    src: "/images/clinics/treatment-room-leg-stretch.jpg",
    alt: "A physiotherapist stretching a patient's leg on a treatment table in a bright clinic room",
    objectPosition: "center 40%",
  },
  professionalNeckAssessment: {
    src: "/images/professionals/neck-assessment-in-clinic.jpg",
    alt: "A clinician in scrubs gently assessing a woman's neck and posture",
    objectPosition: "center 30%",
  },
  walkingFrameSupport: {
    src: "/images/services/walking-frame-support.jpg",
    alt: "A caregiver supporting an older woman who is walking with a walking frame",
    objectPosition: "center 45%",
  },
  pictureCardActivity: {
    src: "/images/services/picture-card-language-activity.jpg",
    alt: "An adult holding up a picture card for a child during a table-top activity",
    objectPosition: "center 40%",
  },
  // No longer displayed (replaced on 13 December 2026); the file stays in the project.
  guidedStrengthExercise: {
    src: "/images/homepage/guided-strength-exercise.jpg",
    alt: "A clinician guiding a woman through a light dumbbell exercise",
    objectPosition: "center 30%",
  },
  tableExerciseGuidance: {
    src: "/images/rehabilitation/table-exercise-guidance.jpg",
    alt: "A therapist guiding a woman through an arm exercise on a treatment table",
  },
  // No longer displayed (replaced on 13 December 2026); the file stays in the project.
  clinicLegTreatment: {
    src: "/images/clinics/clinic-leg-treatment.jpg",
    alt: "A physiotherapist treating a patient's leg on a treatment table in a bright clinic room",
  },
  // No longer displayed (replaced on 13 December 2026); the file stays in the project.
  neckShoulderAssessment: {
    src: "/images/rehabilitation/neck-shoulder-assessment.jpg",
    alt: "A physiotherapist assessing a seated man's neck and shoulder",
  },
  // No longer displayed (replaced on 13 December 2026); the file stays in the project.
  seatedArmStretch: {
    src: "/images/rehabilitation/seated-arm-stretch.jpg",
    alt: "A physiotherapist helping a seated man stretch his arm and shoulder",
  },
  guidedMobilityStretch: {
    src: "/images/about/guided-mobility-stretch.jpg",
    alt: "A therapist guiding a woman through a standing mobility stretch beside a bright window",
  },
  about: {
    src: "/images/about/patient-centred-consultation.jpg",
    alt: "A healthcare professional speaking with a woman during a consultation",
  },
  // Landscape, but set in the smaller frame of the /clinics banner pair: the position keeps both
  // faces in view and leaves the framed certificates on the left wall out of the crop.
  clinicNeckAssessment: {
    src: "/images/clinics/neck-assessment-treatment-room.jpg",
    alt: "A physiotherapist assessing a young man's neck in a treatment room with anatomy charts on the wall",
    objectPosition: "60% center",
  },
  onlineConsultation: {
    src: "/images/consultation/online-healthcare-consultation.jpg",
    alt: "A healthcare professional speaking to a patient during an online consultation",
  },
  nutrition: {
    src: "/images/weight-management/nutrition-consultation.jpg",
    alt: "A nutrition professional discussing food choices with a client in a bright kitchen",
  },
  // Women's health photos appear only in women's health sections.
  womensHealth: {
    src: "/images/womens-health/health-consultation.jpg",
    alt: "A woman speaking with a healthcare professional during a consultation",
  },
  prenatalExercise: {
    src: "/images/womens-health/prenatal-exercise-ball.jpg",
    alt: "A pregnant woman sitting on an exercise ball with her hands resting on her bump",
  },

  // Landscape, for cards, 4:3 slanted frames and wide strips.
  homepageHero: {
    src: "/images/homepage/guided-rehabilitation.jpg",
    alt: "Two women practising a guided mobility stretch in a bright room",
    objectPosition: "center 46%",
  },
  prenatalExerciseWide: {
    src: "/images/womens-health/prenatal-exercise-ball-wide.jpg",
    alt: "A smiling pregnant woman sitting on an exercise ball in a bright living room",
  },
  nutritionist: {
    src: "/images/weight-management/nutritionist-office.jpg",
    alt: "A nutrition professional holding broccoli at a desk with fresh fruit",
  },
  fitness: {
    src: "/images/weight-management/guided-functional-fitness.jpg",
    alt: "A trainer guiding a client through a functional fitness exercise",
  },
  sportsRehabilitation: {
    src: "/images/rehabilitation/sports-physiotherapy.jpg",
    alt: "A sports therapist assisting an athlete on a football field",
    objectPosition: "center 80%",
  },
  legRehabilitation: {
    src: "/images/rehabilitation/leg-rehabilitation.jpg",
    alt: "A physiotherapist guiding a woman's leg exercise on a treatment table",
    objectPosition: "center 8%",
  },
  activeRehabilitation: {
    src: "/images/lifestyle/active-rehabilitation.jpg",
    alt: "A woman practising a movement exercise in a bright room",
  },
  occupationalTherapy: {
    src: "/images/services/hand-therapy.jpg",
    alt: "A therapist working on a person's hand and wrist during a hand-therapy session",
  },
  speechTherapy: {
    src: "/images/services/speech-language-communication.jpg",
    alt: "A teacher using picture flashcards during a learning activity",
  },
  homeNursing: {
    src: "/images/services/home-blood-pressure-check.jpg",
    alt: "A healthcare worker checking an older woman's blood pressure on a sofa at home",
  },
  elderCare: {
    src: "/images/services/elder-care-arm-exercise.jpg",
    alt: "A caregiver helping an older man with an arm exercise at home",
  },
  clinic: {
    src: "/images/clinics/illustrative-physiotherapy-clinic.jpg",
    alt: "An illustrative physiotherapy treatment room with an examination table",
  },
  onlineVideoConsultation: {
    src: "/images/consultation/online-video-consultation.jpg",
    alt: "A doctor speaking with a patient on a laptop video call",
  },
  telehealthCall: {
    src: "/images/consultation/telehealth-video-call.jpg",
    alt: "A healthcare professional wearing a headset during a video call with a patient shown on a laptop",
  },
  clinicConsultation: {
    src: "/images/consultation/clinic-consultation.jpg",
    alt: "A doctor talking with a patient across a desk in a bright clinic",
  },

  // Landscape, one per homepage Areas of Care card. The women's health photos stay in women's health sections.
  areaOrthopaedic: {
    src: "/images/areas-of-care/orthopaedic-guided-exercise.jpg",
    alt: "A physiotherapist guiding a man through a kneeling exercise on a mat",
    objectPosition: "center 55%",
  },
  areaNeurological: {
    src: "/images/areas-of-care/neurological-balance-practice.jpg",
    alt: "A coach supporting an older woman as she practises a balance exercise",
    objectPosition: "center 40%",
  },
  areaWomensHealth: {
    src: "/images/areas-of-care/womens-health-pregnancy-exercise.jpg",
    alt: "A trainer guiding a pregnant woman through a gentle lunge stretch on an exercise mat",
    objectPosition: "center 50%",
  },
  areaFitness: {
    src: "/images/areas-of-care/fitness-strength-training.jpg",
    alt: "A trainer checking a woman's technique as she lifts light dumbbells beside a bright window",
    objectPosition: "center 35%",
  },
  // Formerly the Pallickal women's health feature (replaced on 10 December 2026); since 13 December 2026
  // the featured image of the demonstration posture article.
  postureGuidance: {
    src: "/images/areas-of-care/womens-wellness-posture-guidance.jpg",
    alt: "A trainer guiding a woman's standing posture in a bright exercise studio",
    objectPosition: "center 30%",
  },
  // Women's health in a treatment room, for the clinic page's women's health feature. Shown whole in
  // a rounded frame: the woman's head reaches the photo's left edge.
  womensHealthAssessment: {
    src: "/images/womens-health/lower-back-pelvis-assessment.jpg",
    alt: "A clinician assessing a seated woman's lower back and pelvis on a treatment table",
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
    src: siteImages.nutritionist.src,
    alt: siteImages.nutritionist.alt,
  },
  "Elder Care": {
    src: siteImages.elderCare.src,
    alt: siteImages.elderCare.alt,
  },
  "Home Nursing": {
    src: siteImages.homeNursing.src,
    alt: siteImages.homeNursing.alt,
  },
} as const;

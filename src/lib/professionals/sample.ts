// One demo profile, used only by `next dev` while no Medivue API is connected, so the card and the
// profile page can be reviewed before real profiles exist. It is written in the API's preferred
// format (docs/PROFESSIONALS_API.md) and goes through the same normaliser as live data. It is never
// served in production builds, and the card and profile built from it are labelled "Demo".
// Real professionals appear only once the backend publishes them.

export const sampleProfessionalRecords: Record<string, unknown>[] = [
  {
    id: "demo-1",
    slug: "demo-physiotherapist",
    name: "Dr. Demo Physiotherapist",
    designation: "Senior Physiotherapist",
    discipline: "Physiotherapy",
    qualifications: ["BPT", "MPT (Orthopaedics)"],
    experienceYears: 12,
    specialisations: ["Back and neck pain", "Post-surgical rehabilitation", "Sports injuries", "Joint replacement rehabilitation", "Posture correction"],
    conditionsTreated: ["Low back pain", "Frozen shoulder", "Knee osteoarthritis", "Ligament injuries", "Recovery after fracture"],
    services: ["physiotherapy"],
    clinics: ["trivandrum", "varkala"],
    consultationModes: ["clinic", "home", "online"],
    languages: ["English", "Malayalam", "Hindi"],
    availability: "Monday to Saturday, 9 am to 5 pm",
    summary: "Helps people return to everyday movement after surgery, injury or long-standing joint pain.",
    biography: [
      "This is demo profile text, shown only on the development server. When the Medivue API is connected, each professional's approved biography appears here instead.",
      "A full profile can describe the professional's approach to care, the patients they usually work with, and what a first appointment looks like.",
    ],
    education: [
      { degree: "Master of Physiotherapy (Orthopaedics)", institution: "Demo University", year: 2014 },
      { degree: "Bachelor of Physiotherapy", institution: "Demo College of Health Sciences", year: 2011 },
    ],
    registrations: [{ body: "Demo registration council", number: "DEMO-0001" }],
    memberships: ["Demo physiotherapy association"],
  },
];

// The shape every professional takes on the website, whatever the backend sends. The API client
// passes each record through `normalizeProfessional`, so components can rely on these fields:
// lists are always arrays (possibly empty) and optional fields are simply absent.

export type ConsultationMode = "clinic" | "home" | "online";

export const consultationModeLabels: Record<ConsultationMode, string> = {
  clinic: "Clinic visits",
  home: "Home visits",
  online: "Online consultation",
};

export interface ProfessionalPhoto {
  src: string;
  alt: string;
  objectPosition?: string;
  /** False when the photo's host is not set up for Next.js image optimisation; it is then served as is. */
  optimized: boolean;
}

export interface ProfessionalLink {
  name: string;
  /** Set when the item matches a page on this website, such as a service or a clinic. */
  slug?: string;
}

export interface ProfessionalEducation {
  degree: string;
  institution?: string;
  year?: number;
}

export interface ProfessionalRegistration {
  body: string;
  number?: string;
}

export interface Professional {
  id: string;
  slug: string;
  /** Display name as it should appear, including any title, e.g. "Dr. A. Kumar". */
  name: string;
  /** Job title, e.g. "Senior Physiotherapist". */
  designation?: string;
  /** Broad field, used for the directory filter, e.g. "Physiotherapy". */
  discipline?: string;
  photo?: ProfessionalPhoto;
  /** Short credentials line, e.g. ["BPT", "MPT (Orthopaedics)"]. */
  qualifications: string[];
  experienceYears?: number;
  /** Areas of focus shown on the card, e.g. "Sports injuries". */
  specialisations: string[];
  conditionsTreated: string[];
  /** Medivue services the professional provides; matched to /services pages where possible. */
  services: ProfessionalLink[];
  /** Medivue clinics the professional sees patients at; matched to /clinics pages where possible. */
  clinics: ProfessionalLink[];
  consultationModes: ConsultationMode[];
  languages: string[];
  /** Free text such as "Monday to Saturday, 9 am to 5 pm". */
  availability?: string;
  /** One or two sentences for the card. */
  summary?: string;
  /** Longer profile, one string per paragraph. */
  biography: string[];
  education: ProfessionalEducation[];
  registrations: ProfessionalRegistration[];
  memberships: string[];
  awards: string[];
  acceptingAppointments: boolean;
  /** The development-only demo profile; never served in production. */
  isSample?: boolean;
}

export type ProfessionalsSource = "api" | "sample" | "unconfigured" | "error";

export interface ProfessionalsResult {
  professionals: Professional[];
  /** Where the list came from, so pages can explain an empty or sample directory. */
  source: ProfessionalsSource;
}

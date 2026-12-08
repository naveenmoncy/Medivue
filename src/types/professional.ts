export type ConsultationMode = "clinic" | "home-visit" | "online";

export interface ProfessionalClinicLocation {
  name: string;
  slug?: string;
  city?: string;
}

export interface ProfessionalRegistrationDetails {
  authority?: string;
  registrationNumber?: string;
}

/** Public-safe profile fields only. Never add HR or personal employee data here. */
export interface ProfessionalProfile {
  id: string;
  slug: string;
  fullName: string;
  publicationStatus: "published" | "unpublished";
  designation?: string;
  professionalCategory?: string;
  profileImage?: {
    src: string;
    alt: string;
  };
  qualifications?: string[];
  specialisations?: string[];
  experienceYears?: number;
  biography?: string;
  languages?: string[];
  services?: string[];
  clinicLocations?: ProfessionalClinicLocation[];
  consultationModes?: ConsultationMode[];
  /** Include only registration details that have been approved for public display. */
  registrationDetails?: ProfessionalRegistrationDetails;
}

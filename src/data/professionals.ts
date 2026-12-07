export interface ProfessionalProfile {
  slug: string;
  name: string;
  photograph?: string;
  qualifications?: string[];
  experience?: string;
  specialisation?: string;
  languages?: string[];
  profileDetails?: string;
}

// Add only verified professional details approved by Medivue.
export const professionals: ProfessionalProfile[] = [];

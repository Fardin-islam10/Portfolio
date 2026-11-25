export type Certification = {
  title: string;
  organization: string;
  date?: string;
  credentialId?: string;
  credentialUrl?: string;
  image?: string;
};

/**
 * Certifications are added as they are earned.
 * Nothing is listed until it exists — the component renders an
 * elegant reserved state while this array is empty.
 */
export const certifications: Certification[] = [];
export type CredentialType = 'ACADEMIC' | 'PROFESSIONAL_CERTIFICATION' | 'BAR_ADMISSION';

export interface Credential {
  type: CredentialType;
  title: string;
  institution: string;
  yearCompleted: number;
}

export interface PracticeArea {
  title: string;
  summary: string;
}

export interface Portfolio {
  fullName: string;
  title: string;
  yearsOfExperience: number;
  professionalSummary: string;
  credentials: Credential[];
  practiceAreas: PracticeArea[];
}

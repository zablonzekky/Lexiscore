export type InquiryArea =
  | 'COMMERCIAL_LAW'
  | 'DISPUTE_RESOLUTION'
  | 'ARBITRATION'
  | 'GENERAL_CONSULTATION';

export interface ContactRequest {
  fullName: string;
  email: string;
  phoneNumber?: string;
  organization: string;
  inquiryArea: InquiryArea | null;
  message: string;
}

export interface ContactAcknowledgement {
  referenceId: number;
  status: string;
  message: string;
}

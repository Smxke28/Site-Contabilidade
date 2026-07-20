export type OnboardingStatus = 'new' | 'in_progress' | 'active';
export type DocumentStatus = 'pending' | 'received';

export interface Client {
  id: string;
  name: string;
  companyName: string;
  cnpj: string;
  email: string;
  onboardingStatus: OnboardingStatus;
}

export interface ClientDocument {
  id: string;
  clientId: string;
  title: string;
  month: string;
  status: DocumentStatus;
  uploadedAt?: string;
  dueDate: string;
}


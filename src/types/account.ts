export type AppLanguage = 'ru' | 'en';

export type Role = 'customer' | 'carrier';

export type Citizenship = 'kazakhstan' | 'russia' | 'uzbekistan' | 'kyrgyzstan' | 'other';

export type DriverCategory = 'B' | 'C' | 'D' | 'CE' | 'DE';

export type RegistrationFormValues = {
  fullName: string;
  birthDate: string;
  citizenship: Citizenship | '';
  phone: string;
  iin: string;
  idNumber: string;
  idIssueDate: string;
  idIssuer: string;
  driverLicenseNumber: string;
  driverCategory: DriverCategory | '';
  driverIssueDate: string;
};

export type RegistrationDraft = {
  phone: string;
  role: Role;
  values: RegistrationFormValues;
  updatedAt: string;
};

export type UserProfile = RegistrationFormValues & {
  role: Role;
  completedAt: string;
};

export const createEmptyRegistrationValues = (
  phone = '',
): RegistrationFormValues => ({
  fullName: '',
  birthDate: '',
  citizenship: '',
  phone,
  iin: '',
  idNumber: '',
  idIssueDate: '',
  idIssuer: '',
  driverLicenseNumber: '',
  driverCategory: '',
  driverIssueDate: '',
});

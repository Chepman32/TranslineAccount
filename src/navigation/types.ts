import type { Role } from '../types/account';

export type UserDataParams = {
  companyName: string;
  lastName: string;
  firstName: string;
  email: string;
};

export type RootStackParamList = {
  Login: undefined;
  RegistrationPhone: undefined;
  RegistrationSms: { phone: string };
  UserData: { phone: string };
  PasswordSetup: { phone: string; userData: UserDataParams };
  PinAuth: undefined;
  Home: undefined;
  PhoneEntry: undefined;
  RoleSelection: { phone: string };
  SmsVerification: { phone: string; role: Role };
  Registration: { phone: string; role: Role; mode?: 'new' | 'draft' | 'edit' };
  Profile: undefined;
};

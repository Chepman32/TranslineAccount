import type { Role } from '../types/account';

export type RootStackParamList = {
  PhoneEntry: undefined;
  RoleSelection: { phone: string };
  SmsVerification: { phone: string; role: Role };
  Registration: { phone: string; role: Role; mode?: 'new' | 'draft' | 'edit' };
  Profile: undefined;
};

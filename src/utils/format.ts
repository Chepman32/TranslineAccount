import type { Citizenship, DriverCategory, Role } from '../types/account';

export const phoneDigits = (value: string) => value.replace(/\D/g, '');

export const toE164Phone = (digits: string) => `+${digits}`;

export const isValidKzPhoneDigits = (digits: string) =>
  digits.length === 11 && digits.startsWith('7');

export const maskPhoneForDisplay = (phone: string) => {
  const digits = phoneDigits(phone);

  if (digits.length !== 11) {
    return phone;
  }

  return `+${digits[0]} (${digits.slice(1, 4)}) ${digits.slice(
    4,
    7,
  )}-${digits.slice(7, 9)}-${digits.slice(9, 11)}`;
};

export const formatDate = (value: string) => {
  if (!value) {
    return '';
  }

  const [year, month, day] = value.split('-');

  if (!year || !month || !day) {
    return value;
  }

  return `${day}.${month}.${year}`;
};

export const roleLabelKey = (role: Role) =>
  role === 'customer' ? 'roles.customer.title' : 'roles.carrier.title';

export const citizenshipLabelKey = (citizenship: Citizenship | '') => {
  switch (citizenship) {
    case 'kazakhstan':
      return 'citizenships.kazakhstan';
    case 'russia':
      return 'citizenships.russia';
    case 'uzbekistan':
      return 'citizenships.uzbekistan';
    case 'kyrgyzstan':
      return 'citizenships.kyrgyzstan';
    case 'other':
      return 'citizenships.other';
    default:
      return 'common.notSet';
  }
};

export const driverCategoryLabelKey = (category: DriverCategory | '') =>
  category ? `driverCategories.${category}` : 'common.notSet';

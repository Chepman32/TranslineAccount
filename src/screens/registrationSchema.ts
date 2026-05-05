import type { TFunction } from 'i18next';
import { z } from 'zod';

import type { Role } from '../types/account';
import { getAge, isFutureDate, parseIsoDate } from '../utils/date';
import { isValidIin } from '../utils/iin';

const driverCategories = ['B', 'C', 'D', 'CE', 'DE'];

const required = (t: TFunction, field: string) =>
  t('validation.required', { field });

const requiredText = (t: TFunction, field: string, minLength = 1) =>
  z
    .string()
    .trim()
    .min(1, required(t, field))
    .min(minLength, t('validation.minLength', { field }));

const requiredDate = (t: TFunction, field: string) =>
  z
    .string()
    .trim()
    .min(1, required(t, field))
    .refine(value => Boolean(parseIsoDate(value)), t('validation.invalidDate'))
    .refine(value => !isFutureDate(value), t('validation.futureDate'));

const birthDate = (t: TFunction, field: string) =>
  requiredDate(t, field).refine(value => {
    const age = getAge(value);

    return age !== null && age >= 18 && age < 65;
  }, t('validation.age'));

const iin = (t: TFunction, field: string) =>
  z
    .string()
    .trim()
    .min(1, required(t, field))
    .regex(/^\d+$/, t('validation.onlyDigits', { field }))
    .length(12, t('validation.iinLength'))
    .refine(isValidIin, t('validation.iinChecksum'));

export const makeRegistrationSchema = (t: TFunction, role: Role) => {
  const fields = {
    fullName: t('registration.fields.fullName'),
    birthDate: t('registration.fields.birthDate'),
    citizenship: t('registration.fields.citizenship'),
    iin: t('registration.fields.iin'),
    idNumber: t('registration.fields.idNumber'),
    idIssueDate: t('registration.fields.idIssueDate'),
    idIssuer: t('registration.fields.idIssuer'),
    driverLicenseNumber: t('registration.fields.driverLicenseNumber'),
    driverCategory: t('registration.fields.driverCategory'),
    driverIssueDate: t('registration.fields.driverIssueDate'),
  };

  return z.object({
    fullName: requiredText(t, fields.fullName, 3),
    birthDate: birthDate(t, fields.birthDate),
    citizenship: z.string().min(1, required(t, fields.citizenship)),
    phone: z.string().min(1),
    iin: iin(t, fields.iin),
    idNumber: requiredText(t, fields.idNumber, 4),
    idIssueDate: requiredDate(t, fields.idIssueDate),
    idIssuer: requiredText(t, fields.idIssuer, 3),
    driverLicenseNumber:
      role === 'carrier'
        ? requiredText(t, fields.driverLicenseNumber, 4)
        : z.string(),
    driverCategory:
      role === 'carrier'
        ? z
            .string()
            .min(1, required(t, fields.driverCategory))
            .refine(value => driverCategories.includes(value), required(t, fields.driverCategory))
        : z.string(),
    driverIssueDate:
      role === 'carrier'
        ? requiredDate(t, fields.driverIssueDate)
        : z.string(),
  });
};

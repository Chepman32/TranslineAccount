import i18n from '../src/i18n';
import { makeRegistrationSchema } from '../src/screens/registrationSchema';
import { getAge, isFutureDate, toIsoDate } from '../src/utils/date';
import {
  kzLocalPhoneDigits,
  kzMaskedPhoneLocalDigits,
  toKzPhoneDigits,
} from '../src/utils/format';
import { isValidIin } from '../src/utils/iin';

const validCustomer = {
  fullName: 'Ivan Petrov',
  birthDate: '1990-05-10',
  citizenship: 'kazakhstan',
  phone: '+77771234567',
  iin: '900510300010',
  idNumber: '123456789',
  idIssueDate: '2021-01-10',
  idIssuer: 'Ministry of Justice',
  driverLicenseNumber: '',
  driverCategory: '',
  driverIssueDate: '',
};

describe('registration validation', () => {
  test('validates a customer without driver fields', () => {
    const schema = makeRegistrationSchema(i18n.t, 'customer');

    expect(schema.safeParse(validCustomer).success).toBe(true);
  });

  test('requires driver fields for carriers', () => {
    const schema = makeRegistrationSchema(i18n.t, 'carrier');

    expect(schema.safeParse(validCustomer).success).toBe(false);
    expect(
      schema.safeParse({
        ...validCustomer,
        driverLicenseNumber: 'DL123456',
        driverCategory: 'CE',
        driverIssueDate: '2022-04-15',
      }).success,
    ).toBe(true);
  });
});

describe('identity helpers', () => {
  test('normalizes Kazakhstan phone input around the fixed country code', () => {
    expect(kzLocalPhoneDigits('9788273047')).toBe('9788273047');
    expect(kzLocalPhoneDigits('7788273047')).toBe('7788273047');
    expect(kzMaskedPhoneLocalDigits('+7 (978) 827-30-47')).toBe('9788273047');
    expect(kzMaskedPhoneLocalDigits('+7 (778) 827-30-47')).toBe('7788273047');
    expect(toKzPhoneDigits('9788273047')).toBe('79788273047');
    expect(toKzPhoneDigits('7788273047')).toBe('77788273047');
  });

  test('checks Kazakhstan IIN checksum', () => {
    expect(isValidIin('900510300010')).toBe(true);
    expect(isValidIin('900510300011')).toBe(false);
  });

  test('calculates age and future dates', () => {
    expect(getAge('1990-05-10', new Date(2026, 4, 5))).toBe(35);
    expect(isFutureDate(toIsoDate(new Date(2026, 4, 6)), new Date(2026, 4, 5))).toBe(
      true,
    );
  });
});

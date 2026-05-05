export const todayIso = () => toIsoDate(new Date());

export const toIsoDate = (date: Date) => {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, '0');
  const day = `${date.getDate()}`.padStart(2, '0');

  return `${year}-${month}-${day}`;
};

export const parseIsoDate = (value: string) => {
  if (!value) {
    return null;
  }

  const [year, month, day] = value.split('-').map(Number);

  if (!year || !month || !day) {
    return null;
  }

  const date = new Date(year, month - 1, day);

  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }

  return date;
};

export const getAge = (birthDate: string, now = new Date()) => {
  const date = parseIsoDate(birthDate);

  if (!date) {
    return null;
  }

  let age = now.getFullYear() - date.getFullYear();
  const monthDiff = now.getMonth() - date.getMonth();
  const dayDiff = now.getDate() - date.getDate();

  if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
    age -= 1;
  }

  return age;
};

export const isFutureDate = (value: string, now = new Date()) => {
  const date = parseIsoDate(value);

  if (!date) {
    return false;
  }

  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  return date.getTime() > today.getTime();
};

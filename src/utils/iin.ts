const firstPassWeights = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
const secondPassWeights = [3, 4, 5, 6, 7, 8, 9, 10, 11, 1, 2];

const checksum = (digits: number[], weights: number[]) =>
  digits
    .slice(0, 11)
    .reduce((sum, digit, index) => sum + digit * weights[index], 0) % 11;

export const isValidIin = (value: string) => {
  if (!/^\d{12}$/.test(value)) {
    return false;
  }

  const digits = value.split('').map(Number);
  const controlDigit = digits[11];
  const first = checksum(digits, firstPassWeights);

  if (first !== 10) {
    return first === controlDigit;
  }

  const second = checksum(digits, secondPassWeights);

  return second !== 10 && second === controlDigit;
};

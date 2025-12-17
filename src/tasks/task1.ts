export const sumEvenNumbers = (arr: number[]): number =>
  arr.filter(num => num % 2 === 0).reduce((sum, num) => sum + num, 0);

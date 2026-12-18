export function sumEven(numbers) {
  return numbers.filter((n) => n % 2 === 0).reduce((acc, n) => acc + n, 0);
}

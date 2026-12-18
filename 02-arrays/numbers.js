function sumNumbers(numbers) {
  let total = 0;

  for (const num of numbers) {
    total += num;
  }

  return total;
}

function filterEven(numbers) {
  return numbers.filter((num) => num % 2 === 0);
}

function doubleNumbers(numbers) {
  return numbers.map((num) => num * 2);
}
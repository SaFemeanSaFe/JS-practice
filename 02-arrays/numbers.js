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

function findFirstGreaterThanTen(numbers) {
  return numbers.find((num) => num > 10);
}

const sample = [3, 4, 12, 7, 18, 2];

console.log(sumNumbers(sample));   //46
console.log(filterEven(sample));   // [4,12,18,2]
console.log(doubleNumbers(sample)); //[6,8,24,14,36,4]
console.log(findFirstGreaterThanTen(sample)); //12
console.log(sample) //исходное
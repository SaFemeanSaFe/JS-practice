function sumNumbers(numbers) {
  let total = 0;

  for (const num of numbers) {
    total += num;
  }

  return total;
}


const args = process.argv.slice(2).map(Number);
console.log(sumNumbers(args));
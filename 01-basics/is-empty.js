function isEmpty(value) {
  if (typeof value !== "string") return true;
  return value.trim() === "";
}

console.log(isEmpty("")); //true
console.log(isEmpty("  \n\t ")); //true
console.log(isEmpty("task")); // false
console.log(isEmpty(null)); //true
console.log(isEmpty(undefined)); // true
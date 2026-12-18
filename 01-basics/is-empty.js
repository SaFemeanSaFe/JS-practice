function isEmpty(value) {
  if (typeof value !== "string") return true;
  return value.trim() === "";
}
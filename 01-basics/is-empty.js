export function isEmpty(value) {
  return typeof value !== "string" || value.trim().length === 0;
}

export function compareValues(a: unknown, b: unknown) {
  const sa = a == null ? '' : String(a);
  const sb = b == null ? '' : String(b);
  return sa.localeCompare(sb);
}
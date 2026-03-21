export function fallbackListKey(
  parts: Array<string | number | null | undefined>,
  index: number
): string {
  const base = parts
    .map((part) => (typeof part === "string" ? part.trim() : part))
    .filter((part) => part !== null && part !== undefined && part !== "")
    .join("|");

  return base ? `${base}::${index}` : `item::${index}`;
}

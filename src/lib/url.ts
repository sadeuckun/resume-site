import { sanitizeExternalUrl } from "./validation";

export function toSafeExternalHref(value: unknown): string | null {
  if (typeof value === "string") {
    const raw = value.trim();
    if (raw.startsWith("/") && !raw.startsWith("//") && !raw.includes("..")) {
      return raw;
    }
  }

  return sanitizeExternalUrl(value);
}

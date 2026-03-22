import { resolve, sep } from "path";

const LOOPBACK_HOSTS = new Set(["localhost", "127.0.0.1", "::1", "[::1]"]);
const ALLOWED_URL_PROTOCOLS = new Set(["http:", "https:"]);
const PUBLIC_ASSET_PATH = /^\/[a-z0-9._\-/]+$/i;

export const SECTION_KEYS = [
  "hero",
  "about",
  "experience",
  "education",
  "skills",
  "projects",
  "certifications",
  "contact",
] as const;

export const SECTION_KEY_SET = new Set<string>(SECTION_KEYS);

export const LANG_CODE = /^[a-z0-9-]{2,15}$/i;

export function isSafeLangCode(value: string): boolean {
  return LANG_CODE.test(value);
}

export function toSafeLangCode(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const lang = value.trim().toLowerCase();
  return isSafeLangCode(lang) ? lang : null;
}

export function normalizeLanguages(value: unknown): string[] {
  if (!Array.isArray(value)) return [];

  const seen = new Set<string>();
  const out: string[] = [];

  for (const item of value) {
    const lang = toSafeLangCode(item);
    if (!lang || seen.has(lang)) continue;
    seen.add(lang);
    out.push(lang);
    if (out.length >= 20) break;
  }

  return out;
}

export function pickEnabledSections(value: unknown): string[] {
  if (!Array.isArray(value)) return [...SECTION_KEYS];
  const out: string[] = [];
  const seen = new Set<string>();

  for (const item of value) {
    if (typeof item !== "string") continue;
    const section = item.trim();
    if (!SECTION_KEY_SET.has(section) || seen.has(section)) continue;
    seen.add(section);
    out.push(section);
  }

  return out.length > 0 ? out : [...SECTION_KEYS];
}

export function sanitizeExternalUrl(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const raw = value.trim();
  if (!raw) return null;

  try {
    const parsed = new URL(raw);
    if (!ALLOWED_URL_PROTOCOLS.has(parsed.protocol)) return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

export function sanitizePublicPath(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const raw = value.trim();
  if (!raw || !PUBLIC_ASSET_PATH.test(raw)) return null;
  if (raw.includes("..") || raw.includes("//")) return null;
  return raw;
}

export function isLoopbackHost(requestHost: string | null): boolean {
  if (!requestHost) return false;
  const hostname = requestHost.split(":")[0]?.toLowerCase();
  return LOOPBACK_HOSTS.has(hostname);
}

export function isSameOriginRequest(origin: string | null, host: string | null): boolean {
  if (!origin || !host) return false;
  try {
    const url = new URL(origin);
    return url.host.toLowerCase() === host.toLowerCase();
  } catch {
    return false;
  }
}

export function enforcePathInside(baseDir: string, ...parts: string[]): string {
  const target = resolve(baseDir, ...parts);
  const normalizedBase = resolve(baseDir);
  if (target === normalizedBase || target.startsWith(`${normalizedBase}${sep}`)) {
    return target;
  }

  throw new Error("Path traversal attempt blocked");
}

export function getHeaderContentLength(value: string | null): number {
  if (!value) return 0;
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
}

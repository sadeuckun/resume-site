import { NextRequest, NextResponse } from "next/server";
import { existsSync, mkdirSync, writeFileSync } from "fs";
import { join, extname } from "path";
import {
  enforcePathInside,
  getHeaderContentLength,
  isLoopbackHost,
  isSameOriginRequest,
  toSafeLangCode,
} from "@/lib/validation";

const publicDir = join(process.cwd(), "public");
const imagesDir = join(publicDir, "images");
const cvDir = join(publicDir, "cv");
const faviconDir = publicDir;

const MAX_MULTIPART_BYTES = 20 * 1024 * 1024;
const MAX_PROFILE_IMAGE_BYTES = 5 * 1024 * 1024;
const MAX_FAVICON_BYTES = 2 * 1024 * 1024;
const MAX_CV_BYTES = 10 * 1024 * 1024;

const IMAGE_MIME_ALLOWLIST = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/x-icon",
  "image/vnd.microsoft.icon",
]);

function ensureDir(path: string) {
  if (!existsSync(path)) {
    mkdirSync(path, { recursive: true });
  }
}

function getSafeExtension(filename: string) {
  const ext = extname(filename || "").toLowerCase().replace(".", "");
  return ext;
}

function ensureSetupAssetsAllowed(request: NextRequest): NextResponse | null {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json(
      { error: "Setup assets upload only available in development mode" },
      { status: 403 }
    );
  }

  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  const origin = request.headers.get("origin");
  if (origin && !isSameOriginRequest(origin, host)) {
    return NextResponse.json({ error: "Cross-origin setup request denied" }, { status: 403 });
  }

  const token = process.env.SETUP_TOKEN?.trim();
  if (!token) {
    if (isLoopbackHost(host)) {
      return null;
    }

    return NextResponse.json(
      { error: "SETUP_TOKEN is required for non-local setup access" },
      { status: 401 }
    );
  }

  const headerToken = request.headers.get("x-setup-token")?.trim();
  const urlToken = request.nextUrl.searchParams.get("token")?.trim();

  if (headerToken === token || urlToken === token) {
    return null;
  }

  return NextResponse.json({ error: "Unauthorized setup assets access" }, { status: 401 });
}

function isAllowedMime(file: File, fallbackByExt: string[]) {
  if (!file.type) return true;
  if (IMAGE_MIME_ALLOWLIST.has(file.type)) return true;
  return fallbackByExt.includes(file.type);
}

export async function POST(request: NextRequest) {
  const guardResponse = ensureSetupAssetsAllowed(request);
  if (guardResponse) {
    return guardResponse;
  }

  const contentLength = getHeaderContentLength(request.headers.get("content-length"));
  if (contentLength > MAX_MULTIPART_BYTES) {
    return NextResponse.json({ error: "Upload payload too large" }, { status: 413 });
  }

  try {
    const formData = await request.formData();

    ensureDir(imagesDir);
    ensureDir(cvDir);

    let profileImagePath: string | undefined;
    let faviconPath: string | undefined;
    const cvFiles: Record<string, string> = {};

    const profile = formData.get("profile");
    if (profile instanceof File && profile.size > 0) {
      if (profile.size > MAX_PROFILE_IMAGE_BYTES) {
        return NextResponse.json({ error: "Profile image is too large" }, { status: 413 });
      }

      const ext = getSafeExtension(profile.name);
      const allowedImageExts = ["jpg", "jpeg", "png", "webp"];
      if (!allowedImageExts.includes(ext) || !isAllowedMime(profile, [])) {
        return NextResponse.json({ error: "Invalid profile image type" }, { status: 400 });
      }

      const filename = `profile.${ext}`;
      const filePath = enforcePathInside(imagesDir, filename);
      const buffer = Buffer.from(await profile.arrayBuffer());
      writeFileSync(filePath, buffer);
      profileImagePath = `/images/${filename}`;
    }

    const favicon = formData.get("favicon");
    if (favicon instanceof File && favicon.size > 0) {
      if (favicon.size > MAX_FAVICON_BYTES) {
        return NextResponse.json({ error: "Favicon is too large" }, { status: 413 });
      }

      const ext = getSafeExtension(favicon.name);
      const allowedFaviconExts = ["ico", "png", "jpg", "jpeg", "webp"];
      if (!allowedFaviconExts.includes(ext) || !isAllowedMime(favicon, [])) {
        return NextResponse.json({ error: "Invalid favicon type" }, { status: 400 });
      }

      const filename = `favicon.${ext}`;
      const filePath = enforcePathInside(faviconDir, filename);
      const buffer = Buffer.from(await favicon.arrayBuffer());
      writeFileSync(filePath, buffer);
      faviconPath = `/${filename}`;
    }

    for (const [key, value] of formData.entries()) {
      if (!key.startsWith("cv-")) continue;
      const lang = toSafeLangCode(key.substring(3));
      if (!lang || !(value instanceof File) || value.size === 0) continue;
      if (value.size > MAX_CV_BYTES) {
        return NextResponse.json({ error: `CV for ${lang} is too large` }, { status: 413 });
      }

      const ext = getSafeExtension(value.name);
      const allowedCvExts = ["pdf"];
      if (
        !allowedCvExts.includes(ext) ||
        !isAllowedMime(value, ["application/pdf"])
      ) {
        return NextResponse.json({ error: `Invalid CV type for language ${lang}` }, { status: 400 });
      }

      const filename = `cv-${lang}.${ext}`;
      const filePath = enforcePathInside(cvDir, filename);
      const buffer = Buffer.from(await value.arrayBuffer());
      writeFileSync(filePath, buffer);
      cvFiles[lang] = `/cv/${filename}`;
    }

    return NextResponse.json(
      {
        profileImage: profileImagePath,
        favicon: faviconPath,
        cvFiles,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Setup assets upload error:", error);
    return NextResponse.json({ error: "Failed to upload assets" }, { status: 500 });
  }
}

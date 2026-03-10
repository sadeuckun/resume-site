import { NextRequest, NextResponse } from "next/server";
import { existsSync, mkdirSync, writeFileSync } from "fs";
import { join, extname } from "path";

const publicDir = join(process.cwd(), "public");
const imagesDir = join(publicDir, "images");
const cvDir = join(publicDir, "cv");
const faviconDir = publicDir;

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

  const token = process.env.SETUP_TOKEN;
  if (!token) {
    return null;
  }

  const headerToken = request.headers.get("x-setup-token");
  const urlToken = request.nextUrl.searchParams.get("token");

  if (headerToken === token || urlToken === token) {
    return null;
  }

  return NextResponse.json(
    { error: "Unauthorized setup assets access" },
    { status: 401 }
  );
}

export async function POST(request: NextRequest) {
  const guardResponse = ensureSetupAssetsAllowed(request);
  if (guardResponse) {
    return guardResponse;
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
      const ext = getSafeExtension(profile.name);
      const allowedImageExts = ["jpg", "jpeg", "png", "webp"];
      if (!allowedImageExts.includes(ext)) {
        return NextResponse.json(
          { error: "Invalid profile image type" },
          { status: 400 }
        );
      }
      const filename = `profile.${ext}`;
      const filePath = join(imagesDir, filename);
      const buffer = Buffer.from(await profile.arrayBuffer());
      writeFileSync(filePath, buffer);
      profileImagePath = `/images/${filename}`;
    }

    const favicon = formData.get("favicon");
    if (favicon instanceof File && favicon.size > 0) {
      const ext = getSafeExtension(favicon.name);
      const allowedFaviconExts = ["ico", "png", "jpg", "jpeg", "webp"];
      if (!allowedFaviconExts.includes(ext)) {
        return NextResponse.json(
          { error: "Invalid favicon type" },
          { status: 400 }
        );
      }
      const filename = `favicon.${ext}`;
      const filePath = join(faviconDir, filename);
      const buffer = Buffer.from(await favicon.arrayBuffer());
      writeFileSync(filePath, buffer);
      faviconPath = `/${filename}`;
    }

    for (const [key, value] of formData.entries()) {
      if (!key.startsWith("cv-")) continue;
      const lang = key.substring(3);
      if (!lang || !(value instanceof File) || value.size === 0) continue;
      const ext = getSafeExtension(value.name);
      const allowedCvExts = ["pdf"];
      if (!allowedCvExts.includes(ext)) {
        return NextResponse.json(
          { error: `Invalid CV type for language ${lang}` },
          { status: 400 }
        );
      }
      const filename = `cv-${lang}.${ext}`;
      const filePath = join(cvDir, filename);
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
    return NextResponse.json(
      { error: "Failed to upload assets" },
      { status: 500 }
    );
  }
}


import { NextRequest, NextResponse } from "next/server";
import { readFileSync, existsSync } from "fs";
import { join } from "path";
import { SECTION_KEY_SET, toSafeLangCode } from "@/lib/validation";

function resolveDataPath(fileParam: string | null): string | null {
  if (!fileParam) {
    return null;
  }

  const cleaned = fileParam.replace(/\\/g, "/");
  const parts = cleaned.split("/").filter(Boolean);

  if (parts.includes("..") || parts.some((p) => p.includes("."))) {
    return null;
  }

  if (parts.length === 1 && parts[0] === "site.config") {
    return join(process.cwd(), "data", "site.config.json");
  }

  if (parts.length === 2 && parts[0] === "i18n") {
    const lang = toSafeLangCode(parts[1]);
    if (!lang) {
      return null;
    }
    return join(process.cwd(), "data", "i18n", `${lang}.json`);
  }

  if (parts.length === 3 && parts[0] === "content") {
    const lang = toSafeLangCode(parts[1]);
    const section = parts[2];
    if (!lang || !SECTION_KEY_SET.has(section)) {
      return null;
    }
    return join(process.cwd(), "data", "content", lang, `${section}.json`);
  }

  return null;
}

export async function GET(request: NextRequest) {
  const fileParam = request.nextUrl.searchParams.get("file");
  const filePath = resolveDataPath(fileParam);

  if (!filePath) {
    return NextResponse.json({ error: "Invalid file param" }, { status: 400 });
  }

  if (!existsSync(filePath)) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  try {
    const raw = readFileSync(filePath, "utf-8");
    return NextResponse.json(JSON.parse(raw));
  } catch {
    return NextResponse.json({ error: "Read error" }, { status: 500 });
  }
}

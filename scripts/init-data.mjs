import { existsSync, cpSync, mkdirSync } from "fs";
import { join } from "path";

const rootDir = process.cwd();
const dataDir = join(rootDir, "data");
const exampleDir = join(rootDir, "data-example");
const siteConfigPath = join(dataDir, "site.config.json");

function ensureDir(path) {
  if (!existsSync(path)) {
    mkdirSync(path, { recursive: true });
  }
}

if (existsSync(siteConfigPath)) {
  process.exit(0);
}

if (!existsSync(exampleDir)) {
  process.exit(0);
}

ensureDir(dataDir);

cpSync(exampleDir, dataDir, {
  recursive: true,
  errorOnExist: false,
});


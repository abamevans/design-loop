import { copyFileSync, existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { ReviewError } from "./errors.ts";

const FILES = [
  ["design-review.config.yml", "design-review.config.yml"],
  ["tokens.css", "tokens.css"],
  ["guidelines.yml", "guidelines.yml"],
] as const;

export function packageRoot(): string {
  let dir = path.dirname(fileURLToPath(import.meta.url));
  for (let i = 0; i < 6; i++) {
    const pkgPath = path.join(dir, "package.json");
    if (existsSync(pkgPath)) {
      const pkg = JSON.parse(readFileSync(pkgPath, "utf8")) as { name?: string };
      if (pkg.name === "design-review-checks") return dir;
    }
    const parent = path.dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  throw new ReviewError("Could not find the design-review-checks package files.");
}

export function initProject(cwd: string): string[] {
  const templates = path.join(packageRoot(), "templates");
  const wrote: string[] = [];
  const kept: string[] = [];
  for (const [templateName, destName] of FILES) {
    const dest = path.join(cwd, destName);
    if (existsSync(dest)) {
      kept.push(destName);
      continue;
    }
    copyFileSync(path.join(templates, templateName), dest);
    wrote.push(destName);
  }
  if (wrote.length > 0) console.log(`Wrote ${wrote.join(", ")}.`);
  if (kept.length > 0) console.log(`Left existing ${kept.join(", ")} in place.`);
  if (wrote.length === 0 && kept.length === 0) console.log("Nothing to write.");
  return wrote;
}

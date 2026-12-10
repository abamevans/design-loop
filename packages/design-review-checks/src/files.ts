import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

import { ReviewError } from "./errors.ts";
import { directoryIgnored, pathIgnored } from "./ignore.ts";
import type { Config, SourceFile } from "./types.ts";

const SKIP_DIRECTORIES = new Set(["node_modules", ".git"]);

export function collectFiles(config: Config, cwd: string): SourceFile[] {
  const files: SourceFile[] = [];
  for (const root of config.scan.roots) {
    let stat;
    try {
      stat = statSync(root);
    } catch {
      throw new ReviewError(`Scan path not found: ${display(cwd, root)}`);
    }
    if (stat.isFile()) {
      consider(root, files, cwd, config);
    } else if (stat.isDirectory()) {
      walk(root, files, cwd, config);
    }
  }
  files.sort((a, b) => a.path.localeCompare(b.path));
  return files;
}

function walk(directory: string, files: SourceFile[], cwd: string, config: Config): void {
  const entries = readdirSync(directory, { withFileTypes: true }).sort((a, b) =>
    a.name.localeCompare(b.name),
  );
  for (const entry of entries) {
    if (entry.isSymbolicLink() || SKIP_DIRECTORIES.has(entry.name)) continue;
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      if (directoryIgnored(full, config)) continue;
      walk(full, files, cwd, config);
    } else if (entry.isFile()) consider(full, files, cwd, config);
  }
}

function consider(full: string, files: SourceFile[], cwd: string, config: Config): void {
  const absolute = path.resolve(full);
  if (pathIgnored(absolute, config)) return;
  const extension = path.extname(absolute).toLowerCase();
  if (!config.scan.extensions.has(extension)) return;
  files.push({
    path: display(cwd, absolute),
    text: readFileSync(absolute, "utf8"),
  });
}

function display(cwd: string, absolute: string): string {
  const relative = path.relative(cwd, absolute);
  if (relative.startsWith("..") || path.isAbsolute(relative)) return absolute;
  return relative.split(path.sep).join("/");
}

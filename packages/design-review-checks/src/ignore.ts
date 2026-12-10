import path from "node:path";

import type { Config, IgnoreRule } from "./types.ts";

export function compileIgnore(entry: string, directory: string): IgnoreRule {
  const posix = entry.split(path.sep).join("/");
  if (posix.includes("*") || posix.includes("?")) {
    return { prefix: null, glob: posix };
  }
  return { prefix: path.resolve(directory, entry), glob: null };
}

export function pathIgnored(absolute: string, config: Config): boolean {
  const configDir = path.dirname(config.path);
  const posixAbs = toPosix(path.resolve(absolute));
  const relative = toPosix(path.relative(configDir, absolute));
  for (const rule of config.scan.ignore) {
    if (rule.prefix) {
      const prefix = toPosix(rule.prefix);
      if (posixAbs === prefix || posixAbs.startsWith(`${prefix}/`)) return true;
    }
    if (rule.glob && !relative.startsWith("..") && matchGlob(rule.glob, relative)) return true;
  }
  return false;
}

export function directoryIgnored(absolute: string, config: Config): boolean {
  const posixAbs = toPosix(path.resolve(absolute));
  for (const rule of config.scan.ignore) {
    if (!rule.prefix) continue;
    const prefix = toPosix(rule.prefix);
    if (posixAbs === prefix || posixAbs.startsWith(`${prefix}/`)) return true;
  }
  return false;
}

export function matchGlob(pattern: string, value: string): boolean {
  const normalized = pattern.split(path.sep).join("/");
  const target = value.split(path.sep).join("/");
  let regex = "^";
  let index = 0;
  while (index < normalized.length) {
    if (normalized[index] === "*" && normalized[index + 1] === "*") {
      if (normalized[index + 2] === "/") {
        regex += "(?:.*/)?";
        index += 3;
        continue;
      }
      regex += ".*";
      index += 2;
      continue;
    }
    if (normalized[index] === "*") {
      regex += "[^/]*";
      index += 1;
      continue;
    }
    if (normalized[index] === "?") {
      regex += "[^/]";
      index += 1;
      continue;
    }
    regex += escapeRegExp(normalized[index] ?? "");
    index += 1;
  }
  regex += "$";
  return new RegExp(regex).test(target);
}

function toPosix(value: string): string {
  return value.split(path.sep).join("/");
}

function escapeRegExp(value: string): string {
  return value.replace(/[\\^$.*+?()[\]{}|]/g, "\\$&");
}

import { readFileSync } from "node:fs";
import path from "node:path";

import { parse } from "yaml";

import { ReviewError } from "./errors.ts";
import { compileIgnore } from "./ignore.ts";
import type { Config, Rule, Severity, TokenPrefixes } from "./types.ts";

const DESIGN_SYSTEM_RULES = new Set([
  "hardcoded-color",
  "hardcoded-spacing",
  "hardcoded-font-size",
  "unknown-component",
]);

const ACCESSIBILITY_RULES = new Set([
  "missing-label",
  "missing-alt",
  "clickable-div",
  "contrast",
]);

const COPY_RULES = new Set([
  "lorem-ipsum",
  "placeholder-text",
  "banned-phrase",
  "terminology",
]);

export function loadConfig(configPath: string): Config {
  const absoluteConfig = path.resolve(configPath);
  let text: string;
  try {
    text = readFileSync(absoluteConfig, "utf8");
  } catch {
    throw new ReviewError(`Config not found: ${configPath}`);
  }

  let parsed: unknown;
  try {
    parsed = parse(text);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw new ReviewError(`Could not parse ${configPath}: ${message}`);
  }
  if (!isRecord(parsed)) {
    throw new ReviewError(`${configPath} must be a map.`);
  }

  const directory = path.dirname(absoluteConfig);
  const failOn = severity(parsed.failOn, `${configPath}: failOn`);
  const scan = isRecord(parsed.scan) ? parsed.scan : null;
  if (!scan) throw new ReviewError(`${configPath}: scan must be a map.`);

  const roots = stringList(scan.roots, `${configPath}: scan.roots`).map((root) =>
    path.resolve(directory, root),
  );
  if (roots.length === 0) throw new ReviewError(`${configPath}: scan.roots must list a path.`);

  const extensions = new Set(
    stringList(scan.extensions, `${configPath}: scan.extensions`).map(normalizeExtension),
  );
  const ignore = (
    scan.ignore === undefined ? [] : stringList(scan.ignore, `${configPath}: scan.ignore`)
  ).map((item) => compileIgnore(item, directory));

  const designSystem = isRecord(parsed.designSystem) ? parsed.designSystem : null;
  if (!designSystem) throw new ReviewError(`${configPath}: designSystem must be a map.`);
  const tokensDisplay = requireString(designSystem.tokens, `${configPath}: designSystem.tokens`);
  const tokensPath = path.resolve(directory, tokensDisplay);

  const accessibility = isRecord(parsed.accessibility) ? parsed.accessibility : null;
  if (!accessibility) throw new ReviewError(`${configPath}: accessibility must be a map.`);

  const copy = isRecord(parsed.copy) ? parsed.copy : null;
  if (!copy) throw new ReviewError(`${configPath}: copy must be a map.`);
  const guidelinesDisplay = requireString(copy.guidelines, `${configPath}: copy.guidelines`);

  ignore.push(compileIgnore(tokensDisplay, directory));
  ignore.push(compileIgnore(guidelinesDisplay, directory));

  return {
    path: absoluteConfig,
    failOn,
    scan: { roots, extensions, ignore },
    designSystem: {
      tokensPath,
      tokensDisplay: displayPath(tokensDisplay),
      prefixes: readPrefixes(designSystem, `${configPath}: designSystem`),
      theme: readTheme(designSystem, `${configPath}: designSystem`),
      rules: rules(designSystem.rules, `${configPath}: designSystem.rules`, DESIGN_SYSTEM_RULES),
    },
    accessibility: {
      rules: rules(accessibility.rules, `${configPath}: accessibility.rules`, ACCESSIBILITY_RULES),
    },
    copy: {
      guidelinesPath: path.resolve(directory, guidelinesDisplay),
      guidelinesDisplay: displayPath(guidelinesDisplay),
      rules: rules(copy.rules, `${configPath}: copy.rules`, COPY_RULES),
    },
  };
}

function rules(value: unknown, label: string, known: Set<string>): Rule[] {
  if (!Array.isArray(value)) throw new ReviewError(`${label} must be a list.`);
  const seen = new Set<string>();
  return value.map((item, index) => {
    const where = `${label}[${index}]`;
    if (!isRecord(item)) throw new ReviewError(`${where} must be a map.`);
    const id = requireString(item.id, `${where}.id`);
    if (!known.has(id)) {
      throw new ReviewError(`${where}.id "${id}" is unknown. Expected one of: ${[...known].join(", ")}.`);
    }
    if (seen.has(id)) throw new ReviewError(`${label} lists "${id}" more than once.`);
    seen.add(id);
    const rule: Rule = { id, severity: severity(item.severity, `${where}.severity`) };
    if (id === "unknown-component") {
      rule.allow = stringList(item.allow, `${where}.allow`);
    } else if (item.allow !== undefined) {
      throw new ReviewError(`${where}.allow is only used by unknown-component.`);
    }
    if (id === "contrast") {
      const minRatio = item.minRatio === undefined ? 4.5 : item.minRatio;
      if (typeof minRatio !== "number" || !Number.isFinite(minRatio) || minRatio <= 0 || minRatio > 21) {
        throw new ReviewError(`${where}.minRatio must be a number from 0 to 21.`);
      }
      rule.minRatio = minRatio;
    } else if (item.minRatio !== undefined) {
      throw new ReviewError(`${where}.minRatio is only used by contrast.`);
    }
    return rule;
  });
}

function readPrefixes(designSystem: Record<string, unknown>, label: string): TokenPrefixes {
  if (designSystem.prefixes === undefined) {
    return { color: [], spacing: [], fontSize: [], radius: [] };
  }
  if (!isRecord(designSystem.prefixes)) throw new ReviewError(`${label}.prefixes must be a map.`);
  const prefixes = designSystem.prefixes;
  const known = ["color", "spacing", "fontSize", "radius"];
  for (const key of Object.keys(prefixes)) {
    if (!known.includes(key)) {
      throw new ReviewError(
        `${label}.prefixes.${key} is unknown. Expected one of: ${known.join(", ")}.`,
      );
    }
  }
  return {
    color: prefixList(prefixes.color, `${label}.prefixes.color`),
    spacing: prefixList(prefixes.spacing, `${label}.prefixes.spacing`),
    fontSize: prefixList(prefixes.fontSize, `${label}.prefixes.fontSize`),
    radius: prefixList(prefixes.radius, `${label}.prefixes.radius`),
  };
}

function prefixList(value: unknown, label: string): string[] {
  if (value === undefined) return [];
  return stringList(value, label).map((item) => {
    if (!item.startsWith("--")) throw new ReviewError(`${label} entries must start with --.`);
    return item;
  });
}

function readTheme(designSystem: Record<string, unknown>, label: string): string[] {
  if (designSystem.theme === undefined) return [];
  const theme = stringList(designSystem.theme, `${label}.theme`);
  for (const entry of theme) {
    if (/\s/.test(entry)) throw new ReviewError(`${label}.theme entries must be single class names.`);
  }
  return theme;
}

function severity(value: unknown, label: string): Severity {
  if (value === "blocker" || value === "warn") return value;
  throw new ReviewError(`${label} must be blocker or warn.`);
}

function requireString(value: unknown, label: string): string {
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new ReviewError(`${label} must be a non-empty string.`);
  }
  return value.trim();
}

function stringList(value: unknown, label: string): string[] {
  if (!Array.isArray(value)) throw new ReviewError(`${label} must be a list of strings.`);
  return value.map((item, index) => requireString(item, `${label}[${index}]`));
}

function normalizeExtension(extension: string): string {
  const lower = extension.toLowerCase();
  return lower.startsWith(".") ? lower : `.${lower}`;
}

function displayPath(value: string): string {
  return value.split(path.sep).join("/");
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

import { readFileSync } from "node:fs";

import { parse } from "yaml";

import { ReviewError } from "./errors.ts";
import type { Guidelines } from "./types.ts";

export function loadGuidelines(filePath: string, display: string): Guidelines {
  let text: string;
  try {
    text = readFileSync(filePath, "utf8");
  } catch {
    throw new ReviewError(`Content guidelines not found: ${display}`);
  }

  let parsed: unknown;
  try {
    parsed = parse(text);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw new ReviewError(`Could not parse ${display}: ${message}`);
  }

  if (!isRecord(parsed)) {
    throw new ReviewError(`${display} must be a map.`);
  }

  return {
    lorem: stringList(parsed.lorem, `${display}: lorem`),
    placeholders: stringList(parsed.placeholders, `${display}: placeholders`),
    banned: stringList(parsed.banned, `${display}: banned`),
    terminology: terminologyList(parsed.terminology, `${display}: terminology`),
  };
}

function stringList(value: unknown, label: string): string[] {
  if (!Array.isArray(value)) {
    throw new ReviewError(`${label} must be a list of strings.`);
  }
  return value.map((item, index) => {
    if (typeof item !== "string" || item.trim().length === 0) {
      throw new ReviewError(`${label}[${index}] must be a non-empty string.`);
    }
    return item.trim();
  });
}

function terminologyList(
  value: unknown,
  label: string,
): Array<{ avoid: string; prefer: string }> {
  if (!Array.isArray(value)) {
    throw new ReviewError(`${label} must be a list.`);
  }
  return value.map((item, index) => {
    if (!isRecord(item)) {
      throw new ReviewError(`${label}[${index}] must be a map with avoid and prefer.`);
    }
    const avoid = item.avoid;
    const prefer = item.prefer;
    if (typeof avoid !== "string" || avoid.trim().length === 0) {
      throw new ReviewError(`${label}[${index}].avoid must be a non-empty string.`);
    }
    if (typeof prefer !== "string" || prefer.trim().length === 0) {
      throw new ReviewError(`${label}[${index}].prefer must be a non-empty string.`);
    }
    return { avoid: avoid.trim(), prefer: prefer.trim() };
  });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

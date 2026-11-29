import { readFileSync, writeFileSync } from "node:fs";

import { ReviewError } from "./errors.ts";
import { uniqueFindings } from "./report.ts";
import type { Finding } from "./types.ts";

export interface BaselineEntry {
  file: string;
  rule: string;
  message: string;
  count: number;
}

export interface Baseline {
  version: 1;
  findings: BaselineEntry[];
}

export function toBaseline(findings: Finding[]): Baseline {
  const counts = new Map<string, BaselineEntry>();
  for (const item of uniqueFindings(findings)) {
    const key = fingerprint(item.file, item.rule, item.message);
    const existing = counts.get(key);
    if (existing) {
      existing.count += 1;
      continue;
    }
    counts.set(key, { file: item.file, rule: item.rule, message: item.message, count: 1 });
  }
  const list = [...counts.values()].sort(byEntry);
  return { version: 1, findings: list };
}

export function applyBaseline(
  findings: Finding[],
  baseline: Baseline,
): { fresh: Finding[]; suppressed: number } {
  const caps = new Map<string, number>();
  for (const entry of baseline.findings) {
    caps.set(fingerprint(entry.file, entry.rule, entry.message), entry.count);
  }
  const seen = new Map<string, number>();
  const fresh: Finding[] = [];
  let suppressed = 0;
  const ordered = uniqueFindings(findings).sort(
    (a, b) => a.file.localeCompare(b.file) || a.line - b.line || a.rule.localeCompare(b.rule),
  );
  for (const item of ordered) {
    const key = fingerprint(item.file, item.rule, item.message);
    const used = seen.get(key) ?? 0;
    const cap = caps.get(key) ?? 0;
    if (used < cap) {
      seen.set(key, used + 1);
      suppressed += 1;
      continue;
    }
    fresh.push(item);
  }
  return { fresh, suppressed };
}

export function loadBaseline(filePath: string, display = filePath): Baseline {
  let text: string;
  try {
    text = readFileSync(filePath, "utf8");
  } catch {
    throw new ReviewError(`No baseline at ${display}. Record one with --update-baseline.`);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw new ReviewError(`Could not parse baseline ${display}: ${message}`);
  }
  if (!isRecord(parsed) || parsed.version !== 1 || !Array.isArray(parsed.findings)) {
    throw new ReviewError(`${display} is not a design-review baseline.`);
  }

  const seen = new Set<string>();
  const findings = parsed.findings.map((item, index) => {
    const where = `${display} findings[${index}]`;
    if (!isRecord(item)) throw new ReviewError(`${where} must be a map.`);
    const file = requireText(item.file, `${where}.file`);
    const rule = requireText(item.rule, `${where}.rule`);
    const message = requireText(item.message, `${where}.message`);
    const count = item.count;
    if (typeof count !== "number" || !Number.isInteger(count) || count < 1) {
      throw new ReviewError(`${where}.count must be an integer of 1 or more.`);
    }
    const key = fingerprint(file, rule, message);
    if (seen.has(key)) throw new ReviewError(`${display} lists the same finding more than once.`);
    seen.add(key);
    return { file, rule, message, count };
  });
  return { version: 1, findings };
}

export function saveBaseline(filePath: string, findings: Finding[]): void {
  const text = `${JSON.stringify(toBaseline(findings), null, 2)}\n`;
  writeFileSync(filePath, text, "utf8");
}

function fingerprint(file: string, rule: string, message: string): string {
  return `${file}\0${rule}\0${message}`;
}

function byEntry(a: BaselineEntry, b: BaselineEntry): number {
  return a.file.localeCompare(b.file) || a.rule.localeCompare(b.rule) || a.message.localeCompare(b.message);
}

function requireText(value: unknown, label: string): string {
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new ReviewError(`${label} must be a non-empty string.`);
  }
  return value;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

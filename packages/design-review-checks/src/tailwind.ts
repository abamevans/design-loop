import { colorLiterals, lengthLiterals, type NormalizedColor } from "./color.ts";
import { isFontSizeProperty, isRadiusProperty, isSpacingProperty } from "./properties.ts";
import { lineOf, stringLiterals } from "./source.ts";

export interface UtilityUse {
  line: number;
  /** Class without variants. This is what theme entries match. */
  label: string;
  arbitrary: boolean;
  kind: "spacing" | "color" | "font" | "radius";
  colors: NormalizedColor[];
  lengths: string[];
}

const SPACING_HEADS = [
  "scroll-mx",
  "scroll-my",
  "scroll-px",
  "scroll-py",
  "scroll-mt",
  "scroll-mr",
  "scroll-mb",
  "scroll-ml",
  "scroll-pt",
  "scroll-pr",
  "scroll-pb",
  "scroll-pl",
  "gap-x",
  "gap-y",
  "space-x",
  "space-y",
  "inset-x",
  "inset-y",
  "px",
  "py",
  "pt",
  "pr",
  "pb",
  "pl",
  "ps",
  "pe",
  "mx",
  "my",
  "mt",
  "mr",
  "mb",
  "ml",
  "ms",
  "me",
  "gap",
  "inset",
  "top",
  "right",
  "bottom",
  "left",
  "p",
  "m",
].sort((a, b) => b.length - a.length);

const COLOR_HEADS = [
  "border-x",
  "border-y",
  "border-t",
  "border-r",
  "border-b",
  "border-l",
  "border-s",
  "border-e",
  "ring-offset",
  "placeholder",
  "decoration",
  "outline",
  "border",
  "shadow",
  "divide",
  "accent",
  "stroke",
  "caret",
  "ring",
  "fill",
  "from",
  "via",
  "bg",
  "to",
].sort((a, b) => b.length - a.length);

const FONT_SIZES = new Set([
  "xs",
  "sm",
  "base",
  "lg",
  "xl",
  "2xl",
  "3xl",
  "4xl",
  "5xl",
  "6xl",
  "7xl",
  "8xl",
  "9xl",
]);

const TEXT_LAYOUT = new Set([
  "left",
  "right",
  "center",
  "justify",
  "start",
  "end",
  "wrap",
  "nowrap",
  "balance",
  "pretty",
  "ellipsis",
  "clip",
]);

const BORDER_STYLES = new Set(["solid", "dashed", "dotted", "double", "none", "hidden"]);

const BG_SKIP = new Set([
  "none",
  "auto",
  "cover",
  "contain",
  "center",
  "top",
  "bottom",
  "left",
  "right",
  "repeat",
  "no-repeat",
  "repeat-x",
  "repeat-y",
  "repeat-round",
  "repeat-space",
  "fixed",
  "local",
  "scroll",
]);

interface Classified {
  kind: UtilityUse["kind"];
  colors: NormalizedColor[];
  lengths: string[];
}

export function matchesTheme(label: string, theme: string[]): boolean {
  for (const entry of theme) {
    if (entry.endsWith("*")) {
      if (label.includes("[")) continue;
      const prefix = entry.slice(0, -1);
      if (prefix.length > 0 && label.startsWith(prefix)) return true;
      continue;
    }
    if (label === entry) return true;
  }
  return false;
}

export function findUtilities(source: string, options: { named: boolean }): UtilityUse[] {
  const masked = maskComments(source);
  const uses: UtilityUse[] = [];
  const utility =
    /(?:^|[^A-Za-z0-9_-])(-?[a-zA-Z][\w-]*)-\[([^\]]+)\]/g;
  for (const match of masked.matchAll(utility)) {
    const head = match[1];
    const raw = match[2];
    if (!head || raw === undefined) continue;
    const at = (match.index ?? 0) + match[0].lastIndexOf(head);
    pushClassified(uses, source, at, `${head}-[${raw}]`, true, classifyArbitrary(head, raw));
  }

  const property =
    /(?:^|[^A-Za-z0-9_-])\[([A-Za-z][\w-]*)\:([^\]]+)\]/g;
  for (const match of masked.matchAll(property)) {
    const name = match[1];
    const raw = match[2];
    if (!name || raw === undefined) continue;
    const at = match.index ?? 0;
    pushClassified(uses, source, at, `[${name}:${raw}]`, true, classifyProperty(name, raw));
  }

  if (options.named) {
    for (const snippet of stringLiterals(source)) {
      collectNamed(snippet.text, snippet.start, source, uses);
    }
    for (const match of masked.matchAll(/@apply\s+([^;]+);/g)) {
      const body = match[1] ?? "";
      const bodyStart = (match.index ?? 0) + match[0].indexOf(body);
      collectNamed(body, bodyStart, source, uses);
    }
  }

  return uses;
}

function pushClassified(
  uses: UtilityUse[],
  source: string,
  index: number,
  label: string,
  arbitrary: boolean,
  classified: Classified[],
): void {
  const line = lineOf(source, index);
  for (const item of classified) {
    uses.push({ line, label, arbitrary, kind: item.kind, colors: item.colors, lengths: item.lengths });
  }
}

function collectNamed(text: string, start: number, source: string, uses: UtilityUse[]): void {
  for (const match of text.matchAll(/[^\s]+/g)) {
    const token = match[0] ?? "";
    if (token.includes("[") || token.includes("]")) continue;
    const label = bareClass(token);
    const kind = classifyNamed(label);
    if (!kind) continue;
    uses.push({
      line: lineOf(source, start + (match.index ?? 0)),
      label,
      arbitrary: false,
      kind,
      colors: [],
      lengths: [],
    });
  }
}

function classifyArbitrary(head: string, rawValue: string): Classified[] {
  const name = head.startsWith("-") ? head.slice(1) : head;
  if (isRadiusHead(name)) return [{ kind: "radius", colors: [], lengths: [] }];
  const value = normalizeArbitrary(rawValue);
  if (isPureToken(value)) return [];
  const colors = colorLiterals(value);
  const lengths = lengthLiterals(value);
  if (isSpacingHead(name)) {
    return lengths.length > 0 ? [{ kind: "spacing", colors: [], lengths }] : [];
  }
  if (name === "text") {
    const found: Classified[] = [];
    if (lengths.length > 0) found.push({ kind: "font", colors: [], lengths });
    if (colors.length > 0) found.push({ kind: "color", colors, lengths: [] });
    return found;
  }
  if (name === "font") {
    return lengths.length > 0 ? [{ kind: "font", colors: [], lengths }] : [];
  }
  if (isColorHead(name) && colors.length > 0) return [{ kind: "color", colors, lengths: [] }];
  return [];
}

function classifyProperty(property: string, rawValue: string): Classified[] {
  if (isRadiusProperty(property)) return [{ kind: "radius", colors: [], lengths: [] }];
  const value = normalizeArbitrary(rawValue);
  if (isPureToken(value)) return [];
  const colors = colorLiterals(value);
  const lengths = lengthLiterals(value);
  const found: Classified[] = [];
  if (isSpacingProperty(property) && lengths.length > 0) {
    found.push({ kind: "spacing", colors: [], lengths });
  }
  if (isFontSizeProperty(property) && lengths.length > 0) {
    found.push({ kind: "font", colors: [], lengths });
  }
  if (colors.length > 0) found.push({ kind: "color", colors, lengths: [] });
  return found;
}

function classifyNamed(label: string): UtilityUse["kind"] | null {
  if (label.length === 0 || label.includes("[")) return null;
  if (isRadiusHead(label)) return "radius";
  const spacing = splitHead(label, SPACING_HEADS);
  if (spacing && spacing.suffix.length > 0 && spacing.suffix !== "auto") return "spacing";
  if (label.startsWith("text-")) {
    const suffix = label.slice("text-".length);
    if (suffix.length === 0 || TEXT_LAYOUT.has(suffix) || suffix === "inherit" || suffix === "current") {
      return null;
    }
    if (FONT_SIZES.has(suffix)) return "font";
    return "color";
  }
  const color = splitHead(label, COLOR_HEADS);
  if (!color || color.suffix.length === 0) return null;
  if (color.head === "bg") return isBackgroundSkip(color.suffix) ? null : "color";
  if (color.head === "divide" && (color.suffix === "x" || color.suffix === "y")) return null;
  if (color.suffix === "inherit" || color.suffix === "current") return null;
  if (isNonColorSuffix(color.suffix)) return null;
  return "color";
}

function isRadiusHead(name: string): boolean {
  return name === "rounded" || name.startsWith("rounded-");
}

function isSpacingHead(name: string): boolean {
  return splitHead(name, SPACING_HEADS)?.suffix === "";
}

function isColorHead(name: string): boolean {
  return splitHead(name, COLOR_HEADS)?.suffix === "" || name === "text";
}

function splitHead(name: string, heads: string[]): { head: string; suffix: string } | null {
  for (const head of heads) {
    if (name === head) return { head, suffix: "" };
    if (name.startsWith(`${head}-`)) return { head, suffix: name.slice(head.length + 1) };
  }
  return null;
}

function isBackgroundSkip(suffix: string): boolean {
  if (BG_SKIP.has(suffix)) return true;
  return (
    suffix.startsWith("gradient-") ||
    suffix.startsWith("clip-") ||
    suffix.startsWith("origin-") ||
    suffix.startsWith("blend-") ||
    suffix.startsWith("repeat")
  );
}

function isNonColorSuffix(suffix: string): boolean {
  return BORDER_STYLES.has(suffix) || /^\d+(\.\d+)?$/.test(suffix);
}

function bareClass(token: string): string {
  const parts = token.trim().split(":");
  let last = parts[parts.length - 1] ?? token.trim();
  if (last.startsWith("!")) last = last.slice(1);
  return last;
}

function normalizeArbitrary(value: string): string {
  const saved: string[] = [];
  const parked = value.replace(/var\(\s*--[A-Za-z0-9_-]+\s*\)|--[A-Za-z0-9_-]+/gi, (token) => {
    saved.push(token);
    return `\u0000${saved.length - 1}\u0000`;
  });
  return parked.replace(/_/g, " ").replace(/\u0000(\d+)\u0000/g, (_match, index: string) => {
    return saved[Number(index)] ?? "";
  });
}

function isPureToken(value: string): boolean {
  const text = value.trim();
  return (
    /^var\(\s*--[A-Za-z0-9-]+\s*\)$/i.test(text) ||
    /^--[A-Za-z0-9-]+$/.test(text) ||
    /^theme\([^()]+\)$/.test(text)
  );
}

function maskComments(source: string): string {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, (comment) => comment.replace(/[^\n]/g, " "))
    .replace(/(^|[^:])\/\/[^\n]*/g, (comment) => comment.replace(/[^\n]/g, " "));
}

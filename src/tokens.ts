import { readFileSync } from "node:fs";

import { colorLiterals, opaqueHex } from "./color.ts";
import { ReviewError } from "./errors.ts";
import type { TokenPrefixes } from "./types.ts";

const BUILTIN_RADIUS_PREFIXES = ["--radius-", "--radii-", "--rounded-"];

export interface TokenSet {
  display: string;
  color: Map<string, string>;
  spacing: Map<string, string>;
  font: Map<string, string>;
  colorsByName: Map<string, string>;
  radiusPrefixes: string[];
}

export function loadTokens(filePath: string, display: string, prefixes?: TokenPrefixes): TokenSet {
  let text: string;
  try {
    text = readFileSync(filePath, "utf8");
  } catch {
    throw new ReviewError(`Tokens file not found: ${display}`);
  }

  const radiusPrefixes = [...BUILTIN_RADIUS_PREFIXES, ...(prefixes?.radius ?? [])];
  const tokens: TokenSet = {
    display,
    color: new Map(),
    spacing: new Map(),
    font: new Map(),
    colorsByName: new Map(),
    radiusPrefixes,
  };

  for (const match of text.matchAll(/(--[A-Za-z0-9-]+)\s*:\s*([^;]+);/g)) {
    const name = match[1];
    const rawValue = match[2];
    if (!name || rawValue === undefined) continue;
    const value = rawValue.replace(/!important/gi, "").trim();
    const kind = category(name, value, prefixes, radiusPrefixes);
    if (kind === "color") {
      const hex = opaqueHex(value) ?? colorLiterals(value).find((color) => color.hex)?.hex;
      if (!hex) continue;
      if (!tokens.color.has(hex)) tokens.color.set(hex, name);
      tokens.colorsByName.set(name, hex);
    } else if (kind === "spacing") {
      const key = value.toLowerCase();
      if (!tokens.spacing.has(key)) tokens.spacing.set(key, name);
    } else if (kind === "radius") {
      continue;
    } else if (kind === "font") {
      const key = value.toLowerCase();
      if (!tokens.font.has(key)) tokens.font.set(key, name);
    }
  }

  if (tokens.color.size === 0 && tokens.spacing.size === 0 && tokens.font.size === 0) {
    throw new ReviewError(`No tokens found in ${display}.`);
  }

  return tokens;
}

export function resolveColor(value: string, tokens: TokenSet): { raw: string; hex: string } | null {
  const trimmed = value.trim();
  const direct = opaqueHex(trimmed) ?? colorLiterals(trimmed).find((color) => color.hex);
  if (typeof direct === "string") return { raw: trimmed, hex: direct };
  if (direct?.hex) return { raw: direct.raw, hex: direct.hex };

  const variable = trimmed.match(/^var\(\s*(--[A-Za-z0-9-]+)\s*(?:,[\s\S]*)?\)$/);
  const name = variable?.[1];
  if (!name) return null;
  const hex = tokens.colorsByName.get(name);
  if (!hex) return null;
  return { raw: trimmed, hex };
}

export function spacingTokenFor(tokens: TokenSet, length: string): string | undefined {
  const name = tokens.spacing.get(length.toLowerCase());
  if (!name || isRadiusTokenName(name, tokens.radiusPrefixes)) return undefined;
  return name;
}

export function fontTokenFor(tokens: TokenSet, length: string): string | undefined {
  return tokens.font.get(length.toLowerCase());
}

export function isRadiusTokenName(name: string, extraPrefixes: string[]): boolean {
  const lower = name.toLowerCase();
  for (const prefix of extraPrefixes) {
    if (prefix.length > 0 && lower.startsWith(prefix.toLowerCase())) return true;
  }
  const body = lower.startsWith("--") ? lower.slice(2) : lower;
  return /(^|-)(radius|radii|rounded)(-|$)/.test(body);
}

function category(
  name: string,
  value: string,
  prefixes: TokenPrefixes | undefined,
  radiusPrefixes: string[],
): "color" | "spacing" | "font" | "radius" | "other" {
  const tokenName = name.toLowerCase();
  if (isRadiusTokenName(name, radiusPrefixes)) return "radius";
  if (hasPrefix(tokenName, prefixes?.fontSize) || tokenName.includes("font-size") || tokenName.includes("fontsize")) {
    return "font";
  }
  if (hasPrefix(tokenName, prefixes?.color) || tokenName.includes("color") || tokenName.includes("colour")) {
    return "color";
  }
  if (hasPrefix(tokenName, prefixes?.spacing) || tokenName.includes("space") || tokenName.includes("gap")) {
    return "spacing";
  }
  if (opaqueHex(value) || colorLiterals(value).some((color) => color.hex)) return "color";
  if (/^\d*\.?\d+(px|rem|em)$/i.test(value)) return "spacing";
  return "other";
}

function hasPrefix(name: string, prefixes: string[] | undefined): boolean {
  if (!prefixes) return false;
  return prefixes.some((prefix) => prefix.length > 0 && name.startsWith(prefix.toLowerCase()));
}

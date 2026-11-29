import { readFileSync } from "node:fs";

import { colorLiterals, opaqueHex } from "./color.ts";
import { ReviewError } from "./errors.ts";

export interface TokenSet {
  display: string;
  color: Map<string, string>;
  spacing: Map<string, string>;
  font: Map<string, string>;
  colorsByName: Map<string, string>;
}

export function loadTokens(filePath: string, display: string): TokenSet {
  let text: string;
  try {
    text = readFileSync(filePath, "utf8");
  } catch {
    throw new ReviewError(`Tokens file not found: ${display}`);
  }

  const tokens: TokenSet = {
    display,
    color: new Map(),
    spacing: new Map(),
    font: new Map(),
    colorsByName: new Map(),
  };

  for (const match of text.matchAll(/(--[A-Za-z0-9-]+)\s*:\s*([^;]+);/g)) {
    const name = match[1];
    const rawValue = match[2];
    if (!name || rawValue === undefined) continue;
    const value = rawValue.replace(/!important/gi, "").trim();
    const kind = category(name, value);
    if (kind === "color") {
      const hex = opaqueHex(value) ?? colorLiterals(value).find((color) => color.hex)?.hex;
      if (!hex) continue;
      if (!tokens.color.has(hex)) tokens.color.set(hex, name);
      tokens.colorsByName.set(name, hex);
    } else if (kind === "spacing") {
      const key = value.toLowerCase();
      if (!tokens.spacing.has(key)) tokens.spacing.set(key, name);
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

function category(name: string, value: string): "color" | "spacing" | "font" | "other" {
  const tokenName = name.toLowerCase();
  if (tokenName.includes("font-size") || tokenName.includes("fontsize")) return "font";
  if (tokenName.includes("color") || tokenName.includes("colour")) return "color";
  if (tokenName.includes("space") || tokenName.includes("gap")) return "spacing";
  if (opaqueHex(value) || colorLiterals(value).some((color) => color.hex)) return "color";
  if (/^\d*\.?\d+(px|rem|em)$/i.test(value)) return "spacing";
  return "other";
}

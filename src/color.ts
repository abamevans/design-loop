/** A color we can compare to a token or run through the contrast formula. */
export interface NormalizedColor {
  /** Source text, such as `#fff` or `rgb(0, 0, 0)`. */
  raw: string;
  /** Lowercase `#rrggbb`. Absent when the color is not opaque. */
  hex: string | null;
}

const HEX =
  /#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{4}|[0-9a-fA-F]{3})(?![0-9a-fA-F])/g;
const RGB =
  /rgba?\(\s*(\d{1,3})(?:\s*,\s*|\s+)(\d{1,3})(?:\s*,\s*|\s+)(\d{1,3})\s*(?:(?:,|\/)\s*([0-9.]+%?)\s*)?\)/gi;
const HSL = /hsla?\([^)]*\)/gi;

export function colorLiterals(value: string): NormalizedColor[] {
  const found: NormalizedColor[] = [];
  for (const match of value.matchAll(HEX)) {
    const raw = match[0] ?? "";
    found.push({ raw, hex: opaqueHex(raw) });
  }
  for (const match of value.matchAll(RGB)) {
    found.push({ raw: match[0] ?? "", hex: rgbToHex(match) });
  }
  for (const match of value.matchAll(HSL)) {
    found.push({ raw: match[0] ?? "", hex: null });
  }
  return found.filter((color) => color.raw.length > 0);
}

/** `#rgb`, `#rrggbb`, and opaque `#rrggbbaa` become `#rrggbb`. */
export function opaqueHex(raw: string): string | null {
  const body = raw.startsWith("#") ? raw.slice(1) : raw;
  let expanded = body;
  if (expanded.length === 3 || expanded.length === 4) {
    expanded = expanded
      .split("")
      .map((channel) => channel + channel)
      .join("");
  }
  if (expanded.length !== 6 && expanded.length !== 8) return null;
  if (expanded.length === 8 && expanded.slice(6).toLowerCase() !== "ff") return null;
  return `#${expanded.slice(0, 6).toLowerCase()}`;
}

export function lengthLiterals(value: string): string[] {
  const lengths: string[] = [];
  for (const match of value.matchAll(/(\d*\.?\d+)(px|rem|em)\b/gi)) {
    const number = match[1];
    const unit = match[2];
    if (!number || !unit || Number(number) === 0) continue;
    lengths.push(`${number}${unit.toLowerCase()}`);
  }
  return lengths;
}

/**
 * WCAG 2 contrast ratio.
 * https://www.w3.org/TR/WCAG21/#dfn-contrast-ratio
 */
export function contrastRatio(foreground: string, background: string): number | null {
  const fg = relativeLuminance(foreground);
  const bg = relativeLuminance(background);
  if (fg === null || bg === null) return null;
  const lighter = Math.max(fg, bg);
  const darker = Math.min(fg, bg);
  return (lighter + 0.05) / (darker + 0.05);
}

function relativeLuminance(hex: string): number | null {
  const body = hex.startsWith("#") ? hex.slice(1) : hex;
  if (!/^[0-9a-f]{6}$/i.test(body)) return null;
  const channels = [0, 2, 4].map((index) => {
    const channel = Number.parseInt(body.slice(index, index + 2), 16) / 255;
    // WCAG 2 sRGB threshold is 0.03928.
    return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  const [red, green, blue] = channels;
  if (red === undefined || green === undefined || blue === undefined) return null;
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function rgbToHex(match: RegExpMatchArray): string | null {
  const red = channel(match[1]);
  const green = channel(match[2]);
  const blue = channel(match[3]);
  if (red === null || green === null || blue === null) return null;
  if (match[4] !== undefined && !isOpaqueAlpha(match[4])) return null;
  return `#${toHex(red)}${toHex(green)}${toHex(blue)}`;
}

function isOpaqueAlpha(alpha: string): boolean {
  if (alpha.endsWith("%")) {
    const percent = Number(alpha.slice(0, -1));
    return Number.isFinite(percent) && percent >= 100;
  }
  const value = Number(alpha);
  return Number.isFinite(value) && value >= 1;
}

function channel(value: string | undefined): number | null {
  if (value === undefined) return null;
  const number = Number(value);
  if (!Number.isInteger(number) || number < 0 || number > 255) return null;
  return number;
}

function toHex(value: number): string {
  return value.toString(16).padStart(2, "0");
}

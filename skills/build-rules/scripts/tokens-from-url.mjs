// Reads a page and its linked stylesheets and writes tokens.css.
// It keeps CSS custom properties, then colors, font families, font sizes,
// radii, and spacing. It does not infer components.
//
// node skills/build-rules/scripts/tokens-from-url.mjs <url-or-html-file> --out tokens.css --report report.md
// node skills/build-rules/scripts/tokens-from-url.mjs --check

import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));

const COLOR_PROPS = new Set([
  "color",
  "background",
  "background-color",
  "border-color",
  "outline-color",
  "fill",
  "stroke",
  "caret-color",
]);
const SPACE_PROPS = new Set([
  "margin",
  "margin-top",
  "margin-right",
  "margin-bottom",
  "margin-left",
  "padding",
  "padding-top",
  "padding-right",
  "padding-bottom",
  "padding-left",
  "gap",
  "row-gap",
  "column-gap",
  "inset",
]);
const SKIP_WORDS = new Set([
  "inherit",
  "initial",
  "unset",
  "revert",
  "revert-layer",
  "none",
  "auto",
  "normal",
  "transparent",
  "currentcolor",
]);

export function stripComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, "");
}

function cleanValue(value) {
  return value.replace(/!important/gi, "").replace(/\s+/g, " ").trim();
}

function declarations(css) {
  const found = [];
  const re = /(?:^|[{;])\s*(--[A-Za-z0-9-]+|[A-Za-z-]+)\s*:\s*([^;{}]+)/g;
  let match;
  const source = stripComments(css);
  while ((match = re.exec(source))) {
    found.push({ prop: match[1].toLowerCase(), value: cleanValue(match[2]) });
  }
  return found;
}

function hasConcreteValue(tokens, value) {
  for (const existing of tokens.values()) {
    if (existing === value) return true;
  }
  return false;
}

function nextName(tokens, prefix) {
  let i = 1;
  while (tokens.has(`${prefix}${i}`)) i += 1;
  return `${prefix}${i}`;
}

function addGenerated(tokens, prefix, value) {
  if (!value || hasConcreteValue(tokens, value)) return;
  tokens.set(nextName(tokens, prefix), value);
}

function lengths(value) {
  const found = [];
  const re = /-?(?:\d+\.\d+|\d+|\.\d+)(?:px|rem|em|%)|\b0\b/g;
  let match;
  while ((match = re.exec(value))) found.push(match[0]);
  return found;
}

function colors(value) {
  const found = [];
  const re = /#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{4}|[0-9a-fA-F]{3})\b|rgba?\([^)]+\)|hsla?\([^)]+\)/g;
  let match;
  while ((match = re.exec(value))) found.push(match[0].toLowerCase().replace(/\s+/g, ""));
  return found;
}

export function extractDeclarations(css, notes, tokens) {
  const decls = declarations(css);
  let sawMedia = /@media\b/i.test(css);
  let sawGradient = false;
  for (const { prop, value } of decls) {
    if (!value || SKIP_WORDS.has(value.toLowerCase())) continue;
    if (prop.startsWith("--")) {
      if (/^var\(--[A-Za-z0-9-]+\)$/.test(value)) {
        notes.push(`${prop} points at ${value}, which this pass did not resolve`);
        continue;
      }
      if (!tokens.has(prop)) tokens.set(prop, value);
      continue;
    }
    const varUse = value.match(/var\(--[A-Za-z0-9-]+\)/g);
    if (varUse) {
      for (const ref of varUse) {
        const name = ref.slice(4, -1);
        if (!tokens.has(name)) notes.push(`${prop} uses ${ref}, which was not defined in the CSS that was read`);
      }
    }
    if (/^var\(--[A-Za-z0-9-]+\)$/.test(value)) continue;
    if (/gradient\s*\(/i.test(value)) {
      sawGradient = true;
      continue;
    }
    if (COLOR_PROPS.has(prop)) {
      for (const color of colors(value)) addGenerated(tokens, "--color-", color);
    } else if (prop === "font-family") {
      addGenerated(tokens, "--font-", value);
    } else if (prop === "font-size") {
      for (const size of lengths(value)) addGenerated(tokens, "--font-size-", size);
    } else if (prop === "border-radius" || prop.endsWith("-radius")) {
      for (const radius of lengths(value)) addGenerated(tokens, "--radius-", radius);
    } else if (SPACE_PROPS.has(prop)) {
      for (const space of lengths(value)) addGenerated(tokens, "--space-", space);
    }
  }
  if (sawMedia) notes.push("Media-query values were included. This pass does not say which breakpoint they belong to.");
  if (sawGradient) notes.push("A gradient was seen. It was not turned into color tokens.");
  return tokens;
}

function attr(tag, name) {
  const double = tag.match(new RegExp(name + '\\s*=\\s*"([^"]*)"', "i"));
  if (double) return double[1];
  const single = tag.match(new RegExp(name + "\\s*=\\s*'([^']*)'", "i"));
  if (single) return single[1];
  const bare = tag.match(new RegExp(name + "\\s*=\\s*([^\\s>]+)", "i"));
  return bare ? bare[1] : "";
}

export function htmlAssets(html) {
  const hrefs = [];
  const linkRe = /<link\b[^>]*>/gi;
  let link;
  while ((link = linkRe.exec(html))) {
    const tag = link[0];
    const rel = attr(tag, "rel");
    if (!/\bstylesheet\b/i.test(rel)) continue;
    const href = attr(tag, "href");
    if (href) hrefs.push(href);
  }
  const styles = [];
  const styleRe = /<style\b[^>]*>([\s\S]*?)<\/style>/gi;
  let style;
  while ((style = styleRe.exec(html))) styles.push(style[1]);
  const tagRe = /<[^>]+>/g;
  let tag;
  while ((tag = tagRe.exec(html))) {
    const inline = attr(tag[0], "style");
    if (inline) styles.push(`inline { ${inline} }`);
  }
  return { hrefs, css: styles.join("\n") };
}

export async function tokensFromDocument({ html, baseUrl, loadText }) {
  const tokens = new Map();
  const notes = [];
  const assets = htmlAssets(html);
  extractDeclarations(assets.css, notes, tokens);
  for (const href of assets.hrefs) {
    let url;
    try {
      url = new URL(href, baseUrl).href;
    } catch {
      notes.push(`Could not resolve stylesheet ${href}`);
      continue;
    }
    try {
      const css = await loadText(url);
      extractDeclarations(css, notes, tokens);
    } catch (error) {
      notes.push(`Could not read ${href}: ${error.message}`);
    }
  }
  notes.push("Components, component recipes, and layout were not inferred.");
  notes.push("Shadows and motion were not inferred.");
  return { tokens, notes };
}

export function toCss(result, sourceName) {
  const lines = [
    `/* Generated from ${sourceName}. Check the names before you build on them. */`,
    ":root {",
  ];
  for (const name of [...result.tokens.keys()].sort()) {
    lines.push(`  ${name}: ${result.tokens.get(name)};`);
  }
  lines.push("}", "");
  return lines.join("\n");
}

export function toReport(result, sourceName) {
  const counts = { custom: 0, color: 0, font: 0, fontSize: 0, radius: 0, space: 0 };
  for (const name of result.tokens.keys()) {
    if (name.startsWith("--font-size-")) counts.fontSize += 1;
    else if (name.startsWith("--font-")) counts.font += 1;
    else if (name.startsWith("--color-")) counts.color += 1;
    else if (name.startsWith("--radius-")) counts.radius += 1;
    else if (name.startsWith("--space-")) counts.space += 1;
    else counts.custom += 1;
  }
  const lines = [
    `Source: ${sourceName}`,
    `Tokens written: ${result.tokens.size}`,
    "",
    "Found",
    `- Custom properties: ${counts.custom}`,
    `- Colors: ${counts.color}`,
    `- Font families: ${counts.font}`,
    `- Font sizes: ${counts.fontSize}`,
    `- Radii: ${counts.radius}`,
    `- Spacing: ${counts.space}`,
    "",
    "Could not infer",
  ];
  const unique = [...new Set(result.notes)];
  for (const note of unique) lines.push(`- ${note}`);
  if (unique.length === 0) lines.push("- Nothing further was flagged.");
  lines.push("");
  return lines.join("\n");
}

function expectToken(result, name, value) {
  const got = result.tokens.get(name);
  if (got !== value) throw new Error(`${name} was ${got}, expected ${value}`);
}

function assertHasValue(result, value) {
  if (![...result.tokens.values()].includes(value)) throw new Error(`missing value ${value}`);
}

async function check() {
  const fixtureDir = path.join(here, "fixtures/sample-page");
  const htmlPath = path.join(fixtureDir, "index.html");
  const html = readFileSync(htmlPath, "utf8");
  const result = await tokensFromDocument({
    html,
    baseUrl: pathToFileURL(htmlPath).href,
    loadText: async (url) => readFileSync(fileURLToPath(url), "utf8"),
  });
  expectToken(result, "--color-ink", "#1c1917");
  expectToken(result, "--space-md", "16px");
  expectToken(result, "--radius-card", "8px");
  expectToken(result, "--font-sans", '"Source Sans 3", sans-serif');
  expectToken(result, "--font-size-body", "1rem");
  assertHasValue(result, "#112233");
  assertHasValue(result, "18px");
  assertHasValue(result, "12px");
  assertHasValue(result, "4px");
  assertHasValue(result, "24px");
  assertHasValue(result, "#f6f4f0");
  assertHasValue(result, "rgb(28,25,23)");
  assertHasValue(result, "8px");
  if ([...result.tokens.values()].some((value) => value.includes("gradient"))) {
    throw new Error("a gradient became a token");
  }
  const report = toReport(result, "index.html");
  for (const line of [
    "Components, component recipes, and layout were not inferred.",
    "A gradient was seen.",
    "var(--color-not-defined)",
    "missing.css",
    "Media-query values were included.",
  ]) {
    if (!report.includes(line) && !result.notes.some((note) => note.includes(line))) {
      throw new Error(`report missed ${line}`);
    }
  }
  if (!report.includes("Could not infer")) throw new Error("report has no gap section");
  const css = toCss(result, "index.html");
  if (!css.includes("--color-ink: #1c1917;")) throw new Error("css output dropped a custom property");
  console.log("url token fixture passed.");
}

async function fetchText(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
  return response.text();
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  if (process.argv.includes("--check")) {
    check().catch((error) => {
      console.error(error.message);
      process.exit(1);
    });
  } else {
    const input = process.argv[2];
    if (!input || input.startsWith("--")) {
      console.error("Pass a page URL or an HTML file, or --check.");
      process.exit(2);
    }
    const outFlag = process.argv.indexOf("--out");
    const reportFlag = process.argv.indexOf("--report");
    const outPath = outFlag > 0 ? process.argv[outFlag + 1] : "tokens.css";
    const reportPath = reportFlag > 0 ? process.argv[reportFlag + 1] : "";
    const isUrl = /^https?:\/\//i.test(input);
    const html = isUrl ? await fetchText(input) : readFileSync(input, "utf8");
    const baseUrl = isUrl ? input : pathToFileURL(path.resolve(input)).href;
    const loadText = isUrl
      ? fetchText
      : async (url) => readFileSync(fileURLToPath(url), "utf8");
    const result = await tokensFromDocument({ html, baseUrl, loadText });
    writeFileSync(outPath, toCss(result, input));
    const report = toReport(result, input);
    if (reportPath) writeFileSync(reportPath, report);
    else console.log(report);
    console.error(`Wrote ${result.tokens.size} tokens to ${outPath}.`);
  }
}

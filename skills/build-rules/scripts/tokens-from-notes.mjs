// Turns a DESIGN.md front matter block, a MASTER.md color table, or a CSS
// custom-property block into tokens.css. It does not read prose, component
// recipes, or shadows. A value written as "8px / 0.5rem" keeps the first
// length and records the rest as a note.
//
// node skills/build-rules/scripts/tokens-from-notes.mjs <file>
// node skills/build-rules/scripts/tokens-from-notes.mjs --check

import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));

export function tokensFromNotes(markdown) {
  const tokens = new Map();
  const notes = [];

  function add(name, value, source) {
    const key = name.startsWith("--") ? name : `--${name}`;
    if (!/^--[a-z0-9-]+$/i.test(key)) {
      notes.push(`skipped ${source}: name ${name}`);
      return;
    }
    const cleaned = String(value).trim().replace(/^["']|["']$/g, "");
    if (!cleaned || cleaned.includes("{")) {
      notes.push(`skipped ${source}: ${key} is a reference, not a value`);
      return;
    }
    if (!tokens.has(key)) tokens.set(key, cleaned);
  }

  function takeLength(raw, source) {
    const parts = raw.split("/").map((part) => part.trim()).filter(Boolean);
    const first = parts[0]?.replace(/^["'`]|["'`]$/g, "");
    if (!first || !/^-?[0-9.]+(px|rem|em)$/.test(first)) {
      notes.push(`skipped ${source}: ${raw}`);
      return null;
    }
    if (parts.length > 1) notes.push(`${source} kept ${first} and dropped ${parts.slice(1).join(" / ")}`);
    return first;
  }

  const cssRe = /--([A-Za-z0-9-]+)\s*:\s*([^;}\n]+)/g;
  let cssMatch;
  while ((cssMatch = cssRe.exec(markdown))) {
    add(`--${cssMatch[1]}`, cssMatch[2].trim(), "css");
  }

  const front = frontMatter(markdown);
  if (front) scanFrontMatter(front, add, notes, takeLength);
  scanTables(markdown, add, notes, takeLength);

  return { tokens, notes };
}

export function toCss(result, sourceName) {
  const lines = [
    "/* Generated from " + sourceName + ". Check the names before you build on them. */",
    ":root {",
  ];
  for (const name of [...result.tokens.keys()].sort()) {
    lines.push(`  ${name}: ${result.tokens.get(name)};`);
  }
  lines.push("}", "");
  return lines.join("\n");
}

function frontMatter(markdown) {
  if (!markdown.startsWith("---\n") && !markdown.startsWith("---\r\n")) return null;
  const end = markdown.indexOf("\n---", 3);
  if (end < 0) return null;
  return markdown.slice(markdown.indexOf("\n") + 1, end);
}

function scanFrontMatter(front, add, notes, takeLength) {
  let section = "";
  let typeName = "";
  for (const line of front.split("\n")) {
    if (/^[A-Za-z][A-Za-z0-9-]*:\s*$/.test(line)) {
      section = line.slice(0, -1);
      typeName = "";
      if (section === "components") notes.push("components section left as references, not tokens");
      continue;
    }
    if (section === "colors") {
      const match = line.match(/^\s+([A-Za-z0-9-]+):\s*"?(#[0-9A-Fa-f]{3,8})"?\s*$/);
      if (match) add(`--color-${match[1]}`, match[2], "colors");
      continue;
    }
    if (section === "spacing" || section === "rounded") {
      const match = line.match(/^\s+([A-Za-z0-9-]+):\s*(.+)\s*$/);
      if (!match) continue;
      const prefix = section === "spacing" ? "space" : "radius";
      const value = takeLength(match[2], `${section}.${match[1]}`);
      if (value) add(`--${prefix}-${match[1]}`, value, section);
      continue;
    }
    if (section === "typography") {
      const style = line.match(/^  ([A-Za-z0-9-]+):\s*$/);
      if (style) {
        typeName = style[1];
        continue;
      }
      const size = line.match(/^\s+fontSize:\s*(.+)\s*$/);
      if (size && typeName) {
        const value = takeLength(size[1], `typography.${typeName}.fontSize`);
        if (value) add(`--font-size-${typeName}`, value, "typography");
        continue;
      }
      const family = line.match(/^\s+fontFamily:\s*(.+)\s*$/);
      if (family && typeName) {
        const value = family[1].trim().replace(/^["']|["']$/g, "");
        if (/\s/.test(value)) add(`--font-${typeName}`, `"${value}"`, "typography");
        else add(`--font-${typeName}`, `"${value}"`, "typography");
      }
    }
  }
}

function scanTables(markdown, add, notes, takeLength) {
  for (const line of markdown.split("\n")) {
    if (!line.trim().startsWith("|")) continue;
    const cells = line.split("|").map((cell) => cell.trim()).filter((cell) => cell && !/^[-:]+$/.test(cell));
    const variable = cells.find((cell) => /^`?--[A-Za-z0-9-]+`?$/.test(cell.replaceAll("`", "")));
    if (!variable) continue;
    const name = variable.replaceAll("`", "");
    const raw = cells.find((cell) => cell !== variable && /#[0-9A-Fa-f]{3,8}|[0-9.]+(px|rem|em)/.test(cell));
    if (!raw) continue;
    const bare = raw.replaceAll("`", "");
    if (bare.includes("#")) {
      const hex = bare.match(/#[0-9A-Fa-f]{3,8}/);
      if (hex) add(name, hex[0], "table");
      continue;
    }
    const value = takeLength(bare, `table ${name}`);
    if (value) add(name, value, "table");
  }
}

function check() {
  const design = readFileSync(path.join(here, "fixtures/sample-design.md"), "utf8");
  const master = readFileSync(path.join(here, "fixtures/sample-master.md"), "utf8");
  const fromDesign = tokensFromNotes(design);
  const fromMaster = tokensFromNotes(master);
  const expect = (result, name) => {
    if (result.tokens.get(name) === undefined) throw new Error(`missing ${name}`);
  };
  expect(fromDesign, "--color-ink");
  expect(fromDesign, "--font-size-body");
  expect(fromDesign, "--space-md");
  expect(fromDesign, "--radius-sm");
  if (fromDesign.tokens.has("--color-button-primary")) throw new Error("component reference became a token");
  expect(fromMaster, "--color-primary");
  expect(fromMaster, "--space-sm");
  if (fromMaster.tokens.get("--space-sm") !== "8px") throw new Error("dual spacing value was not reduced to the first length");
  if (!fromMaster.notes.some((note) => note.includes("dropped"))) throw new Error("dual value was not noted");
  console.log("token bridge fixture passed.");
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  if (process.argv.includes("--check")) {
    check();
  } else {
    const file = process.argv[2];
    if (!file) {
      console.error("Pass a DESIGN.md or MASTER.md path, or --check.");
      process.exit(2);
    }
    const markdown = readFileSync(file, "utf8");
    const result = tokensFromNotes(markdown);
    process.stdout.write(toCss(result, path.basename(file)));
    if (result.notes.length > 0) {
      console.error(`\n${result.notes.length} notes.`);
      for (const note of result.notes) console.error(`- ${note}`);
    }
    console.error(`${result.tokens.size} tokens.`);
  }
}

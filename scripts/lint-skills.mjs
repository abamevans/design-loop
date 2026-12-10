// Fails when a skill is missing frontmatter, a name does not match its folder,
// a relative link is broken, or public text uses an em dash, an en dash,
// the word slop, or the private kit name.

import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];

function fail(message) {
  errors.push(message);
}

function walk(dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === "dist" || entry.name === "dist-test") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

function parseFrontmatter(text, file) {
  if (!text.startsWith("---\n")) {
    fail(`${file} is missing frontmatter.`);
    return null;
  }
  const end = text.indexOf("\n---\n", 4);
  if (end < 0) {
    fail(`${file} has unterminated frontmatter.`);
    return null;
  }
  const data = {};
  for (const line of text.slice(4, end).split("\n")) {
    const match = line.match(/^([A-Za-z0-9-]+):\s*(.*)$/);
    if (!match) continue;
    let value = match[2].trim();
    if (value.startsWith('"') && value.endsWith('"')) value = value.slice(1, -1);
    data[match[1]] = value;
  }
  return { data, body: text.slice(end + 5) };
}

const banned = [
  ["\u2014", "em dash"],
  ["\u2013", "en dash"],
  ["point-the-way", "private kit name"],
];

const textRoots = [
  "skills",
  "cursor",
  "docs",
  "examples",
  "assets",
  ".claude-plugin",
  "packages/design-review-checks/README.md",
  "packages/design-review-checks/assets",
];

const files = [];
for (const rel of textRoots) {
  const full = path.join(root, rel);
  try {
    if (statSync(full).isDirectory()) walk(full, files);
    else files.push(full);
  } catch {
    fail(`missing ${rel}`);
  }
}
for (const name of ["README.md", "AGENTS.md", "CLAUDE.md"]) files.push(path.join(root, name));

for (const full of files) {
  if (!/\.(md|mdc|json|html|yml|yaml|mjs)$/.test(full)) continue;
  const rel = path.relative(root, full);
  const text = readFileSync(full, "utf8");
  for (const [needle, label] of banned) {
    if (text.toLowerCase().includes(needle.toLowerCase())) fail(`${rel} contains ${label}.`);
  }
  if (/\bslop\b/i.test(text)) fail(`${rel} contains the word slop.`);
  const linkRe = /\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
  let match;
  while ((match = linkRe.exec(text))) {
    const target = match[1];
    if (/^(https?:|mailto:|#)/.test(target)) continue;
    const clean = decodeURIComponent(target.split("#")[0].split("?")[0]);
    if (!clean) continue;
    const resolved = path.resolve(path.dirname(full), clean);
    try {
      statSync(resolved);
    } catch {
      fail(`${rel} links to missing ${target}`);
    }
  }
}

const skillsDir = path.join(root, "skills");
const skillNames = readdirSync(skillsDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort();

const required = ["build-rules", "design-loop", "design-review", "directions", "gate", "ship-it"];
for (const name of required) {
  if (!skillNames.includes(name)) fail(`missing skill folder ${name}`);
}
for (const name of skillNames) {
  if (name === "review" || name === "ship") {
    fail(`skill folder ${name} collides with a Claude Code command. Use the fallback name.`);
  }
  const rel = `skills/${name}/SKILL.md`;
  const parsed = parseFrontmatter(readFileSync(path.join(root, rel), "utf8"), rel);
  if (!parsed) continue;
  const { data } = parsed;
  if (!data.name) fail(`${rel} is missing name.`);
  if (!data.description) fail(`${rel} is missing description.`);
  if (data.name && data.name !== name) fail(`${rel} name is ${data.name}, folder is ${name}.`);
  if (data.description && data.description.length > 1536) fail(`${rel} description is over 1536 characters.`);
  if (!/^[a-z0-9-]+$/.test(name)) fail(`${rel} folder name must be lowercase with hyphens.`);
}

const ship = path.join(root, "skills/ship-it/SKILL.md");
const shipText = readFileSync(ship, "utf8");
if (!/^disable-model-invocation:\s*true\s*$/m.test(shipText)) {
  fail("skills/ship-it/SKILL.md must set disable-model-invocation: true.");
}

if (errors.length > 0) {
  for (const error of errors) console.error(error);
  console.error(`${errors.length} problem${errors.length === 1 ? "" : "s"}.`);
  process.exit(1);
}
console.log(`linted ${skillNames.length} skills.`);

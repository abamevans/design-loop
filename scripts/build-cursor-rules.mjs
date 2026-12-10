// Generates cursor/rules/*.mdc from skills/*/SKILL.md.
// node scripts/build-cursor-rules.mjs          writes the files
// node scripts/build-cursor-rules.mjs --check  exits 1 if a file is stale

import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const check = process.argv.includes("--check");
const skillsDir = path.join(root, "skills");
const outDir = path.join(root, "cursor/rules");

function quote(value) {
  return `"${value.replaceAll("\\", "\\\\").replaceAll('"', '\\"')}"`;
}

function splitFrontmatter(text) {
  const end = text.indexOf("\n---\n", 4);
  const raw = text.slice(4, end);
  const body = text.slice(end + 5).trim();
  let description = "";
  for (const line of raw.split("\n")) {
    const match = line.match(/^description:\s*(.*)$/);
    if (!match) continue;
    description = match[1].trim();
    if (description.startsWith('"') && description.endsWith('"')) description = description.slice(1, -1);
  }
  return { description, body };
}

function ruleFor(name, description, body) {
  const linked = body.replace(
    /\]\((references|scripts|templates)\//g,
    `](../../skills/${name}/$1/`,
  );
  const alwaysApply = name === "gate" ? "true" : "false";
  return `---
description: ${quote(description)}
alwaysApply: ${alwaysApply}
---

This rule is generated from the \`${name}\` skill. Do not edit it by hand. Run \`node scripts/build-cursor-rules.mjs\`.

Paths that start with \`references/\` in the skill are rewritten below so they resolve inside this repo. After you install the skill, the same files are in \`.agents/skills/${name}/\`.

${linked}
`;
}

mkdirSync(outDir, { recursive: true });
const names = readdirSync(skillsDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort();

let failed = false;
const expected = new Set();
for (const name of names) {
  const skill = readFileSync(path.join(skillsDir, name, "SKILL.md"), "utf8");
  const { description, body } = splitFrontmatter(skill);
  if (!description) {
    console.error(`skills/${name}/SKILL.md has no description.`);
    failed = true;
    continue;
  }
  const file = path.join(outDir, `${name}.mdc`);
  expected.add(`${name}.mdc`);
  const next = ruleFor(name, description, body);
  if (check) {
    let current = "";
    try {
      current = readFileSync(file, "utf8");
    } catch {
      current = "";
    }
    if (current !== next) {
      console.error(`cursor/rules/${name}.mdc is stale.`);
      failed = true;
    }
  } else {
    writeFileSync(file, next);
    console.log(`wrote cursor/rules/${name}.mdc`);
  }
}

if (check) {
  for (const entry of readdirSync(outDir)) {
    if (!expected.has(entry)) {
      console.error(`cursor/rules/${entry} is not generated from a skill.`);
      failed = true;
    }
  }
}

if (failed) process.exit(1);
if (check) console.log(`cursor rules match ${names.length} skills.`);

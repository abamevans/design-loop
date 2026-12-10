// Copies scripts/loop-contract.md into every skills/*/SKILL.md.
// node scripts/sync-shared.mjs          writes the block
// node scripts/sync-shared.mjs --check  exits 1 if a copy has drifted

import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const contract = readFileSync(path.join(root, "scripts/loop-contract.md"), "utf8").trim();
const start = "<!-- design-loop:contract:start -->";
const end = "<!-- design-loop:contract:end -->";
const block = `${start}\n${contract}\n${end}`;
const check = process.argv.includes("--check");

const skillsDir = path.join(root, "skills");
const names = readdirSync(skillsDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort();

let failed = false;
for (const name of names) {
  const file = path.join(skillsDir, name, "SKILL.md");
  const text = readFileSync(file, "utf8");
  const startAt = text.indexOf(start);
  const endAt = text.indexOf(end);
  if (startAt < 0 || endAt < startAt) {
    console.error(`${path.relative(root, file)} is missing the contract markers.`);
    failed = true;
    continue;
  }
  const next = text.slice(0, startAt) + block + text.slice(endAt + end.length);
  if (next !== text) {
    if (check) {
      console.error(`${path.relative(root, file)} contract block has drifted.`);
      failed = true;
    } else {
      writeFileSync(file, next);
      console.log(`updated ${path.relative(root, file)}`);
    }
  }
}

if (failed) process.exit(1);
if (check) console.log(`contract block matches in ${names.length} skills.`);

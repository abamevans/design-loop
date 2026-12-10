// Packs the package, checks the file list, installs the tarball in a temp
// directory, and fails the bin on a planted raw hex.
// Run from packages/design-review-checks after npm run build.

import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dry = execFileSync("npm", ["pack", "--dry-run", "--json"], {
  cwd: root,
  encoding: "utf8",
});
const packed = JSON.parse(dry);
const files = packed[0].files.map((file) => file.path);
const allowed = (file) =>
  file === "package.json" ||
  file === "README.md" ||
  file === "LICENSE" ||
  file.startsWith("dist/") ||
  file.startsWith("templates/");
const extra = files.filter((file) => !allowed(file));
if (extra.length > 0) {
  console.error("npm pack listed files outside dist/ and templates/:");
  for (const file of extra) console.error(`  ${file}`);
  process.exit(1);
}
if (!files.includes("dist/cli.js")) {
  console.error("npm pack did not list dist/cli.js");
  process.exit(1);
}
if (!files.some((file) => file.startsWith("templates/"))) {
  console.error("npm pack did not list templates/");
  process.exit(1);
}
console.log(`pack file list is dist/, templates/, and npm's own files (${files.length} files).`);

const filename = packed[0].filename;
execFileSync("npm", ["pack"], { cwd: root, stdio: "inherit" });
const tarball = path.join(root, filename);
const dir = mkdtempSync(path.join(tmpdir(), "design-review-smoke-"));
try {
  execFileSync("npm", ["install", "--no-fund", "--no-audit", tarball], {
    cwd: dir,
    stdio: "inherit",
  });
  const bin = path.join(dir, "node_modules", ".bin", "design-review-checks");
  const init = execFileSync(bin, ["init"], { cwd: dir, encoding: "utf8" });
  if (!init.includes("Wrote")) {
    console.error(init);
    throw new Error("init did not write starter files");
  }
  writeFileSync(
    path.join(dir, "Card.tsx"),
    'export function Card() {\n  return <p style={{ color: "#ff00ff" }}>Sign in</p>;\n}\n',
  );
  let failed = false;
  let output = "";
  try {
    output = execFileSync(bin, ["--format", "json"], { cwd: dir, encoding: "utf8" });
  } catch (error) {
    failed = true;
    output = `${error.stdout ?? ""}${error.stderr ?? ""}`;
    if (error.status !== 1) {
      console.error(output);
      throw new Error(`expected exit 1, got ${error.status}`);
    }
  }
  if (!failed) throw new Error("planted hex did not fail the check");
  const body = JSON.parse(jsonSlice(output));
  if (!body.findings?.some((item) => String(item.message).includes("#ff00ff"))) {
    console.error(output);
    throw new Error("json report did not mention the planted hex");
  }
  console.log("installed tarball, init, and a planted #ff00ff failed the bin.");
} finally {
  rmSync(dir, { recursive: true, force: true });
  rmSync(tarball, { force: true });
}

function jsonSlice(output) {
  const start = output.indexOf("{");
  const end = output.lastIndexOf("}");
  if (start < 0 || end < start) throw new Error("no json in bin output");
  return output.slice(start, end + 1);
}

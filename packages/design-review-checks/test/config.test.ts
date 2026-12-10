import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";

import { loadConfig } from "../src/config.ts";
import { ReviewError } from "../src/errors.ts";
import { collectFiles } from "../src/files.ts";
import { matchGlob } from "../src/ignore.ts";

test("globs match files inside nested directories", () => {
  assert.equal(matchGlob("**/*.min.css", "vendor/a.min.css"), true);
  assert.equal(matchGlob("**/*.min.css", "a.min.css"), true);
  assert.equal(matchGlob("**/*.min.css", "vendor/a.css"), false);
  assert.equal(matchGlob("dist/**", "dist/app.tsx"), true);
  assert.equal(matchGlob("dist/**", "dist/nested/a.tsx"), true);
  assert.equal(matchGlob("dist/**", "src/app.tsx"), false);
  assert.equal(matchGlob("**/dist/**", "src/dist/a.tsx"), true);
});

test("ignore accepts a directory, a file, and a glob", () => {
  const dir = mkdtempSync(path.join(tmpdir(), "ignore-"));
  mkdirSync(path.join(dir, "src"));
  mkdirSync(path.join(dir, "legacy"));
  mkdirSync(path.join(dir, "dist", "nested"), { recursive: true });
  writeFileSync(path.join(dir, "src", "Card.tsx"), "export const ok = 1;\n");
  writeFileSync(path.join(dir, "legacy", "Old.tsx"), "export const old = 1;\n");
  writeFileSync(path.join(dir, "dist", "nested", "app.tsx"), "export const built = 1;\n");
  writeFileSync(path.join(dir, "vendor.min.css"), ".a{color:red}\n");
  writeFileSync(path.join(dir, "tokens.css"), ":root { --color-ink: #111111; }\n");
  writeFileSync(
    path.join(dir, "guidelines.yml"),
    "lorem: [x]\nplaceholders: [y]\nbanned: [z]\nterminology: []\n",
  );
  writeFileSync(
    path.join(dir, "design-review.config.yml"),
    `failOn: blocker
scan:
  roots: ["."]
  extensions: [.tsx, .css]
  ignore: [legacy, "dist/**", "**/*.min.css"]
designSystem:
  tokens: tokens.css
  rules:
    - id: hardcoded-color
      severity: blocker
accessibility:
  rules: []
copy:
  guidelines: guidelines.yml
  rules: []
`,
  );

  const config = loadConfig(path.join(dir, "design-review.config.yml"));
  const files = collectFiles(config, dir).map((file) => file.path);
  assert.deepEqual(files, ["src/Card.tsx"]);
});

test("prefix and theme config is validated", () => {
  const dir = mkdtempSync(path.join(tmpdir(), "config-"));
  writeFileSync(path.join(dir, "tokens.css"), ":root { --color-ink: #111111; }\n");
  writeFileSync(
    path.join(dir, "guidelines.yml"),
    "lorem: [x]\nplaceholders: [y]\nbanned: [z]\nterminology: []\n",
  );
  const configPath = path.join(dir, "design-review.config.yml");
  writeFileSync(
    configPath,
    `failOn: blocker
scan:
  roots: ["."]
  extensions: [.tsx]
designSystem:
  tokens: tokens.css
  prefixes:
    color: ["--brand-"]
    spacing: ["color"]
  rules:
    - id: hardcoded-color
      severity: blocker
accessibility:
  rules: []
copy:
  guidelines: guidelines.yml
  rules: []
`,
  );
  assert.throws(() => loadConfig(configPath), ReviewError);

  writeFileSync(
    configPath,
    `failOn: blocker
scan:
  roots: ["."]
  extensions: [.tsx]
designSystem:
  tokens: tokens.css
  prefixes:
    color: ["--brand-"]
    fontSize: ["--fs-"]
    radius: ["--r-"]
  theme: ["bg-surface", "p-*"]
  rules:
    - id: hardcoded-color
      severity: blocker
accessibility:
  rules: []
copy:
  guidelines: guidelines.yml
  rules: []
`,
  );
  const config = loadConfig(configPath);
  assert.deepEqual(config.designSystem.prefixes.color, ["--brand-"]);
  assert.deepEqual(config.designSystem.prefixes.fontSize, ["--fs-"]);
  assert.deepEqual(config.designSystem.prefixes.radius, ["--r-"]);
  assert.deepEqual(config.designSystem.theme, ["bg-surface", "p-*"]);
});

import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";

import { repoRoot } from "./fixture.ts";

const runFile = path.join(repoRoot, "src/run.ts");

function designReview(cwd: string, args: string[]) {
  return spawnSync(process.execPath, ["--experimental-strip-types", runFile, ...args], {
    cwd,
    encoding: "utf8",
  });
}

function writeProject(root: string, source: string): void {
  writeFileSync(
    path.join(root, "tokens.css"),
    ":root { --color-ink: #111111; --space-2: 8px; --font-size-body: 16px; }\n",
  );
  writeFileSync(
    path.join(root, "guidelines.yml"),
    "lorem: [lorem]\nplaceholders: [todo]\nbanned: [click here]\nterminology:\n  - avoid: log in\n    prefer: sign in\n",
  );
  writeFileSync(path.join(root, "Card.tsx"), source);
  writeFileSync(
    path.join(root, "design-review.config.yml"),
    `failOn: blocker
scan:
  roots: [Card.tsx]
  extensions: [.tsx]
designSystem:
  tokens: tokens.css
  rules:
    - id: hardcoded-color
      severity: blocker
    - id: hardcoded-spacing
      severity: blocker
    - id: hardcoded-font-size
      severity: blocker
    - id: unknown-component
      severity: warn
      allow: [Button]
accessibility:
  rules:
    - id: missing-label
      severity: blocker
    - id: missing-alt
      severity: blocker
    - id: clickable-div
      severity: blocker
    - id: contrast
      severity: warn
copy:
  guidelines: guidelines.yml
  rules:
    - id: lorem-ipsum
      severity: blocker
    - id: placeholder-text
      severity: warn
    - id: banned-phrase
      severity: blocker
    - id: terminology
      severity: warn
`,
  );
}

test("help exits 0", () => {
  const result = designReview(repoRoot, ["--help"]);
  assert.equal(result.status, 0);
  assert.match(result.stdout, /--baseline/);
  assert.match(result.stdout, /--update-baseline/);
});

test("--baseline compares, and --update-baseline records without failing", () => {
  const dir = mkdtempSync(path.join(tmpdir(), "cli-review-"));
  writeProject(
    dir,
    `export function Card() {\n  return (\n    <div style={{ padding: "13px" }}>Sign in</div>\n  );\n}\n`,
  );

  const recorded = designReview(dir, ["--update-baseline"]);
  assert.equal(recorded.status, 0, recorded.stderr);
  assert.match(recorded.stdout, /Recorded 1 blocker and 0 warnings/);
  assert.match(recorded.stdout, /This run does not fail/);
  const baseline = JSON.parse(readFileSync(path.join(dir, "design-review.baseline.json"), "utf8")) as {
    version: number;
  };
  assert.equal(baseline.version, 1);

  const same = designReview(dir, ["--baseline"]);
  assert.equal(same.status, 0, same.stderr);
  assert.match(same.stdout, /No new findings/);
  assert.match(same.stdout, /1 baseline finding kept/);
  assert.equal(same.stdout.includes("13px"), false);

  writeProject(
    dir,
    `export function Card() {\n  return (\n    <div style={{ padding: "13px", color: "#ff00ff" }}>Sign in</div>\n  );\n}\n`,
  );
  const next = designReview(dir, ["--baseline"]);
  assert.equal(next.status, 1, next.stdout);
  assert.match(next.stdout, /#ff00ff/);
  assert.match(next.stdout, /1 new blocker, 0 new warnings\. 1 baseline finding kept\./);
  assert.match(next.stdout, /Pass failed\. One new blocker fails the pass\./);
  assert.equal(next.stdout.includes("13px"), false);

  const missing = designReview(dir, ["--baseline", "missing.json"]);
  assert.equal(missing.status, 2);
  assert.match(missing.stderr, /No baseline at missing\.json/);
});

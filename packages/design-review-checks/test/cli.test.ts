import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";

import { repoRoot } from "./fixture.ts";

const runFile = path.join(repoRoot, "src/run.ts");
const compiledCli = path.join(repoRoot, "dist/cli.js");

function designReview(cwd: string, args: string[]) {
  const command = existsSync(compiledCli)
    ? [compiledCli, ...args]
    : ["--experimental-strip-types", runFile, ...args];
  return spawnSync(process.execPath, command, {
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

test("init writes the starter files and does not overwrite them", () => {
  const dir = mkdtempSync(path.join(tmpdir(), "cli-init-"));
  const created = designReview(dir, ["init"]);
  assert.equal(created.status, 0, created.stderr);
  assert.match(created.stdout, /Wrote design-review.config.yml, tokens.css, guidelines.yml/);
  for (const name of ["design-review.config.yml", "tokens.css", "guidelines.yml"]) {
    assert.equal(existsSync(path.join(dir, name)), true, name);
  }

  writeFileSync(path.join(dir, "tokens.css"), "/* keep */\n");
  const again = designReview(dir, ["init"]);
  assert.equal(again.status, 0, again.stderr);
  assert.match(again.stdout, /Left existing/);
  assert.match(again.stdout, /tokens\.css/);
  assert.equal(readFileSync(path.join(dir, "tokens.css"), "utf8"), "/* keep */\n");
});

test("a planted raw hex fails, as json and as a GitHub annotation", () => {
  const dir = mkdtempSync(path.join(tmpdir(), "cli-hex-"));
  const created = designReview(dir, ["init"]);
  assert.equal(created.status, 0, created.stderr);
  writeFileSync(
    path.join(dir, "Card.tsx"),
    `export function Card() {\n  return <p style={{ color: "#ff00ff" }}>Sign in</p>;\n}\n`,
  );

  const json = designReview(dir, ["--format", "json"]);
  assert.equal(json.status, 1, json.stderr);
  const body = JSON.parse(json.stdout) as {
    failed: boolean;
    blockers: number;
    findings: Array<{ file: string; line: number; severity: string; rule: string; message: string }>;
  };
  assert.equal(body.failed, true);
  assert.ok(body.blockers >= 1);
  const finding = body.findings.find((item) => item.message.includes("#ff00ff"));
  assert.ok(finding, json.stdout);
  assert.equal(finding.file, "Card.tsx");
  assert.equal(typeof finding.line, "number");
  assert.equal(finding.severity, "blocker");
  assert.ok(finding.rule.length > 0);
  assert.match(finding.message, /#ff00ff/);

  const github = designReview(dir, ["--format", "github"]);
  assert.equal(github.status, 1, github.stderr);
  assert.match(github.stdout, /::error file=Card\.tsx,line=\d+,title=design-system\/hardcoded-color::/);
});

test("json format reports the sample card counts", () => {
  const result = designReview(repoRoot, ["--format", "json"]);
  assert.equal(result.status, 1, result.stderr);
  const body = JSON.parse(result.stdout) as { blockers: number; warnings: number };
  assert.equal(body.blockers, 10);
  assert.equal(body.warnings, 4);
});

test("an unknown format exits 2", () => {
  const result = designReview(repoRoot, ["--format", "sarif"]);
  assert.equal(result.status, 2);
  assert.match(result.stderr, /Pass text, github, or json after --format/);
});

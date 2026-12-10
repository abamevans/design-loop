import assert from "node:assert/strict";
import test from "node:test";

import { report } from "../src/report.ts";
import { evaluate } from "../src/run.ts";
import { repoRoot } from "./fixture.ts";

const SIGNUP = [
  "blocker 4 accessibility/clickable-div div has onClick. Use a button.",
  "blocker 7 design-system/hardcoded-color #ffffff is hard-coded. Use var(--color-surface).",
  "blocker 8 design-system/hardcoded-color #8a8a8a is hard-coded. It is not in examples/tokens.css.",
  "warn 8 accessibility/contrast #8a8a8a on #ffffff is 3.45:1. Minimum is 4.5:1.",
  "blocker 9 design-system/hardcoded-spacing 13px is hard-coded. It is not a spacing token in examples/tokens.css.",
  "blocker 10 design-system/hardcoded-font-size 13px is hard-coded. It is not a font-size token in examples/tokens.css.",
  "blocker 13 accessibility/missing-alt Image has no alt text. Add alt, or alt=\"\" if the image is decorative.",
  "blocker 14 accessibility/missing-label text input has no label. Use a <label>, aria-label, or aria-labelledby.",
  'blocker 14 copy/lorem-ipsum Dummy copy "lorem ipsum".',
  'blocker 15 copy/banned-phrase Banned phrase "Click here".',
  'blocker 15 copy/banned-phrase Banned phrase "unleash your potential".',
  "warn 15 design-system/unknown-component FancyBanner is not a known component.",
  'warn 16 copy/placeholder-text Placeholder copy "This is a placeholder".',
  'warn 16 copy/terminology Guideline term is "sign in". Found "log in".',
];

test("SignupCard fails with the sample blockers and warnings", () => {
  const result = evaluate(repoRoot, ["--config", "design-review.config.yml"]);
  assert.deepEqual(
    result.files.map((file) => file.path),
    ["examples/SignInButton.tsx", "examples/SignupCard.tsx"],
  );
  assert.equal(result.failed, true);

  const signup = result.findings
    .filter((item) => item.file === "examples/SignupCard.tsx")
    .sort(
      (a, b) =>
        a.line - b.line ||
        (a.severity === "blocker" ? 0 : 1) - (b.severity === "blocker" ? 0 : 1) ||
        a.rule.localeCompare(b.rule) ||
        a.message.localeCompare(b.message),
    )
    .map((item) => `${item.severity} ${item.line} ${item.rule} ${item.message}`);
  assert.deepEqual(signup, SIGNUP);

  const clean = result.findings.filter((item) => item.file === "examples/SignInButton.tsx");
  assert.deepEqual(clean, []);

  const blockers = result.findings.filter((item) => item.severity === "blocker");
  const warnings = result.findings.filter((item) => item.severity === "warn");
  assert.equal(blockers.length, 10);
  assert.equal(warnings.length, 4);
});

test("the sample report still says the pass failed", () => {
  const result = evaluate(repoRoot, ["--config", "design-review.config.yml"]);
  const lines: string[] = [];
  const log = console.log;
  console.log = (line?: unknown) => {
    lines.push(String(line ?? ""));
  };
  try {
    const failed = report(result.files, result.reported, result.failOn);
    assert.equal(failed, true);
  } finally {
    console.log = log;
  }
  const text = lines.join("\n");
  assert.match(text, /10 blockers, 4 warnings\./);
  assert.match(text, /Pass failed\. One blocker fails the pass\./);
  assert.equal(text.includes("new blocker"), false);
});

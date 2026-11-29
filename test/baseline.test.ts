import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";

import { applyBaseline, loadBaseline, saveBaseline, toBaseline } from "../src/baseline.ts";
import { ReviewError } from "../src/errors.ts";
import { evaluate } from "../src/run.ts";
import { finding } from "../src/types.ts";
import { repoRoot } from "./fixture.ts";

test("the earliest copies are kept and a later copy is new", () => {
  const message = "13px is hard-coded. It is not a spacing token in tokens.css.";
  const first = finding("blocker", "design-system", "hardcoded-spacing", "Card.tsx", 2, message);
  const second = finding("blocker", "design-system", "hardcoded-spacing", "Card.tsx", 8, message);
  const applied = applyBaseline([first, second], toBaseline([first]));
  assert.equal(applied.suppressed, 1);
  assert.equal(applied.fresh.length, 1);
  assert.equal(applied.fresh[0]?.line, 8);
});

test("moving a finding does not make it new", () => {
  const message = "13px is hard-coded. It is not a spacing token in tokens.css.";
  const before = finding("blocker", "design-system", "hardcoded-spacing", "Card.tsx", 2, message);
  const after = finding("blocker", "design-system", "hardcoded-spacing", "Card.tsx", 40, message);
  const applied = applyBaseline([after], toBaseline([before]));
  assert.equal(applied.suppressed, 1);
  assert.deepEqual(applied.fresh, []);
});

test("update rewrites the file and compare keeps the sample quiet", () => {
  const dir = mkdtempSync(path.join(tmpdir(), "baseline-"));
  const baselinePath = path.join(dir, "design-review.baseline.json");
  const updated = evaluate(repoRoot, ["--update-baseline", baselinePath]);
  assert.equal(updated.recorded, true);
  assert.equal(updated.failed, false);
  assert.equal(updated.findings.length, 14);

  const compared = evaluate(repoRoot, ["--baseline", baselinePath]);
  assert.equal(compared.failed, false);
  assert.equal(compared.suppressed, 14);
  assert.deepEqual(compared.reported, []);

  const roundTrip = loadBaseline(baselinePath);
  assert.equal(roundTrip.version, 1);
  assert.equal(
    roundTrip.findings.reduce((sum, item) => sum + item.count, 0),
    14,
  );

  writeFileSync(baselinePath, "{", "utf8");
  assert.throws(() => loadBaseline(baselinePath, "design-review.baseline.json"), /Could not parse baseline/);
  assert.throws(() => evaluate(repoRoot, ["--baseline", path.join(dir, "missing.json")]), ReviewError);
});

test("saveBaseline writes stable json", () => {
  const dir = mkdtempSync(path.join(tmpdir(), "baseline-json-"));
  const file = path.join(dir, "design-review.baseline.json");
  const item = finding("warn", "copy", "terminology", "a.tsx", 1, 'Guideline term is "sign in". Found "log in".');
  saveBaseline(file, [item, item]);
  const text = loadBaseline(file);
  assert.equal(text.findings.length, 1);
  assert.equal(text.findings[0]?.count, 1);
});

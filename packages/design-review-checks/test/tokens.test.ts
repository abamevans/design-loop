import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";

import { colorLiterals } from "../src/color.ts";
import { isRadiusProperty, isSpacingProperty } from "../src/properties.ts";
import { isRadiusTokenName, loadTokens } from "../src/tokens.ts";
import { repoRoot } from "./fixture.ts";

test("sample tokens keep radius values out of the spacing scale", () => {
  const loaded = loadTokens(path.join(repoRoot, "examples/tokens.css"), "examples/tokens.css");
  assert.equal(loaded.spacing.get("8px"), "--space-2");
  assert.equal(loaded.spacing.get("12px"), "--space-3");
  assert.equal(loaded.spacing.get("16px"), "--space-4");
  assert.equal(loaded.font.get("16px"), "--font-size-body");
  assert.equal(loaded.color.get("#ffffff"), "--color-surface");
  for (const name of loaded.spacing.values()) {
    assert.equal(name.includes("radius"), false);
  }
});

test("a custom radius prefix is not stored as spacing", () => {
  const dir = mkdtempSync(path.join(tmpdir(), "tokens-"));
  const file = path.join(dir, "tokens.css");
  writeFileSync(
    file,
    `:root {
      --r-md: 16px;
      --pad-4: 16px;
      --brand-ink: #112233;
      --fs-body: 16px;
    }`,
  );
  const loaded = loadTokens(file, "tokens.css", {
    color: ["--brand-"],
    spacing: ["--pad-"],
    fontSize: ["--fs-"],
    radius: ["--r-"],
  });
  assert.equal(loaded.spacing.get("16px"), "--pad-4");
  assert.equal(loaded.color.get("#112233"), "--brand-ink");
  assert.equal(loaded.font.get("16px"), "--fs-body");
  assert.equal(isRadiusTokenName("--r-md", loaded.radiusPrefixes), true);
  assert.equal(isRadiusTokenName("--pad-4", loaded.radiusPrefixes), false);
});

test("radius property names are not spacing properties", () => {
  for (const property of [
    "border-radius",
    "border-top-left-radius",
    "border-start-start-radius",
    "borderRadius",
    "borderTopLeftRadius",
  ]) {
    assert.equal(isRadiusProperty(property), true, property);
    assert.equal(isSpacingProperty(property), false, property);
  }
  assert.equal(isSpacingProperty("padding-top"), true);
  assert.equal(isSpacingProperty("gap"), true);
  assert.equal(isSpacingProperty("border-top"), false);
  assert.equal(isSpacingProperty("border-spacing"), false);
});

test("color literals accept hex, commas, and modern rgb syntax", () => {
  assert.equal(colorLiterals("#fff")[0]?.hex, "#ffffff");
  assert.equal(colorLiterals("rgb(255, 255, 255)")[0]?.hex, "#ffffff");
  assert.equal(colorLiterals("rgb(255 255 255)")[0]?.hex, "#ffffff");
  assert.equal(colorLiterals("rgba(255, 255, 255, 0.4)")[0]?.hex, null);
  assert.equal(colorLiterals("rgb(255 255 255 / 0.4)")[0]?.hex, null);
});

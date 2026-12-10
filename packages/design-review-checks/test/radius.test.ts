import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";

import { runDesignSystem } from "../checks/design-system/check.ts";
import { loadTokens } from "../src/tokens.ts";
import { baseConfig, messages, source } from "./fixture.ts";

function writeTokens(css: string): ReturnType<typeof loadTokens> {
  const dir = mkdtempSync(path.join(tmpdir(), "radius-"));
  const file = path.join(dir, "tokens.css");
  writeFileSync(file, css);
  return loadTokens(file, "tokens.css");
}

test("radius properties, utilities, and tokens are not spacing findings", () => {
  const loaded = writeTokens(`:root {
    --radius-sm: 8px;
    --radius-md: 12px;
    --space-2: 8px;
    --space-3: 12px;
    --color-surface: #ffffff;
    --font-size-body: 16px;
  }`);
  assert.equal(loaded.spacing.get("8px"), "--space-2");
  assert.equal(loaded.spacing.get("12px"), "--space-3");

  const findings = runDesignSystem(
    [
      source(
        "card.css",
        `.card{padding:8px;border-radius:12px;border-top-left-radius:8px;gap:17px}
.ok{border-radius:var(--radius-md);padding:var(--space-3)}
.pill{border-radius:999px}
`,
      ),
      source(
        "Card.tsx",
        `export function Card() {
  return (
    <div
      className="rounded-md rounded-[12px] rounded-tl-[8px] p-4 p-[13px] gap-[17px]"
      style={{ borderRadius: "12px", borderTopLeftRadius: "8px", padding: "12px" }}
    />
  );
}
`,
      ),
    ],
    baseConfig(),
    loaded,
  );

  const spacing = messages(findings, "design-system/hardcoded-spacing");
  assert.ok(spacing.some((message) => message === "8px is hard-coded. Use var(--space-2)."));
  assert.ok(spacing.some((message) => message === "12px is hard-coded. Use var(--space-3)."));
  assert.ok(spacing.some((message) => message.includes("17px") && message.includes("not a spacing token")));
  assert.ok(spacing.some((message) => message.startsWith("p-[13px]")));
  assert.ok(spacing.some((message) => message.startsWith("gap-[17px]")));

  const joined = spacing.join("\n");
  assert.equal(joined.includes("radius"), false);
  assert.equal(joined.includes("rounded"), false);
  assert.equal(joined.includes("999px"), false);
  assert.equal(spacing.filter((message) => message.startsWith("12px")).length, 1);
  assert.equal(spacing.filter((message) => message.startsWith("8px")).length, 1);
});

test("a radius token is not suggested when it is the only length on that number", () => {
  const loaded = writeTokens(`:root {
    --radius-md: 12px;
    --color-ink: #111111;
    --font-size-body: 16px;
  }`);
  assert.equal(loaded.spacing.has("12px"), false);

  const findings = runDesignSystem(
    [
      source(
        "Card.tsx",
        `export function Card() {
  return (
    <div className="rounded-[12px]" style={{ padding: "12px", borderRadius: "12px" }} />
  );
}
`,
      ),
    ],
    baseConfig(),
    loaded,
  );
  const spacing = messages(findings, "design-system/hardcoded-spacing");
  assert.deepEqual(spacing, ["12px is hard-coded. It is not a spacing token in tokens.css."]);
});

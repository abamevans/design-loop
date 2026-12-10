import assert from "node:assert/strict";
import test from "node:test";

import { runDesignSystem } from "../checks/design-system/check.ts";
import { findUtilities, matchesTheme } from "../src/tailwind.ts";
import { baseConfig, messages, source, tokens } from "./fixture.ts";

const palette = tokens({
  display: "tokens.css",
  color: new Map([["#ffffff", "--color-surface"]]),
  spacing: new Map([
    ["8px", "--space-2"],
    ["13px", "--space-odd"],
  ]),
  font: new Map([["16px", "--font-size-body"]]),
});

function review(text: string, theme: string[] = [], file = "Card.tsx") {
  return runDesignSystem([source(file, text)], baseConfig(theme), palette);
}

test("arbitrary classes flag raw color, spacing, and type", () => {
  const findings = review(`export function Card() {
  return <div className="hover:bg-[#ffffff] text-[#112233] p-[13px] gap-[17px] text-[11px] bg-[var(--color-surface)] p-[var(--space-2)]" />;
}
`);
  const color = messages(findings, "design-system/hardcoded-color");
  const spacing = messages(findings, "design-system/hardcoded-spacing");
  const font = messages(findings, "design-system/hardcoded-font-size");

  assert.ok(color.some((message) => message.startsWith("bg-[#ffffff]") && message.includes("var(--color-surface)")));
  assert.ok(color.some((message) => message.startsWith("text-[#112233]")));
  assert.equal(color.some((message) => message.includes("var(--color-surface)]")), false);

  assert.ok(spacing.some((message) => message.startsWith("p-[13px]") && message.includes("var(--space-odd)")));
  assert.ok(spacing.some((message) => message.includes("gap-[17px]") && message.includes("not a spacing token")));
  assert.equal(spacing.some((message) => message.includes("var(--space-2)]")), false);
  assert.equal(spacing.some((message) => message.includes("text-[11px]")), false);

  assert.ok(font.some((message) => message.startsWith("text-[11px]") && message.includes("not a font-size token")));
  assert.equal(font.some((message) => message.includes("p-[13px]")), false);
});

test("modern rgb in a bracket resolves to a token", () => {
  const findings = review(`export function Card() {
  return <div className="bg-[rgb(255_255_255)]" />;
}
`);
  assert.deepEqual(messages(findings), ["bg-[rgb(255_255_255)] is hard-coded. Use var(--color-surface)."]);
});

test("arbitrary properties keep radius out of spacing", () => {
  const findings = review(`export function Card() {
  return <div className="[padding:13px] [font-size:11px] [color:#112233] [border-radius:8px] [border:1px_solid_#ffffff]" />;
}
`);
  const spacing = messages(findings, "design-system/hardcoded-spacing");
  const font = messages(findings, "design-system/hardcoded-font-size");
  const color = messages(findings, "design-system/hardcoded-color");
  assert.deepEqual(spacing, ["[padding:13px] is hard-coded. Use var(--space-odd)."]);
  assert.ok(font.some((message) => message.startsWith("[font-size:11px]")));
  assert.equal(spacing.some((message) => message.includes("border-radius")), false);
  assert.equal(spacing.some((message) => message.includes("1px")), false);
  assert.ok(color.some((message) => message.includes("[color:#112233]")));
  assert.ok(color.some((message) => message.includes("[border:1px_solid_#ffffff]") && message.includes("var(--color-surface)")));
});

test("a theme list allows named utilities and still rejects brackets", () => {
  const text = `export function Card() {
  return <div className="bg-surface bg-white p-4 p-[13px] text-ink text-center text-sm m-auto border-2 border-solid border-ink bg-cover rounded-md" />;
}
`;
  const open = review(text);
  assert.deepEqual(messages(open), ["p-[13px] is hard-coded. Use var(--space-odd)."]);

  const strict = review(text, ["bg-surface", "text-ink", "p-*", "rounded-*"]);
  const summary = strict.map((item) => `${item.rule} ${item.message}`);
  assert.ok(summary.includes("design-system/hardcoded-color bg-white is not a theme token."));
  assert.ok(summary.includes("design-system/hardcoded-color border-ink is not a theme token."));
  assert.ok(summary.includes("design-system/hardcoded-font-size text-sm is not a theme token."));
  assert.ok(summary.some((item) => item.includes("p-[13px]")));
  assert.equal(summary.some((item) => item.includes("bg-surface")), false);
  assert.equal(summary.some((item) => item.includes("text-ink is not")), false);
  assert.equal(summary.some((item) => item.includes("p-4")), false);
  assert.equal(summary.some((item) => item.includes("text-center")), false);
  assert.equal(summary.some((item) => item.includes("m-auto")), false);
  assert.equal(summary.some((item) => item.includes("border-2")), false);
  assert.equal(summary.some((item) => item.includes("border-solid")), false);
  assert.equal(summary.some((item) => item.includes("bg-cover")), false);
  assert.equal(summary.some((item) => item.includes("rounded")), false);
});

test("an exact arbitrary class can be allowlisted, and a star cannot", () => {
  const text = `export const card = "p-[13px]";\n`;
  assert.equal(review(text, ["p-*"]).length, 1);
  assert.equal(review(text, ["p-[13px]"]).length, 0);
  assert.equal(matchesTheme("p-4", ["p-*"]), true);
  assert.equal(matchesTheme("p-[13px]", ["p-*"]), false);
  assert.equal(matchesTheme("px-4", ["p-*"]), false);
});

test("comments and @apply are read, and comments are not", () => {
  const uses = findUtilities(
    `/* p-[99px] */
// gap-[99px]
.card { @apply gap-[17px] rounded-[8px]; }
`,
    { named: false },
  );
  const labels = uses.map((item) => `${item.kind} ${item.label}`);
  assert.deepEqual(labels, ["spacing gap-[17px]", "radius rounded-[8px]"]);
});

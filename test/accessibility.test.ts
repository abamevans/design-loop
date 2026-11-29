import assert from "node:assert/strict";
import test from "node:test";

import { runAccessibility } from "../checks/accessibility/check.ts";
import { baseConfig, source, tokens } from "./fixture.ts";

const palette = tokens({
  color: new Map([
    ["#ffffff", "--color-surface"],
    ["#111111", "--color-ink"],
  ]),
  colorsByName: new Map([
    ["--color-surface", "#ffffff"],
    ["--color-ink", "#111111"],
  ]),
});

function rules(text: string, file = "Form.tsx") {
  return runAccessibility([source(file, text)], baseConfig(), palette).map(
    (item) => `${item.severity} ${item.rule}`,
  );
}

test("missing label, alt, and a clickable div", () => {
  const found = rules(`export function Form() {
  return (
    <div onClick={() => join()}>
      <img src="/mark.png" />
      <input placeholder="Email" />
    </div>
  );
}
`);
  assert.deepEqual(found, [
    "blocker accessibility/clickable-div",
    "blocker accessibility/missing-alt",
    "blocker accessibility/missing-label",
  ]);
});

test("a label, empty alt, and a button are clean", () => {
  const found = rules(`export function Form() {
  return (
    <button type="button">
      <img src="/mark.png" alt="" />
      <label>
        Email address
        <input type="email" />
      </label>
    </button>
  );
}
`);
  assert.deepEqual(found, []);
});

test("aria-label and a linked label count as a name", () => {
  const found = rules(`export function Form() {
  return (
    <div>
      <label htmlFor="email">Email address</label>
      <input id="email" />
      <input aria-label="Search" />
    </div>
  );
}
`);
  assert.deepEqual(found, []);
});

test("html gets the same label, alt, and click checks", () => {
  const found = rules(
    `<div onclick="join()">
      <img src="/mark.png">
      <input>
    </div>`,
    "form.html",
  );
  assert.ok(found.includes("blocker accessibility/missing-alt"));
  assert.ok(found.includes("blocker accessibility/missing-label"));
});

test("contrast uses the element style and the configured ratio", () => {
  const low = runAccessibility(
    [
      source(
        "Card.tsx",
        `export function Card() {
  return (
    <p style={{ color: "#8a8a8a", background: "#ffffff" }}>Sign in</p>
  );
}
`,
      ),
    ],
    baseConfig(),
    palette,
  );
  assert.equal(low.length, 1);
  assert.equal(low[0]?.rule, "accessibility/contrast");
  assert.match(low[0]?.message ?? "", /3\.45:1/);

  const high = runAccessibility(
    [
      source(
        "Card.tsx",
        `export function Card() {
  return (
    <p style={{ color: "var(--color-ink)", background: "var(--color-surface)" }}>Sign in</p>
  );
}
`,
      ),
    ],
    baseConfig(),
    palette,
  );
  assert.deepEqual(high, []);
});

import assert from "node:assert/strict";
import test from "node:test";

import { runCopy } from "../checks/copy/check.ts";
import type { Guidelines } from "../src/types.ts";
import { baseConfig, source } from "./fixture.ts";

const guidelines: Guidelines = {
  lorem: ["lorem ipsum"],
  placeholders: ["this is a placeholder"],
  banned: ["click here", "unleash your potential"],
  terminology: [{ avoid: "log in", prefer: "sign in" }],
};

function run(text: string) {
  return runCopy([source("Copy.tsx", text)], baseConfig(), guidelines);
}

test("lorem, placeholder, banned phrases, and terminology", () => {
  const findings = run(`export function Card() {
  return (
    <div>
      <input placeholder="lorem ipsum email" />
      <p>Click here to unleash your potential.</p>
      <p>This is a placeholder. Please log in to continue.</p>
    </div>
  );
}
`);
  const summary = findings
    .sort((a, b) => a.line - b.line || a.rule.localeCompare(b.rule))
    .map((item) => `${item.severity} ${item.rule} ${item.message}`);
  assert.deepEqual(summary, [
    'blocker copy/lorem-ipsum Dummy copy "lorem ipsum".',
    'blocker copy/banned-phrase Banned phrase "Click here".',
    'blocker copy/banned-phrase Banned phrase "unleash your potential".',
    'warn copy/placeholder-text Placeholder copy "This is a placeholder".',
    'warn copy/terminology Guideline term is "sign in". Found "log in".',
  ]);
});

test("word boundaries keep nearby words from matching", () => {
  const findings = run(`export function Card() {
  return <p>click hereafter, then login</p>;
}
`);
  assert.deepEqual(findings, []);
});

test("css is not scanned for copy", () => {
  const findings = runCopy(
    [source("type.css", `.card { content: "lorem ipsum"; }\n`)],
    baseConfig(),
    guidelines,
  );
  assert.deepEqual(findings, []);
});

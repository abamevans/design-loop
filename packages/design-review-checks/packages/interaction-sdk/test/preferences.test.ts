import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

import { createMemoryStorage, createTracker, DENSITIES, SIGNALS, SURFACES } from "../src/index.js";

const APPROVED_COMPONENTS = ["comparison-table", "bar-list", "summary"];
const APPROVED_LAYOUTS = ["comparison", "list", "summary"];

test("schema enums match the TypeScript signal, surface, and density lists", () => {
  const schema = JSON.parse(readFileSync(schemaPath(), "utf8")) as {
    required: string[];
    properties: {
      signal: { enum: string[] };
      surface: { enum: string[] };
      density: { enum: string[] };
    };
  };

  assert.deepEqual(schema.required, ["userId", "surface", "component", "signal", "timestamp", "consent"]);
  assert.deepEqual(schema.properties.signal.enum, [...SIGNALS]);
  assert.deepEqual(schema.properties.surface.enum, [...SURFACES]);
  assert.deepEqual(schema.properties.density.enum, [...DENSITIES]);
});

test("getPreferences ranks approved components and layouts from implicit and explicit signals", async () => {
  const tracker = createTracker({
    storage: createMemoryStorage(),
    approvedComponents: APPROVED_COMPONENTS,
    approvedLayouts: APPROVED_LAYOUTS,
    now: () => new Date("2026-11-29T00:00:00.000Z"),
  });
  tracker.setConsent("user_7", true);

  const base = { userId: "user_7", timestamp: "2026-11-28T00:00:00.000Z" } as const;
  await tracker.track({
    ...base,
    surface: "site",
    component: "comparison-table",
    layout: "comparison",
    density: "comfortable",
    signal: "click",
  });
  await tracker.track({
    ...base,
    surface: "site",
    component: "comparison-table",
    layout: "comparison",
    density: "comfortable",
    signal: "dwell",
    dwellMs: 5000,
  });
  await tracker.track({
    ...base,
    surface: "site",
    component: "comparison-table",
    layout: "comparison",
    density: "comfortable",
    signal: "thumb",
    thumb: "up",
  });
  await tracker.track({
    ...base,
    surface: "chat",
    component: "bar-list",
    layout: "list",
    density: "compact",
    signal: "dismiss",
  });
  await tracker.track({
    ...base,
    surface: "chat",
    component: "bar-list",
    layout: "list",
    density: "compact",
    signal: "thumb",
    thumb: "down",
  });
  await tracker.track({
    ...base,
    surface: "site",
    component: "summary",
    layout: "summary",
    density: "comfortable",
    signal: "visible",
  });
  await tracker.track({
    ...base,
    surface: "site",
    component: "summary",
    layout: "summary",
    density: "comfortable",
    signal: "edit",
  });
  await tracker.track({
    ...base,
    surface: "site",
    component: "summary",
    layout: "summary",
    density: "comfortable",
    signal: "undo",
  });
  await tracker.track({
    ...base,
    surface: "site",
    component: "FancyBanner",
    signal: "thumb",
    thumb: "up",
  });

  const profile = await tracker.getPreferences("user_7");

  assert.deepEqual(
    profile.components.map((choice) => choice.id),
    ["comparison-table", "summary", "bar-list"],
  );
  assert.equal(profile.components[0]?.score, 14);
  assert.equal(profile.components[1]?.score, 2);
  assert.equal(profile.components[2]?.score, -10);
  assert.deepEqual(
    profile.layouts.map((choice) => choice.id),
    ["comparison", "summary", "list"],
  );
  assert.equal(profile.density, "comfortable");
  assert.equal(profile.surface, "site");
  assert.equal(
    profile.components.some((choice) => choice.id === "FancyBanner"),
    false,
  );
});

function schemaPath(): string {
  const candidates = [
    join(process.cwd(), "schema/interaction-event.schema.json"),
    join(process.cwd(), "packages/interaction-sdk/schema/interaction-event.schema.json"),
  ];
  const found = candidates.find((candidate) => existsSync(candidate));
  if (!found) throw new Error("interaction-event.schema.json was not found.");
  return found;
}

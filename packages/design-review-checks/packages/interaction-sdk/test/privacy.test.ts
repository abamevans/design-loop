import assert from "node:assert/strict";
import test from "node:test";

import {
  createLocalStorageAdapter,
  createMemoryStorage,
  createTracker,
  type InteractionEvent,
  type KeyValueStore,
} from "../src/index.js";

test("tracking waits for consent, rejects personal data, expires old events, and deletes a person", async () => {
  const storage = createMemoryStorage();
  const tracker = createTracker({
    storage,
    retentionDays: 30,
    approvedComponents: ["table", "summary"],
    approvedLayouts: ["plain"],
    now: () => new Date("2026-06-15T00:00:00.000Z"),
  });

  await tracker.track({
    userId: "user_1",
    surface: "chat",
    component: "summary",
    signal: "feedback",
    feedback: "reach me at ada@example.com",
  });
  assert.deepEqual((await tracker.getPreferences("user_1")).components, []);

  tracker.setConsent("user_1", true);
  await assert.rejects(
    () =>
      tracker.track({
        userId: "user_1",
        surface: "chat",
        component: "summary",
        signal: "feedback",
        feedback: "reach me at ada@example.com",
      }),
    /email address or phone number/,
  );
  tracker.setConsent("ada@example.com", true);
  await assert.rejects(
    () =>
      tracker.track({
        userId: "ada@example.com",
        surface: "site",
        component: "table",
        signal: "click",
      }),
    /opaque id/,
  );
  assert.deepEqual((await tracker.getPreferences("user_1")).components, []);

  const stale: InteractionEvent = {
    userId: "user_1",
    surface: "site",
    component: "table",
    signal: "click",
    timestamp: "2026-04-01T00:00:00.000Z",
    consent: true,
  };
  await storage.append(stale);
  await tracker.track({
    userId: "user_1",
    surface: "site",
    component: "table",
    layout: "plain",
    signal: "click",
    timestamp: "2026-06-10T00:00:00.000Z",
  });

  const profile = await tracker.getPreferences("user_1");
  assert.equal(profile.components.length, 1);
  assert.equal(profile.components[0]?.score, 3);

  await tracker.deleteUserData("user_1");
  assert.deepEqual((await tracker.getPreferences("user_1")).components, []);

  await tracker.track({
    userId: "user_1",
    surface: "site",
    component: "table",
    signal: "click",
  });
  assert.deepEqual((await tracker.getPreferences("user_1")).components, []);
});

test("localStorage adapter stores events and deleteUserData clears them", async () => {
  const saved = new Map<string, string>();
  const store: KeyValueStore = {
    getItem: (key) => saved.get(key) ?? null,
    setItem: (key, value) => {
      saved.set(key, value);
    },
    removeItem: (key) => {
      saved.delete(key);
    },
  };
  const tracker = createTracker({
    storage: createLocalStorageAdapter(store),
    approvedComponents: ["table"],
    approvedLayouts: ["plain"],
    now: () => new Date("2026-11-29T00:00:00.000Z"),
  });

  tracker.setConsent("user_9", true);
  await tracker.track({
    userId: "user_9",
    surface: "chat",
    component: "table",
    layout: "plain",
    signal: "thumb",
    thumb: "up",
  });

  const profile = await tracker.getPreferences("user_9");
  assert.equal(profile.components[0]?.id, "table");
  assert.equal(profile.components[0]?.score, 6);
  assert.equal(profile.surface, "chat");
  assert.equal(profile.layouts[0]?.id, "plain");

  await tracker.deleteUserData("user_9");
  assert.deepEqual((await tracker.getPreferences("user_9")).components, []);
  assert.equal(saved.get("interaction-sdk:events"), "[]");
});

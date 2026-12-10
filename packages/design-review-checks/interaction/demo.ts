import assert from "node:assert/strict";

import {
  getPreferences,
  getRecommendation,
  recordOutcome,
  resetInteractionState,
  setPreferences,
  type Recommendation,
} from "./sdk.ts";

resetInteractionState();

setPreferences("ada", { taste: { table: "color-coded" }, exploreRate: 0 });
for (let i = 0; i < 4; i += 1) {
  recordOutcome({ userId: "ada", intent: "compare", component: "comparison-table", worked: false });
}
const explicit = getRecommendation({
  userId: "ada",
  intent: "compare",
  explicitFormat: "table",
});
assert.equal(explicit.reason, "explicit");
assert.equal(explicit.component, "table");
assert.equal(explicit.layout, "color-coded-table");

setPreferences("lea", { exploreRate: 0 });
for (let i = 0; i < 3; i += 1) {
  recordOutcome({ userId: "lea", intent: "compare", component: "comparison-table", worked: true });
}
const learned = getRecommendation({ userId: "lea", intent: "compare" });
assert.equal(learned.reason, "learned");
assert.equal(learned.component, "comparison-table");
assert.equal(learned.layout, "plain-table");

for (let i = 0; i < 5; i += 1) {
  recordOutcome({ userId: "lea", intent: "compare", component: "comparison-table", worked: false });
}
for (let i = 0; i < 2; i += 1) {
  recordOutcome({ userId: "lea", intent: "compare", component: "bar-list", worked: true });
}
const switched = getRecommendation({ userId: "lea", intent: "compare" });
assert.equal(switched.reason, "learned");
assert.equal(switched.component, "bar-list");
assert.equal(switched.layout, "default");

setPreferences("sam", { exploreRate: 1 });
const exploring = getRecommendation({ userId: "sam", intent: "compare" });
assert.equal(exploring.reason, "exploring");
assert.notEqual(exploring.component, "comparison-table");

const preferences = getPreferences("lea");
assert.ok(preferences.outcomes.some((row) => row.intent === "compare" && row.component === "bar-list"));

console.log("interaction\n");
print("Explicit request. Taste stays inside the table.", explicit);
print("Compare, after the comparison table worked.", learned);
print("Compare, after the comparison table stopped working.", switched);
print("Explore share is 1, so this generation tries another presentation.", exploring);
console.log("");
console.log(`Stored ${preferences.outcomes.length} outcome rows for lea.`);

function print(title: string, recommendation: Recommendation): void {
  console.log(title);
  console.log(`  component  ${recommendation.component}`);
  console.log(`  layout     ${recommendation.layout}`);
  console.log(`  reason     ${recommendation.reason}`);
  console.log("");
}

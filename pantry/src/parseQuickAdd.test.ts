import assert from "node:assert/strict";
import { test } from "node:test";
import { parseQuickAdd } from "./parseQuickAdd.ts";

test("reads quantity, unit and name", () => {
  assert.deepEqual(parseQuickAdd("2 cans tomatoes"), { quantity: 2, unit: "cans", name: "tomatoes" });
});
test("skips the word 'of' after a unit", () => {
  assert.deepEqual(parseQuickAdd("1.5 lb of rice"), { quantity: 1.5, unit: "lb", name: "rice" });
});
test("defaults to quantity 1 and no unit", () => {
  assert.deepEqual(parseQuickAdd("olive oil"), { quantity: 1, unit: "", name: "olive oil" });
});
test("keeps a unit-like word as the name when nothing follows it", () => {
  assert.deepEqual(parseQuickAdd("3 bags"), { quantity: 3, unit: "", name: "bags" });
});
test("keeps a lone number as the name", () => {
  assert.deepEqual(parseQuickAdd("7"), { quantity: 1, unit: "", name: "7" });
});
test("rejects empty input", () => {
  assert.throws(() => parseQuickAdd("   "), /Type what you want to add/);
});

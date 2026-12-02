import assert from "node:assert/strict";
import { test } from "node:test";
import { buildPantryExport, pantryExportFileName } from "./pantryExport.ts";

const exportedAt = new Date("2026-03-31T12:00:00Z");

test("keeps the entered fields, drops database ids, and sorts by name", () => {
  const result = buildPantryExport([
    { _id: "b", _creationTime: 2, name: "tomatoes", quantity: 2, unit: "cans", location: "Pantry" },
    { _id: "a", _creationTime: 1, name: "milk", quantity: 1, unit: "", location: "Fridge", expiryDate: "2026-04-02", notes: "oat" },
  ], exportedAt);
  assert.deepEqual(result, {
    formatVersion: 1,
    exportedAt: "2026-03-31T12:00:00.000Z",
    items: [
      { name: "milk", quantity: 1, unit: "", location: "Fridge", expiryDate: "2026-04-02", notes: "oat" },
      { name: "tomatoes", quantity: 2, unit: "cans", location: "Pantry" },
    ],
  });
});
test("exports an empty pantry as an empty list", () => {
  assert.deepEqual(buildPantryExport([], exportedAt).items, []);
});
test("names the file after the export date", () => {
  assert.equal(pantryExportFileName(exportedAt), "pantry-2026-03-31.json");
});

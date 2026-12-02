import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({}),
  pantryItems: defineTable({
    name: v.string(),
    quantity: v.number(),
    unit: v.string(),
    location: v.string(),
    expiryDate: v.optional(v.string()), // YYYY-MM-DD
    notes: v.optional(v.string()),
  }).searchIndex("search_name", { searchField: "name", filterFields: ["location"] }),
});

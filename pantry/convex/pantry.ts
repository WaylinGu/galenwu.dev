import { getAuthUserId } from "@convex-dev/auth/server";
import { v } from "convex/values";
import { mutation, query, QueryCtx } from "./_generated/server";

async function requireSignedInOwner(context: QueryCtx) {
  const userId = await getAuthUserId(context);
  if (userId === null) throw new Error("Not signed in");
}

const itemFields = {
  name: v.string(),
  quantity: v.number(),
  unit: v.string(),
  location: v.string(),
  expiryDate: v.optional(v.string()),
  notes: v.optional(v.string()),
};

function validateItemFields(fields: { name: string; quantity: number; expiryDate?: string }) {
  if (fields.name.trim() === "") throw new Error("Name is required");
  if (!Number.isFinite(fields.quantity) || fields.quantity < 0) throw new Error("Quantity must be 0 or more");
  if (fields.expiryDate !== undefined && !/^\d{4}-\d{2}-\d{2}$/.test(fields.expiryDate)) {
    throw new Error("Expiry date must look like 2026-03-31");
  }
}

export const listItems = query({
  args: { searchText: v.optional(v.string()), location: v.optional(v.string()) },
  handler: async (context, { searchText, location }) => {
    await requireSignedInOwner(context);
    if (searchText && searchText.trim() !== "") {
      return await context.db
        .query("pantryItems")
        .withSearchIndex("search_name", (q) => {
          const search = q.search("name", searchText);
          return location ? search.eq("location", location) : search;
        })
        .take(200);
    }
    const allItems = await context.db.query("pantryItems").take(500);
    return location ? allItems.filter((item) => item.location === location) : allItems;
  },
});

export const addItem = mutation({
  args: itemFields,
  handler: async (context, fields) => {
    await requireSignedInOwner(context);
    validateItemFields(fields);
    return await context.db.insert("pantryItems", { ...fields, name: fields.name.trim() });
  },
});

export const updateItem = mutation({
  args: { itemId: v.id("pantryItems"), ...itemFields },
  handler: async (context, { itemId, ...fields }) => {
    await requireSignedInOwner(context);
    validateItemFields(fields);
    await context.db.patch(itemId, { ...fields, name: fields.name.trim() });
  },
});

export const removeItem = mutation({
  args: { itemId: v.id("pantryItems") },
  handler: async (context, { itemId }) => {
    await requireSignedInOwner(context);
    await context.db.delete(itemId);
  },
});

// Every item, for the backup download. listItems caps its results, so it can't be reused here.
export const exportItems = query({
  args: {},
  handler: async (context) => {
    await requireSignedInOwner(context);
    return await context.db.query("pantryItems").collect();
  },
});

const KNOWN_UNITS = new Set([
  "can", "cans", "cup", "cups", "lb", "lbs", "oz", "g", "kg", "ml", "l",
  "bag", "bags", "box", "boxes", "bottle", "bottles", "jar", "jars", "pack", "packs", "bunch", "bunches",
]);

export interface QuickAddResult {
  quantity: number;
  unit: string;
  name: string;
}

// "2 cans tomatoes" -> 2, "cans", "tomatoes". With no leading number the quantity is 1.
export function parseQuickAdd(text: string): QuickAddResult {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) throw new Error("Type what you want to add");

  let quantity = 1;
  if (/^\d+(\.\d+)?$/.test(words[0]) && words.length > 1) {
    quantity = Number(words.shift());
  }

  let unit = "";
  if (words.length > 1 && KNOWN_UNITS.has(words[0].toLowerCase())) {
    unit = words.shift()!.toLowerCase();
  }
  if (words[0]?.toLowerCase() === "of" && unit !== "" && words.length > 1) words.shift();

  return { quantity, unit, name: words.join(" ") };
}

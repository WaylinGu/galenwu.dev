export interface ExportablePantryItem {
  _id: string;
  _creationTime: number;
  name: string;
  quantity: number;
  unit: string;
  location: string;
  expiryDate?: string;
  notes?: string;
}

export interface PantryExport {
  formatVersion: 1;
  exportedAt: string;
  items: Omit<ExportablePantryItem, "_id" | "_creationTime">[];
}

// Drops database ids so the file only holds what a person entered, sorted for easy reading and diffing.
export function buildPantryExport(items: ExportablePantryItem[], exportedAt: Date): PantryExport {
  return {
    formatVersion: 1,
    exportedAt: exportedAt.toISOString(),
    items: items
      .map(({ _id, _creationTime, ...fields }) => fields)
      .sort((first, second) => first.name.localeCompare(second.name)),
  };
}

export function pantryExportFileName(exportedAt: Date): string {
  return `pantry-${exportedAt.toISOString().slice(0, 10)}.json`;
}

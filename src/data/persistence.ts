/**
 * persistence.ts — load/save the workbook to localStorage, plus export/import
 * to a JSON file. Versioned: every export carries a schemaVersion, and
 * `migrate()` upgrades older files so they import cleanly. This is the
 * "backup & recovery" + "versioning" strategy from the plan.
 */
import { SCHEMA_VERSION, createEmptyWorkbook, type Workbook } from "./types";
import { useStorageStatus } from "./storageStatus";

const STORAGE_KEY = "bus101-workbook";

/** Ordered migration steps. Add a new entry whenever the schema changes. */
const migrations: Record<string, (wb: any) => any> = {
  // Example for the future:
  // "1.0.0": (wb) => ({ ...wb, schemaVersion: "1.1.0", newField: defaultValue }),
};

export function migrate(raw: any): Workbook {
  let wb = raw;
  // Apply migrations in sequence until we reach the current version.
  let guard = 0;
  while (wb.schemaVersion !== SCHEMA_VERSION && migrations[wb.schemaVersion] && guard < 50) {
    wb = migrations[wb.schemaVersion](wb);
    guard++;
  }
  // Backfill any missing top-level keys against the current empty shape so old
  // or partial files never crash the app.
  const base = createEmptyWorkbook(wb.createdAt ?? new Date().toISOString());
  return { ...base, ...wb, schemaVersion: SCHEMA_VERSION };
}

export function loadWorkbook(): Workbook | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return migrate(JSON.parse(raw));
  } catch (err) {
    console.error("Failed to load workbook:", err);
    return null;
  }
}

export function saveWorkbook(wb: Workbook): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(wb));
    // Recover from a previous failure once a save succeeds again.
    if (useStorageStatus.getState().failed) useStorageStatus.getState().setFailed(false);
    return true;
  } catch (err) {
    console.error("Failed to save workbook:", err);
    useStorageStatus.getState().setFailed(true);
    return false;
  }
}

export function clearWorkbook(): void {
  localStorage.removeItem(STORAGE_KEY);
}

/** Trigger a browser download of the workbook as a JSON file. */
export function exportWorkbook(wb: Workbook): void {
  const stamped: Workbook = { ...wb, exportedAt: new Date().toISOString() };
  const safeName = (wb.profile.nickname || "student").replace(/[^a-z0-9]+/gi, "-").toLowerCase();
  const date = new Date().toISOString().slice(0, 10);
  const blob = new Blob([JSON.stringify(stamped, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `bus101-workbook-${safeName}-${date}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

/** Parse + migrate an imported file's text. Throws on invalid JSON/shape. */
export function importWorkbookFromText(text: string): Workbook {
  const parsed = JSON.parse(text);
  if (typeof parsed !== "object" || parsed === null || !("modules" in parsed)) {
    throw new Error("This file does not look like a BUS 101 workbook export.");
  }
  return migrate(parsed);
}

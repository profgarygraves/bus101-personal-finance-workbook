import { describe, it, expect } from "vitest";
import { migrate, importWorkbookFromText } from "./persistence";
import { SCHEMA_VERSION, createEmptyWorkbook } from "./types";

describe("versioned import / migration", () => {
  it("round-trips a current-version workbook", () => {
    const wb = createEmptyWorkbook("2026-01-01T00:00:00Z");
    wb.profile.nickname = "Alex";
    const text = JSON.stringify(wb);
    const back = importWorkbookFromText(text);
    expect(back.profile.nickname).toBe("Alex");
    expect(back.schemaVersion).toBe(SCHEMA_VERSION);
  });

  it("backfills missing keys from an older/partial file", () => {
    const partial = { schemaVersion: "0.9.0", modules: {}, createdAt: "2025-01-01T00:00:00Z" };
    const wb = migrate(partial);
    expect(wb.schemaVersion).toBe(SCHEMA_VERSION);
    expect(wb.goals).toEqual([]);
    expect(wb.portfolio).toBeDefined();
    expect(wb.profile.completeness).toBe(0);
  });

  it("rejects a file that is not a workbook", () => {
    expect(() => importWorkbookFromText(JSON.stringify({ hello: "world" }))).toThrow();
  });
});

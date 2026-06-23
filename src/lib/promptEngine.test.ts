import { describe, it, expect } from "vitest";
import { selectTier, buildPrompt } from "./promptEngine";
import { getModule } from "../content/modules";
import { createEmptyWorkbook, type Workbook } from "../data/types";

const M5 = getModule("M5")!;

function wbWith(completeness: number, patch: Partial<Workbook> = {}): Workbook {
  const wb = createEmptyWorkbook("2026-01-01T00:00:00Z");
  wb.profile.completeness = completeness;
  return { ...wb, ...patch };
}

describe("progressive prompt quality", () => {
  it("selects tiers by completeness", () => {
    expect(selectTier(0)).toBe("beginner");
    expect(selectTier(0.5)).toBe("intermediate");
    expect(selectTier(0.9)).toBe("advanced");
  });

  it("upgrades the prompt as the profile fills in", () => {
    const beginner = buildPrompt(M5, wbWith(0.1));
    expect(beginner.tier).toBe("beginner");

    const rich = wbWith(0.9);
    rich.profile.lifeStage = "student-part-time";
    rich.profile.incomeRange = "$1,400/mo";
    rich.goals = [
      {
        id: "g1",
        category: "personal",
        text: "Buy a used car",
        cost: 8000,
        targetDate: "2027-12",
        monthlyBudget: 300,
        smartValidated: true,
      },
    ];
    const advanced = buildPrompt(M5, rich);
    expect(advanced.tier).toBe("advanced");
    // The advanced prompt should weave in the student's real context.
    expect(advanced.text).toContain("part-time");
    expect(advanced.text).toContain("Buy a used car");
    expect(advanced.text.length).toBeGreaterThan(beginner.text.length);
  });

  it("honors a tier override", () => {
    expect(buildPrompt(M5, wbWith(0.9), "beginner").tier).toBe("beginner");
  });
});

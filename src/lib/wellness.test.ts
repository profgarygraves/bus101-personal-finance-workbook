import { describe, it, expect } from "vitest";
import { computeWellness, wellnessBand } from "./wellness";
import { createEmptyWorkbook, emptyModuleProgress, type Workbook } from "../data/types";

function wb(): Workbook {
  return createEmptyWorkbook("2026-01-01T00:00:00Z");
}

function withInput(w: Workbook, id: string, key: string, value: unknown): Workbook {
  w.modules[id] = { ...emptyModuleProgress(), status: "in-progress", inputs: { [key]: value } };
  return w;
}

describe("financial wellness score", () => {
  it("is 0 with an empty workbook but still returns all factors", () => {
    const r = computeWellness(wb());
    expect(r.score).toBe(0);
    expect(r.factors.length).toBe(5);
    // Course progress is always a present factor.
    expect(r.factors.find((f) => f.key === "learning")?.present).toBe(true);
  });

  it("rewards a healthy budget savings rate", () => {
    const r = computeWellness(withInput(wb(), "M2", "budget", { savingsRatePct: 20 }));
    const savings = r.factors.find((f) => f.key === "savings")!;
    expect(savings.present).toBe(true);
    expect(savings.value).toBeCloseTo(1, 5);
    expect(r.score).toBeGreaterThan(0);
  });

  it("scores a strong all-around profile highly", () => {
    let w = wb();
    w = withInput(w, "M2", "budget", { savingsRatePct: 20 });
    w = withInput(w, "M6", "debtPayoff", { months: 24 });
    w = withInput(w, "M5", "creditScore", { score: 780 });
    w = withInput(w, "M19", "netWorth", { netWorth: 5000 });
    const r = computeWellness(w);
    expect(r.score).toBeGreaterThan(70);
  });

  it("suggests the weakest area to improve", () => {
    const r = computeWellness(withInput(wb(), "M5", "creditScore", { score: 400 }));
    expect(r.topSuggestion).toBeTruthy();
  });

  it("bands the score", () => {
    expect(wellnessBand(85)).toBe("Thriving");
    expect(wellnessBand(65)).toBe("On track");
    expect(wellnessBand(10)).toBe("Just beginning");
  });
});

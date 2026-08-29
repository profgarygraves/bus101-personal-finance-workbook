/**
 * wellness.ts — a single Financial Wellness Score (0–100) synthesizing the
 * student's saved work into one motivating number. Each signal is optional;
 * the score is a weighted average over whichever signals have data, so it
 * fills in and grows as the student completes more of the workbook.
 */
import type { Workbook } from "../data/types";
import { MODULES } from "../content/modules";

export interface WellnessFactor {
  key: string;
  label: string;
  weight: number;
  present: boolean;
  value: number; // 0..1
  hint: string; // shown when the factor is weak or missing
}

export interface Wellness {
  score: number; // 0..100
  factors: WellnessFactor[];
  topSuggestion: string | null;
}

function clamp01(n: number): number {
  return Math.max(0, Math.min(1, n));
}

function num(v: unknown): number | null {
  return typeof v === "number" && Number.isFinite(v) ? v : null;
}

export function computeWellness(wb: Workbook): Wellness {
  const inputs = (id: string, key: string): any => wb.modules[id]?.inputs?.[key];

  const factors: WellnessFactor[] = [];

  // 1. Savings rate — from the budget (M2 or M3).
  const budget = inputs("M2", "budget") ?? inputs("M3", "budget");
  {
    const rate = budget ? num(budget.savingsRatePct) : null;
    factors.push({
      key: "savings",
      label: "Savings rate",
      weight: 0.25,
      present: rate !== null,
      value: rate !== null ? clamp01(rate / 20) : 0,
      hint: "Aim to save ~20% of your income (Budgeting module).",
    });
  }

  // 2. Debt health — from the debt payoff plan (M6).
  const debt = inputs("M6", "debtPayoff");
  {
    let value = 0;
    let present = false;
    if (debt) {
      present = true;
      const months = num(debt.months);
      if (months === null) value = 0.2; // budget below minimums
      else if (months <= 36) value = 1;
      else if (months <= 60) value = 0.7;
      else value = 0.45;
    }
    factors.push({
      key: "debt",
      label: "Debt management",
      weight: 0.2,
      present,
      value,
      hint: "Build a payoff plan and free up cash flow (Debt module).",
    });
  }

  // 3. Credit — from the credit score simulator (M5).
  const credit = inputs("M5", "creditScore");
  {
    const score = credit ? num(credit.score) : null;
    factors.push({
      key: "credit",
      label: "Credit health",
      weight: 0.2,
      present: score !== null,
      value: score !== null ? clamp01((score - 300) / 550) : 0,
      hint: "Understand and improve your credit (Credit Scores module).",
    });
  }

  // 4. Net worth — from M19.
  const nw = inputs("M19", "netWorth");
  {
    const value = nw ? num(nw.netWorth) : null;
    factors.push({
      key: "networth",
      label: "Net worth",
      weight: 0.15,
      present: value !== null,
      value: value !== null ? (value >= 0 ? 0.85 : 0.4) : 0,
      hint: "Track assets minus liabilities (Financial Plan module).",
    });
  }

  // 5. Learning — always present; how much of the course is done.
  {
    const done = MODULES.filter((m) => wb.modules[m.id]?.status === "complete").length;
    factors.push({
      key: "learning",
      label: "Course progress",
      weight: 0.2,
      present: true,
      value: MODULES.length ? done / MODULES.length : 0,
      hint: "Keep completing modules to strengthen your plan.",
    });
  }

  const active = factors.filter((f) => f.present);
  const totalWeight = active.reduce((a, f) => a + f.weight, 0);
  const score = totalWeight > 0 ? Math.round((active.reduce((a, f) => a + f.weight * f.value, 0) / totalWeight) * 100) : 0;

  // Biggest opportunity: the lowest-value present factor, else the first missing one.
  const weakest = [...active].sort((a, b) => a.value - b.value)[0];
  const missing = factors.find((f) => !f.present);
  const topSuggestion =
    weakest && weakest.value < 0.75 ? weakest.hint : missing ? missing.hint : null;

  return { score, factors, topSuggestion };
}

export function wellnessBand(score: number): string {
  if (score >= 80) return "Thriving";
  if (score >= 60) return "On track";
  if (score >= 40) return "Getting started";
  return "Just beginning";
}
